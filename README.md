# GymStart 🏋️ — Aplicación Web (PWA)

Aplicación web para **principiantes de gimnasio**: rutinas de cuerpo completo, ejercicios
explicados paso a paso, temporizador de descanso, calculadora de IMC e historial de entrenamientos.

**Tipo de aplicación:** Aplicación Web (progresiva / PWA)
**Autor:** Luis Joel Gómez Herrera · UTP · Aplicaciones Web Progresivas · 2026

---

## Cómo abrirla

**Opción 1 (recomendada):** doble clic en `iniciar.bat`. Levanta un servidor local con Python y abre
`http://localhost:8080` en el navegador. Así funcionan el Service Worker y el botón "Instalar app".

**Opción 2:** doble clic en `index.html`. La app funciona completa, pero sin instalación ni modo offline
(los navegadores no permiten Service Workers desde archivos locales).

## Características

| Pantalla | Qué hace |
|---|---|
| **Inicio** | Saludo, rutina sugerida del día (alterna A → B → C), sesiones de la semana, minutos totales, consejo del día y guía rápida. |
| **Rutinas** | Plan Full Body de 3 días. Marca cada ejercicio, ve la barra de progreso, lanza el descanso con un toque y finaliza para guardar la sesión. |
| **Ejercicios** | Catálogo de 18 ejercicios con buscador (ignora acentos) y filtro por grupo muscular. El detalle muestra series, reps, descanso, pasos, errores comunes, consejo y permite anotar el peso usado. |
| **Timer** | Temporizador circular de descanso (30 s – 3 min o personalizado) con alarma sonora y vibración. |
| **Salud** | Perfil, IMC con escala de colores, agua diaria recomendada, historial de entrenamientos y borrado de datos. |

Además: tema oscuro/claro, diseño *mobile first* que también se adapta a escritorio, enlaces directos por
pantalla, y todo se guarda en el dispositivo (LocalStorage), sin servidor ni cuenta.

## Tecnología utilizada

- **HTML5** — estructura semántica (`header`, `main`, `section`, `nav`).
- **CSS3** — variables (custom properties), Grid, Flexbox, `color-mix()`, animaciones, `prefers-color-scheme`.
- **JavaScript (ES2020)** — aplicación de una sola página (SPA) sin frameworks: renderizado por plantillas,
  eventos delegados, Web Storage API (LocalStorage), Web Audio API (alarma), Vibration API.
- **PWA** — `manifest.json` (instalable en Windows, Android e iOS) + `sw.js` (Service Worker con estrategia
  *network first, cache fallback* para funcionar sin conexión).
- **Servidor de desarrollo** — `python -m http.server` (Python 3.12, sin dependencias externas).
- **Íconos** — generados con Python + Pillow.

## Estructura del proyecto

```
Aplicacion Web - GymStart/
├── Documentacion/      Documento Word/PDF con la documentación y capturas de pantalla
└── App/
    ├── index.html      Estructura de la app (5 pantallas + modal + navegación)
    ├── manifest.json   Manifiesto PWA (nombre, íconos, colores, modo standalone)
    ├── sw.js           Service Worker (caché y modo offline)
    ├── iniciar.bat     Servidor local de un clic
    ├── css/styles.css  Estilos, tema oscuro/claro, responsive
    ├── js/data.js      Ejercicios, rutinas, consejos (datos)
    ├── js/app.js       Lógica: navegación, rutinas, timer, IMC, historial, PWA
    └── icons/          icon-192.png, icon-512.png
```

## Enlaces directos

Cada pantalla tiene su propia URL: `#/inicio`, `#/rutinas`, `#/ejercicios`, `#/timer`, `#/salud`.
`#/ejercicios/<id>` abre además el detalle de un ejercicio (p. ej. `#/ejercicios/sentadilla-goblet`).
El parámetro `?tema=dark` o `?tema=light` fuerza el tema para esa carga.

## Cómo publicarla (para tener la URL)

**GitHub Pages (gratis):**
1. Crear una cuenta en https://github.com y un repositorio nuevo, p. ej. `gymstart`.
2. Subir todos los archivos de esta carpeta (arrastrar y soltar en la página del repo → *Commit*).
3. En el repo: *Settings → Pages → Branch: main → Save*.
4. En 1-2 minutos la app queda en `https://<usuario>.github.io/gymstart/`.

**Netlify Drop (gratis, sin git):** entrar a https://app.netlify.com/drop, arrastrar la carpeta completa y
listo; da una URL tipo `https://nombre-aleatorio.netlify.app`.

## Cómo instalarla como app

- **Android (Chrome):** abrir la URL → menú ⋮ → *Instalar aplicación* (o el botón "Instalar app" de la barra superior).
- **iPhone (Safari):** botón Compartir → *Agregar a pantalla de inicio*.
- **Windows (Chrome/Edge):** ícono de instalar en la barra de direcciones o botón "Instalar app".
