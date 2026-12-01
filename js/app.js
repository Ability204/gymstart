/* ============================================================
   GymStart · Lógica de la aplicación
   - Navegación entre pantallas (SPA)
   - Rutinas con progreso y registro de sesiones
   - Catálogo de ejercicios con buscador y detalle
   - Temporizador de descanso con alarma
   - IMC, agua recomendada e historial
   - Persistencia en LocalStorage + PWA (instalable y offline)
   ============================================================ */

(function () {
  'use strict';

  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => Array.from(raiz.querySelectorAll(sel));
  const KEY = 'gymstart-v1';

  /* ---------- Estado persistente ---------- */
  const ESTADO_BASE = { perfil: {}, historial: [], sesion: null, tema: null, pesos: {} };
  let estado = cargar();

  function cargar() {
    try {
      return Object.assign({}, ESTADO_BASE, JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch (e) {
      return Object.assign({}, ESTADO_BASE);
    }
  }
  function guardar() {
    try { localStorage.setItem(KEY, JSON.stringify(estado)); } catch (e) { /* modo privado */ }
  }

  const porId = id => EJERCICIOS.find(e => e.id === id);
  const rutinaPorId = id => RUTINAS.find(r => r.id === id);
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Tema claro / oscuro ---------- */
  function aplicarTema() {
    const t = estado.tema || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.tema = t;
    $('#btn-tema').textContent = t === 'dark' ? '☀️' : '🌙';
    $('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#0f172a' : '#f1f5f9');
  }
  $('#btn-tema').addEventListener('click', () => {
    estado.tema = document.documentElement.dataset.tema === 'dark' ? 'light' : 'dark';
    guardar();
    aplicarTema();
  });

  /* ---------- Aviso flotante ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
  }

  /* ---------- Navegación ---------- */
  const RENDERS = { inicio: renderInicio, rutinas: renderRutinas, ejercicios: renderEjercicios, timer: renderTimer, salud: renderSalud };

  function irA(id) {
    if (!RENDERS[id]) id = 'inicio';
    $$('.pantalla').forEach(p => p.classList.toggle('activa', p.id === id));
    $$('.bottom-nav button').forEach(b => b.classList.toggle('activa', b.dataset.ir === id));
    RENDERS[id]();
    window.scrollTo({ top: 0 });
    // La URL refleja la pantalla actual (#/rutinas, #/timer…) para poder compartir enlaces directos.
    // Se usa "#/" para que el navegador no haga scroll al <section> con ese id.
    if (leerHash()[0] !== id) history.replaceState(null, '', '#/' + id);
  }
  const leerHash = () => location.hash.replace(/^#\/?/, '').split('/');
  // Un solo escuchador para todos los botones con data-ir (incluidos los que se dibujan después)
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ir]');
    if (b) irA(b.dataset.ir);
  });

  /* ============================================================
     INICIO
     ============================================================ */
  function saludo() {
    const h = new Date().getHours();
    const s = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
    return estado.perfil.nombre ? `${s}, ${esc(estado.perfil.nombre)}` : s;
  }
  function inicioSemana() {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // lunes
    d.setHours(0, 0, 0, 0);
    return d;
  }
  function sesionesEstaSemana() {
    const ini = inicioSemana();
    return estado.historial.filter(h => new Date(h.fecha) >= ini).length;
  }
  // Siguiente día del plan: A → B → C → A…
  function rutinaSugerida() {
    if (estado.sesion) return estado.sesion.rutina;
    const ult = estado.historial[estado.historial.length - 1];
    if (!ult) return 'A';
    const i = RUTINAS.findIndex(r => r.id === ult.rutina);
    return RUTINAS[(i + 1) % RUTINAS.length].id;
  }

  function renderInicio() {
    const r = rutinaPorId(rutinaSugerida());
    const semana = sesionesEstaSemana();
    const total = estado.historial.length;
    const minutos = estado.historial.reduce((a, h) => a + (h.minutos || 0), 0);
    const enCurso = estado.sesion && estado.sesion.hechos.length;
    const diaDelAnio = Math.floor(Date.now() / 86400000);
    const consejo = CONSEJOS[diaDelAnio % CONSEJOS.length];

    $('#inicio').innerHTML = `
      <div class="hero">
        <p class="saludo">${saludo()} 👋</p>
        <h1>${total ? '¡Sigue así, vas muy bien!' : 'Tu primer día empieza hoy'}</h1>
        <p class="sub">${enCurso
          ? `Tienes el <b>${r.nombre}</b> en curso (${estado.sesion.hechos.length} de ${r.ejercicios.length} ejercicios).`
          : `Rutina sugerida para hoy: <b>${r.nombre}</b> · ${r.subtitulo}`}</p>
        <button class="btn btn-primario btn-lg" data-ir="rutinas">${enCurso ? 'Continuar entrenamiento' : `Empezar ${r.nombre}`} →</button>
      </div>

      <div class="stats">
        <div class="stat"><span class="num">${semana}<small>/3</small></span><span class="lbl">Esta semana</span></div>
        <div class="stat"><span class="num">${total}</span><span class="lbl">Sesiones</span></div>
        <div class="stat"><span class="num">${minutos}</span><span class="lbl">Minutos</span></div>
      </div>
      <div class="card" style="padding:.8rem 1.1rem">
        <small>Meta semanal: 3 entrenamientos</small>
        <div class="barra"><div class="barra-fill" style="width:${Math.min(100, semana / 3 * 100)}%"></div></div>
      </div>

      <div class="card consejo">
        <span class="consejo-ico">💡</span>
        <div><b>Consejo del día</b><p>${consejo}</p></div>
      </div>

      <h2>Cómo empezar</h2>
      <div class="pasos">
        ${PRIMEROS_PASOS.map((p, i) => `
          <div class="card paso">
            <span class="paso-num">${i + 1}</span>
            <div><b>${p.titulo}</b><p>${p.texto}</p></div>
          </div>`).join('')}
      </div>`;
  }

  /* ============================================================
     RUTINAS
     ============================================================ */
  let rutinaVista = null;

  function renderRutinas() {
    if (!rutinaVista) rutinaVista = rutinaSugerida();
    const r = rutinaPorId(rutinaVista);
    const ses = estado.sesion && estado.sesion.rutina === r.id ? estado.sesion : null;
    const hechos = ses ? ses.hechos : [];
    const n = hechos.length, m = r.ejercicios.length;

    $('#rutinas').innerHTML = `
      <h1>Rutinas</h1>
      <p class="sub">Plan de cuerpo completo para principiantes: 3 días por semana alternando A → B → C, con descanso entre cada uno.</p>

      <div class="chips">
        ${RUTINAS.map(x => `<button class="chip ${x.id === r.id ? 'activa' : ''}" data-rutina="${x.id}" style="--c:${x.color}">${x.nombre}</button>`).join('')}
      </div>

      <div class="card rutina-head" style="--c:${r.color}">
        <h2>${r.nombre}</h2>
        <p>${r.subtitulo}</p>
        <div class="rutina-meta"><span>⏱ ~${r.duracion} min</span><span>🏋️ ${m} ejercicios</span></div>
        <div class="barra"><div class="barra-fill" style="width:${n / m * 100}%"></div></div>
        <small>${n} de ${m} completados</small>
      </div>

      <div class="lista">
        ${r.ejercicios.map(id => {
          const e = porId(id);
          const ok = hechos.includes(id);
          const peso = estado.pesos[id] ? ` · ${estado.pesos[id]} kg` : '';
          return `
          <div class="card ejercicio-item ${ok ? 'hecho' : ''}">
            <label class="check" title="Marcar como hecho">
              <input type="checkbox" data-check="${id}" ${ok ? 'checked' : ''}><span></span>
            </label>
            <div class="ej-info" data-ver="${id}" title="Ver cómo se hace">
              <b>${e.emoji} ${e.nombre}</b>
              <span>${e.series > 1 ? `${e.series} series × ` : ''}${e.reps}${peso}</span>
            </div>
            ${e.descanso ? `<button class="btn btn-sm" data-descanso="${e.descanso}" title="Iniciar descanso">⏱ ${e.descanso}s</button>` : ''}
          </div>`;
        }).join('')}
      </div>

      <div class="acciones">
        <button class="btn btn-primario btn-lg" id="btn-finalizar" ${n ? '' : 'disabled'}>✅ Finalizar entrenamiento</button>
        <button class="btn" id="btn-reiniciar" ${n ? '' : 'disabled'}>Reiniciar</button>
      </div>`;

    $$('[data-rutina]').forEach(b => b.onclick = () => cambiarRutina(b.dataset.rutina));
    $$('[data-check]').forEach(c => c.onchange = () => marcar(c.dataset.check, c.checked));
    $$('#rutinas [data-ver]').forEach(d => d.onclick = () => abrirEjercicio(d.dataset.ver));
    $$('[data-descanso]').forEach(b => b.onclick = () => { fijarTimer(+b.dataset.descanso); irA('timer'); iniciarTimer(); });
    $('#btn-finalizar').onclick = finalizar;
    $('#btn-reiniciar').onclick = () => {
      if (confirm('¿Reiniciar el progreso de hoy?')) { estado.sesion = null; guardar(); renderRutinas(); }
    };
  }

  function cambiarRutina(id) {
    if (estado.sesion && estado.sesion.hechos.length && estado.sesion.rutina !== id) {
      if (!confirm(`Tienes el Día ${estado.sesion.rutina} en curso. ¿Cambiar de día y perder ese progreso?`)) return;
      estado.sesion = null;
      guardar();
    }
    rutinaVista = id;
    renderRutinas();
  }

  function marcar(id, ok) {
    if (!estado.sesion || estado.sesion.rutina !== rutinaVista) {
      estado.sesion = { rutina: rutinaVista, hechos: [], inicio: Date.now() };
    }
    const h = estado.sesion.hechos;
    if (ok && !h.includes(id)) h.push(id);
    if (!ok) estado.sesion.hechos = h.filter(x => x !== id);
    if (!estado.sesion.hechos.length) estado.sesion = null;
    guardar();
    renderRutinas();

    const r = rutinaPorId(rutinaVista);
    if (estado.sesion && estado.sesion.hechos.length === r.ejercicios.length) {
      toast('🎉 ¡Todos los ejercicios listos! Pulsa "Finalizar entrenamiento".');
    }
  }

  function finalizar() {
    const r = rutinaPorId(rutinaVista);
    const s = estado.sesion;
    if (!s) return;
    if (s.hechos.length < r.ejercicios.length &&
        !confirm(`Llevas ${s.hechos.length} de ${r.ejercicios.length} ejercicios. ¿Finalizar de todas formas?`)) return;

    const minutos = Math.max(1, Math.round((Date.now() - s.inicio) / 60000));
    estado.historial.push({
      fecha: new Date().toISOString(),
      rutina: r.id,
      ejercicios: s.hechos.length,
      total: r.ejercicios.length,
      minutos
    });
    estado.sesion = null;
    guardar();
    rutinaVista = rutinaSugerida();
    toast('💪 ¡Entrenamiento guardado! Descansa bien, nos vemos en la próxima.');
    irA('inicio');
  }

  /* ============================================================
     CATÁLOGO DE EJERCICIOS
     ============================================================ */
  let filtroGrupo = 'Todos';
  let busqueda = '';

  function renderEjercicios() {
    $('#chips-grupo').innerHTML = GRUPOS.map(g =>
      `<button class="chip ${g === filtroGrupo ? 'activa' : ''}" data-grupo="${g}">${g}</button>`).join('');
    $$('[data-grupo]').forEach(b => b.onclick = () => { filtroGrupo = b.dataset.grupo; renderEjercicios(); });

    const q = norm(busqueda.trim());
    const lista = EJERCICIOS.filter(e =>
      (filtroGrupo === 'Todos' || e.grupo === filtroGrupo) &&
      (!q || norm(`${e.nombre} ${e.musculos.join(' ')} ${e.equipo}`).includes(q))
    );

    $('#grid-ejercicios').innerHTML = lista.map(e => `
      <button class="card ej-card" data-ver="${e.id}">
        <span class="ej-emoji">${e.emoji}</span>
        <b>${e.nombre}</b>
        <span class="tag">${e.grupo}</span>
        <small>${e.series > 1 ? `${e.series} × ` : ''}${e.reps}</small>
      </button>`).join('') || '<p class="vacio">No encontré ejercicios con ese filtro. Prueba con otra palabra.</p>';

    $$('#grid-ejercicios [data-ver]').forEach(b => b.onclick = () => abrirEjercicio(b.dataset.ver));
  }
  $('#buscar').addEventListener('input', e => { busqueda = e.target.value; renderEjercicios(); });

  /* ---------- Detalle de ejercicio (modal) ---------- */
  function abrirEjercicio(id) {
    const e = porId(id);
    if (!e) return;
    const conPeso = e.tipo !== 'cardio' && !/^Peso corporal$/i.test(e.equipo);

    $('#modal-contenido').innerHTML = `
      <div class="modal-head">
        <span class="ej-emoji">${e.emoji}</span>
        <div>
          <h2>${e.nombre}</h2>
          <div class="tags"><span class="tag">${e.grupo}</span>${e.musculos.map(m => `<span class="tag tag-suave">${m}</span>`).join('')}</div>
        </div>
      </div>

      <figure class="anim">
        <img src="gifs/${e.id}.gif" alt="Animación de cómo se hace: ${e.nombre}" width="480" height="320" onerror="this.parentNode.remove()">
        <figcaption>Así se ve el movimiento (animación ilustrativa)</figcaption>
      </figure>

      <div class="datos">
        <div><b>${e.series > 1 ? e.series : '—'}</b><small>Series</small></div>
        <div><b>${e.reps}</b><small>${e.tipo === 'cardio' ? 'Tiempo' : 'Reps'}</small></div>
        <div><b>${e.descanso ? e.descanso + ' s' : '—'}</b><small>Descanso</small></div>
        <div><b>${e.nivel === 1 ? 'Básico' : 'Medio'}</b><small>Nivel</small></div>
      </div>
      <p class="texto2" style="margin-top:.7rem"><b>Equipo:</b> ${e.equipo}</p>

      <h3>Cómo hacerlo</h3>
      <ol class="pasos-lista">${e.pasos.map(p => `<li>${p}</li>`).join('')}</ol>

      <h3>Errores comunes</h3>
      <ul class="errores">${e.errores.map(p => `<li>${p}</li>`).join('')}</ul>

      <div class="card consejo"><span class="consejo-ico">💡</span><p>${e.consejo}</p></div>

      ${conPeso ? `
      <label class="campo">Peso que uso (kg) — anótalo para ver tu progresión
        <input type="number" id="peso-ej" class="input" min="0" max="500" step="0.5" value="${estado.pesos[id] || ''}" placeholder="Ej. 10">
      </label>` : ''}

      <div class="acciones">
        ${e.descanso ? `<button class="btn" id="modal-descanso">⏱ Descanso ${e.descanso}s</button>` : ''}
        <button class="btn btn-primario btn-lg" id="cerrar-modal">Cerrar</button>
      </div>`;

    $('#modal').classList.remove('hidden');
    document.body.classList.add('sin-scroll');
    $('#cerrar-modal').onclick = cerrarModal;

    const bd = $('#modal-descanso');
    if (bd) bd.onclick = () => { cerrarModal(); fijarTimer(e.descanso); irA('timer'); iniciarTimer(); };

    const pe = $('#peso-ej');
    if (pe) pe.onchange = () => {
      const v = +pe.value;
      if (v > 0) estado.pesos[id] = v; else delete estado.pesos[id];
      guardar();
      toast(v > 0 ? `Guardado: ${v} kg en ${e.nombre}` : 'Peso borrado');
    };
  }
  function cerrarModal() {
    $('#modal').classList.add('hidden');
    document.body.classList.remove('sin-scroll');
    if ($('#rutinas').classList.contains('activa')) renderRutinas(); // refresca los kg anotados
  }
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') cerrarModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarModal(); });

  /* ============================================================
     TEMPORIZADOR DE DESCANSO
     ============================================================ */
  const CIRC = 2 * Math.PI * 54; // perímetro del anillo (r = 54)
  let tDuracion = 90, tRestante = 90, tFin = null, tInterval = null;

  function fijarTimer(seg) {
    detenerTimer();
    tDuracion = tRestante = seg;
    pintarTimer();
  }
  function pintarTimer() {
    const m = Math.floor(tRestante / 60), s = tRestante % 60;
    $('#t-num').textContent = `${m}:${String(s).padStart(2, '0')}`;
    $('#t-ring').style.strokeDashoffset = CIRC * (1 - tRestante / tDuracion);
    $('#t-start').textContent = tInterval ? '⏸ Pausar' : (tRestante === tDuracion || tRestante === 0 ? '▶ Iniciar' : '▶ Continuar');
    $$('[data-preset]').forEach(b => b.classList.toggle('activa', +b.dataset.preset === tDuracion));
  }
  function iniciarTimer() {
    if (tInterval) return;
    if (tRestante <= 0) tRestante = tDuracion;
    tFin = Date.now() + tRestante * 1000;
    tInterval = setInterval(() => {
      tRestante = Math.max(0, Math.round((tFin - Date.now()) / 1000));
      pintarTimer();
      if (tRestante <= 0) { detenerTimer(); alarma(); }
    }, 200);
    pintarTimer();
  }
  function detenerTimer() { clearInterval(tInterval); tInterval = null; }
  function alarma() {
    toast('⏰ ¡Descanso terminado! Vamos con la siguiente serie.');
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach(t => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.3, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
        o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.22);
      });
    } catch (e) { /* sin audio */ }
    pintarTimer();
  }
  function renderTimer() { pintarTimer(); }

  $('#t-start').onclick = () => { if (tInterval) { detenerTimer(); pintarTimer(); } else iniciarTimer(); };
  $('#t-reset').onclick = () => fijarTimer(tDuracion);
  $$('[data-preset]').forEach(b => b.onclick = () => fijarTimer(+b.dataset.preset));
  $('#t-custom').onchange = e => {
    const v = Math.min(600, Math.max(5, Math.round(+e.target.value) || 60));
    e.target.value = v;
    fijarTimer(v);
  };

  /* ============================================================
     SALUD: perfil, IMC, agua e historial
     ============================================================ */
  function renderSalud() {
    $('#p-nombre').value = estado.perfil.nombre || '';
    $('#p-peso').value = estado.perfil.peso || '';
    $('#p-altura').value = estado.perfil.altura || '';
    calcularIMC();

    const items = estado.historial.map((s, i) => ({ s, i })).reverse();
    $('#historial').innerHTML = items.length ? items.map(({ s, i }) => {
      const r = rutinaPorId(s.rutina);
      const f = new Date(s.fecha);
      const fecha = f.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
      return `
        <div class="hist-item" style="--c:${r ? r.color : '#94a3b8'}">
          <span class="hist-dia">${r ? r.nombre : s.rutina}</span>
          <div><b>${fecha}</b><small>${s.ejercicios}/${s.total} ejercicios · ${s.minutos} min</small></div>
          <button class="icon-btn" data-del="${i}" aria-label="Eliminar sesión" title="Eliminar">🗑</button>
        </div>`;
    }).join('') : '<p class="vacio">Aún no hay entrenamientos guardados. ¡Tu primera sesión te espera en Rutinas!</p>';

    $$('[data-del]').forEach(b => b.onclick = () => {
      if (confirm('¿Eliminar esta sesión del historial?')) {
        estado.historial.splice(+b.dataset.del, 1);
        guardar();
        renderSalud();
      }
    });
  }

  function calcularIMC() {
    const p = +$('#p-peso').value, a = +$('#p-altura').value / 100;
    const res = $('#imc-res'), agua = $('#agua-res');
    if (!p || !a || p < 20 || a < 1) {
      res.innerHTML = '<p class="vacio" style="padding:.6rem 0">Escribe tu peso y altura para calcular tu IMC y tu agua diaria.</p>';
      agua.innerHTML = '';
      return;
    }
    const imc = p / (a * a);
    const cat = imc < 18.5 ? ['Bajo peso', '#60a5fa']
      : imc < 25 ? ['Peso saludable', '#4ade80']
      : imc < 30 ? ['Sobrepeso', '#fbbf24']
      : ['Obesidad', '#f87171'];
    const pos = Math.min(100, Math.max(0, (imc - 15) / 25 * 100)); // escala visual 15 → 40

    res.innerHTML = `
      <div class="imc-num" style="--c:${cat[1]}"><b>${imc.toFixed(1)}</b><span>${cat[0]}</span></div>
      <div class="imc-escala"><span style="left:${pos}%"></span></div>
      <small>Rango saludable: 18.5 – 24.9. El IMC es solo orientativo: no distingue músculo de grasa.</small>`;

    const litros = p * 0.035;
    agua.innerHTML = `💧 Agua recomendada al día: <b>${litros.toFixed(1)} L</b> (≈ ${Math.round(litros * 4)} vasos de 250 ml). Suma medio litro los días que entrenas.`;
  }

  $('#p-nombre').addEventListener('input', e => { estado.perfil.nombre = e.target.value.trim(); guardar(); });
  ['#p-peso', '#p-altura'].forEach(sel => $(sel).addEventListener('input', () => {
    estado.perfil.peso = +$('#p-peso').value || undefined;
    estado.perfil.altura = +$('#p-altura').value || undefined;
    guardar();
    calcularIMC();
  }));
  $('#btn-borrar').onclick = () => {
    if (confirm('Se borrarán tu perfil, historial y pesos anotados. ¿Continuar?')) {
      localStorage.removeItem(KEY);
      estado = cargar();
      rutinaVista = null;
      aplicarTema();
      renderSalud();
      toast('Datos borrados. Empiezas de cero.');
    }
  };

  /* ============================================================
     PWA: instalación y Service Worker
     ============================================================ */
  let promptInstalar = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    promptInstalar = e;
    $('#btn-instalar').classList.remove('hidden');
  });
  $('#btn-instalar').onclick = async () => {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    await promptInstalar.userChoice;
    promptInstalar = null;
    $('#btn-instalar').classList.add('hidden');
  };
  window.addEventListener('appinstalled', () => toast('📱 GymStart se instaló en tu dispositivo.'));

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sin SW (p. ej. archivo local) */ });
  }

  /* ---------- Arranque ---------- */
  // ?tema=dark|light fuerza el tema solo para esta carga; #/pantalla abre esa pantalla
  // y #/ejercicios/<id> abre además el detalle de ese ejercicio.
  const params = new URLSearchParams(location.search);
  if (['dark', 'light'].includes(params.get('tema'))) estado.tema = params.get('tema');
  aplicarTema();

  function abrirDesdeHash() {
    const [pantalla, extra] = leerHash();
    irA(pantalla || 'inicio');
    if (pantalla === 'ejercicios' && extra && porId(extra)) abrirEjercicio(extra);
  }
  window.addEventListener('hashchange', abrirDesdeHash);
  abrirDesdeHash();
})();
