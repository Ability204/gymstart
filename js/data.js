/* ============================================================
   GymStart · Datos de la aplicación
   Ejercicios, rutinas y consejos pensados para principiantes.
   ============================================================ */

const GRUPOS = ['Todos', 'Piernas', 'Pecho', 'Espalda', 'Hombros', 'Brazos', 'Core', 'Cardio'];

const EJERCICIOS = [
  /* ---------- CARDIO ---------- */
  {
    id: 'caminata-calentamiento',
    nombre: 'Caminata rápida (calentamiento)',
    grupo: 'Cardio', tipo: 'cardio', emoji: '🚶',
    musculos: ['Todo el cuerpo'],
    equipo: 'Caminadora',
    series: 1, reps: '5 min', descanso: 0, nivel: 1,
    pasos: [
      'Sube a la caminadora y comienza a 4 km/h.',
      'Aumenta poco a poco hasta 5.5 – 6 km/h (caminar rápido, sin correr).',
      'Brazos relajados, mirada al frente y espalda recta.',
      'Termina cuando sientas el cuerpo caliente y la respiración un poco más rápida.'
    ],
    errores: ['Saltarse el calentamiento e ir directo a las pesas.', 'Agarrarse de las barras todo el tiempo.'],
    consejo: 'El calentamiento prepara músculos y articulaciones y reduce el riesgo de lesión. Nunca lo saltes.'
  },
  {
    id: 'bicicleta-estatica',
    nombre: 'Bicicleta estática',
    grupo: 'Cardio', tipo: 'cardio', emoji: '🚴',
    musculos: ['Piernas', 'Corazón y pulmones'],
    equipo: 'Bicicleta fija',
    series: 1, reps: '10 min', descanso: 0, nivel: 1,
    pasos: [
      'Ajusta el asiento a la altura de tu cadera: la rodilla debe quedar ligeramente flexionada al pedalear.',
      'Pedalea a un ritmo cómodo los primeros 2 minutos.',
      'Sube la resistencia hasta que puedas hablar, pero no cantar.',
      'Baja el ritmo el último minuto para enfriar.'
    ],
    errores: ['Asiento demasiado bajo (las rodillas sufren).', 'Encorvar la espalda sobre el manubrio.'],
    consejo: 'Es el cardio más amable con las rodillas. Ideal para terminar la sesión.'
  },
  {
    id: 'eliptica',
    nombre: 'Elíptica',
    grupo: 'Cardio', tipo: 'cardio', emoji: '🏃',
    musculos: ['Piernas', 'Glúteos', 'Brazos'],
    equipo: 'Elíptica',
    series: 1, reps: '10 min', descanso: 0, nivel: 1,
    pasos: [
      'Sube con cuidado y toma las agarraderas móviles.',
      'Empieza a un ritmo suave con resistencia baja.',
      'Mantén los talones apoyados y el cuerpo erguido, sin recargarte en las manos.',
      'Los últimos 2 minutos baja la intensidad para enfriar.'
    ],
    errores: ['Pararse de puntas.', 'Recargar todo el peso en los brazos.'],
    consejo: 'Sin impacto en las articulaciones y trabaja todo el cuerpo. Buena opción si la caminadora te aburre.'
  },

  /* ---------- PIERNAS ---------- */
  {
    id: 'sentadilla-goblet',
    nombre: 'Sentadilla Goblet',
    grupo: 'Piernas', tipo: 'fuerza', emoji: '🦵',
    musculos: ['Cuádriceps', 'Glúteos', 'Core'],
    equipo: 'Mancuerna o pesa rusa',
    series: 3, reps: '10-12', descanso: 90, nivel: 1,
    pasos: [
      'Sostén la mancuerna en vertical pegada al pecho, con ambas manos (como una copa).',
      'Pies un poco más abiertos que los hombros, puntas ligeramente hacia afuera.',
      'Baja empujando la cadera hacia atrás y abriendo las rodillas, hasta que los muslos queden paralelos al piso.',
      'Mantén el pecho arriba y la espalda recta durante todo el movimiento.',
      'Sube empujando con los talones y exhalando.'
    ],
    errores: ['Levantar los talones del piso.', 'Dejar que las rodillas se vayan hacia adentro.', 'Encorvar la espalda al bajar.'],
    consejo: 'Es la mejor sentadilla para aprender: el peso al frente te obliga a mantener la postura correcta.'
  },
  {
    id: 'prensa-piernas',
    nombre: 'Prensa de piernas',
    grupo: 'Piernas', tipo: 'fuerza', emoji: '🦿',
    musculos: ['Cuádriceps', 'Glúteos', 'Isquiotibiales'],
    equipo: 'Máquina de prensa',
    series: 3, reps: '12', descanso: 90, nivel: 1,
    pasos: [
      'Siéntate con la espalda y la cadera bien pegadas al respaldo.',
      'Coloca los pies en la plataforma a la anchura de los hombros.',
      'Quita el seguro y baja la plataforma controlando, hasta formar 90° en las rodillas.',
      'Empuja con toda la planta del pie hasta casi estirar las piernas (sin bloquear las rodillas).'
    ],
    errores: ['Bloquear (estirar por completo) las rodillas arriba.', 'Despegar la cadera del asiento al bajar.', 'Bajar demasiado rápido.'],
    consejo: 'Perfecta para ganar fuerza en piernas de forma segura antes de pasar a la barra.'
  },
  {
    id: 'zancadas',
    nombre: 'Zancadas (desplantes)',
    grupo: 'Piernas', tipo: 'fuerza', emoji: '🚶‍♂️',
    musculos: ['Glúteos', 'Cuádriceps', 'Equilibrio'],
    equipo: 'Peso corporal o mancuernas',
    series: 3, reps: '10 por pierna', descanso: 60, nivel: 1,
    pasos: [
      'De pie, da un paso largo hacia adelante.',
      'Baja hasta que la rodilla de atrás casi toque el piso; la de adelante forma 90°.',
      'El torso se mantiene vertical, no inclinado hacia adelante.',
      'Regresa empujando con el talón de la pierna delantera y alterna.'
    ],
    errores: ['Paso demasiado corto (la rodilla pasa la punta del pie).', 'Inclinar el tronco hacia adelante.'],
    consejo: 'Empieza sin peso hasta dominar el equilibrio. Luego agrega mancuernas ligeras.'
  },
  {
    id: 'peso-muerto-rumano',
    nombre: 'Peso muerto rumano',
    grupo: 'Piernas', tipo: 'fuerza', emoji: '🏋️',
    musculos: ['Isquiotibiales', 'Glúteos', 'Espalda baja'],
    equipo: 'Mancuernas o barra',
    series: 3, reps: '10', descanso: 90, nivel: 2,
    pasos: [
      'De pie, mancuernas frente a los muslos, rodillas ligeramente flexionadas.',
      'Empuja la cadera hacia atrás y baja las mancuernas deslizándolas pegadas a las piernas.',
      'Baja hasta la mitad de la espinilla o hasta donde la espalda siga recta.',
      'Sube apretando los glúteos y llevando la cadera al frente.'
    ],
    errores: ['Redondear la espalda.', 'Doblar demasiado las rodillas (se convierte en sentadilla).', 'Usar mucho peso antes de dominar la técnica.'],
    consejo: 'Piensa en "cerrar una puerta con la cadera": el movimiento sale de la cadera, no de la espalda.'
  },

  /* ---------- PECHO ---------- */
  {
    id: 'press-banca',
    nombre: 'Press de banca con barra',
    grupo: 'Pecho', tipo: 'fuerza', emoji: '🛋️',
    musculos: ['Pectoral', 'Tríceps', 'Hombro frontal'],
    equipo: 'Barra y banco plano',
    series: 3, reps: '10', descanso: 90, nivel: 1,
    pasos: [
      'Acuéstate con los ojos justo debajo de la barra; pies firmes en el piso.',
      'Toma la barra un poco más abierta que los hombros y saca los omóplatos hacia atrás.',
      'Baja la barra controlada hasta tocar la parte media del pecho (codos a 45°).',
      'Empuja hacia arriba exhalando hasta estirar los brazos, sin despegar la cadera del banco.'
    ],
    errores: ['Rebotar la barra en el pecho.', 'Abrir los codos a 90° (lastima el hombro).', 'Arquear demasiado la espalda.'],
    consejo: 'Empieza solo con la barra (20 kg) o con mancuernas ligeras. Pide a alguien que te cuide (spot) si subes el peso.'
  },
  {
    id: 'press-pecho-maquina',
    nombre: 'Press de pecho en máquina',
    grupo: 'Pecho', tipo: 'fuerza', emoji: '⚙️',
    musculos: ['Pectoral', 'Tríceps'],
    equipo: 'Máquina de press',
    series: 3, reps: '12', descanso: 60, nivel: 1,
    pasos: [
      'Ajusta el asiento para que las agarraderas queden a la altura del pecho.',
      'Espalda pegada al respaldo y pies apoyados.',
      'Empuja hacia el frente hasta casi estirar los brazos, exhalando.',
      'Regresa despacio (2 segundos) sin que el peso golpee.'
    ],
    errores: ['Despegar la espalda del respaldo.', 'Regresar el peso de golpe.'],
    consejo: 'La máquina guía el movimiento: es la forma más segura de trabajar pecho cuando empiezas.'
  },
  {
    id: 'flexiones',
    nombre: 'Flexiones (lagartijas)',
    grupo: 'Pecho', tipo: 'fuerza', emoji: '🤸',
    musculos: ['Pectoral', 'Tríceps', 'Core'],
    equipo: 'Peso corporal',
    series: 3, reps: '8-12', descanso: 60, nivel: 1,
    pasos: [
      'Manos en el piso un poco más abiertas que los hombros; cuerpo en línea recta.',
      'Baja el pecho hacia el piso doblando los codos a 45°.',
      'Empuja hasta estirar los brazos exhalando.',
      'Si es muy difícil, apoya las rodillas o las manos sobre un banco.'
    ],
    errores: ['Dejar caer la cadera (espalda arqueada).', 'No bajar lo suficiente.'],
    consejo: 'No necesitas equipo. Es un excelente indicador de progreso: cuenta cuántas haces cada semana.'
  },

  /* ---------- ESPALDA ---------- */
  {
    id: 'remo-maquina',
    nombre: 'Remo sentado en máquina',
    grupo: 'Espalda', tipo: 'fuerza', emoji: '🚣',
    musculos: ['Dorsales', 'Romboides', 'Bíceps'],
    equipo: 'Máquina de remo o polea baja',
    series: 3, reps: '12', descanso: 60, nivel: 1,
    pasos: [
      'Siéntate con el pecho apoyado (o el torso recto) y toma las agarraderas.',
      'Jala llevando los codos hacia atrás y pegados al cuerpo.',
      'Aprieta los omóplatos al final del movimiento, como si sostuvieras un lápiz entre ellos.',
      'Regresa despacio estirando por completo los brazos.'
    ],
    errores: ['Jalar con los brazos en vez de con la espalda.', 'Balancear el torso hacia atrás para hacer fuerza.', 'Encoger los hombros hacia las orejas.'],
    consejo: 'Piensa en "codos hacia atrás", no en "manos hacia mí". Así activas la espalda y no solo el bíceps.'
  },
  {
    id: 'jalon-pecho',
    nombre: 'Jalón al pecho (polea alta)',
    grupo: 'Espalda', tipo: 'fuerza', emoji: '⬇️',
    musculos: ['Dorsales', 'Bíceps', 'Hombro posterior'],
    equipo: 'Polea alta',
    series: 3, reps: '12', descanso: 60, nivel: 1,
    pasos: [
      'Toma la barra más abierto que los hombros y siéntate con los muslos bajo el soporte.',
      'Inclina apenas el torso hacia atrás y saca el pecho.',
      'Jala la barra hacia la parte alta del pecho llevando los codos hacia abajo y atrás.',
      'Regresa controlando hasta estirar los brazos (sin soltar los hombros).'
    ],
    errores: ['Echarse muy hacia atrás y usar impulso.', 'Jalar detrás del cuello.', 'Usar demasiado peso y hacer medias repeticiones.'],
    consejo: 'Es el paso previo a las dominadas. Cuando puedas jalar tu peso corporal, ya estás listo para intentarlas.'
  },

  /* ---------- HOMBROS ---------- */
  {
    id: 'press-hombros',
    nombre: 'Press de hombros con mancuernas',
    grupo: 'Hombros', tipo: 'fuerza', emoji: '🙌',
    musculos: ['Deltoides', 'Tríceps'],
    equipo: 'Mancuernas y banco con respaldo',
    series: 3, reps: '10', descanso: 90, nivel: 1,
    pasos: [
      'Sentado con la espalda apoyada, mancuernas a la altura de las orejas, palmas al frente.',
      'Empuja hacia arriba hasta casi juntar las mancuernas sobre la cabeza.',
      'Baja despacio hasta que los codos formen 90°.',
      'Mantén el core apretado y no arquees la espalda.'
    ],
    errores: ['Arquear la espalda baja al empujar.', 'Bajar demasiado las mancuernas (por debajo del hombro).'],
    consejo: 'Sentado con respaldo es más seguro para aprender que de pie. Empieza con 4 – 6 kg por mano.'
  },
  {
    id: 'elevaciones-laterales',
    nombre: 'Elevaciones laterales',
    grupo: 'Hombros', tipo: 'fuerza', emoji: '🕊️',
    musculos: ['Deltoides lateral'],
    equipo: 'Mancuernas ligeras',
    series: 3, reps: '12-15', descanso: 60, nivel: 1,
    pasos: [
      'De pie, mancuernas a los lados, codos ligeramente flexionados.',
      'Eleva los brazos hacia los lados hasta la altura de los hombros, como si sirvieras agua de dos jarras.',
      'Pausa un segundo arriba.',
      'Baja despacio controlando el peso.'
    ],
    errores: ['Subir los hombros hacia las orejas.', 'Usar impulso con el cuerpo.', 'Usar mancuernas demasiado pesadas.'],
    consejo: 'Aquí el peso ligero gana: 2 – 4 kg bien hechos valen más que 10 kg con impulso.'
  },

  /* ---------- BRAZOS ---------- */
  {
    id: 'curl-biceps',
    nombre: 'Curl de bíceps con mancuernas',
    grupo: 'Brazos', tipo: 'fuerza', emoji: '💪',
    musculos: ['Bíceps', 'Antebrazo'],
    equipo: 'Mancuernas',
    series: 3, reps: '12', descanso: 60, nivel: 1,
    pasos: [
      'De pie, mancuernas a los lados con las palmas al frente, codos pegados al cuerpo.',
      'Flexiona los codos subiendo las mancuernas hacia los hombros.',
      'Aprieta el bíceps arriba un segundo.',
      'Baja despacio hasta estirar el brazo por completo.'
    ],
    errores: ['Balancear el cuerpo para subir el peso.', 'Mover los codos hacia adelante.', 'No bajar por completo.'],
    consejo: 'Los codos no se mueven: son la bisagra. Si se mueven, el peso es demasiado.'
  },
  {
    id: 'extension-triceps',
    nombre: 'Extensión de tríceps en polea',
    grupo: 'Brazos', tipo: 'fuerza', emoji: '🔽',
    musculos: ['Tríceps'],
    equipo: 'Polea alta con cuerda o barra',
    series: 3, reps: '12', descanso: 60, nivel: 1,
    pasos: [
      'De pie frente a la polea, toma la cuerda con los codos pegados al cuerpo.',
      'Empuja hacia abajo hasta estirar por completo los brazos.',
      'Separa un poco las manos al final para apretar más el tríceps.',
      'Regresa despacio hasta que los antebrazos queden paralelos al piso.'
    ],
    errores: ['Separar los codos del cuerpo.', 'Inclinarse hacia adelante para empujar con el cuerpo.'],
    consejo: 'El tríceps es 2/3 del brazo: si quieres brazos más grandes, no lo olvides.'
  },

  /* ---------- CORE ---------- */
  {
    id: 'plancha',
    nombre: 'Plancha abdominal',
    grupo: 'Core', tipo: 'core', emoji: '🧘',
    musculos: ['Abdomen', 'Espalda baja', 'Hombros'],
    equipo: 'Peso corporal',
    series: 3, reps: '20-30 seg', descanso: 45, nivel: 1,
    pasos: [
      'Apóyate en antebrazos y puntas de los pies; codos debajo de los hombros.',
      'Cuerpo en una sola línea recta desde la cabeza hasta los talones.',
      'Aprieta el abdomen y los glúteos; mira al piso.',
      'Respira con normalidad y aguanta el tiempo indicado.'
    ],
    errores: ['Subir la cadera (forma de montaña).', 'Dejar caer la cadera (espalda arqueada).', 'Aguantar la respiración.'],
    consejo: 'Empieza con 20 segundos y suma 5 cada semana. Un core fuerte protege tu espalda en todos los ejercicios.'
  },
  {
    id: 'crunch',
    nombre: 'Crunch abdominal',
    grupo: 'Core', tipo: 'core', emoji: '🔥',
    musculos: ['Abdomen superior'],
    equipo: 'Peso corporal o colchoneta',
    series: 3, reps: '15', descanso: 45, nivel: 1,
    pasos: [
      'Acostado boca arriba, rodillas flexionadas y pies en el piso.',
      'Manos en las sienes (sin jalar el cuello).',
      'Eleva los hombros del piso contrayendo el abdomen y exhalando.',
      'Baja despacio sin dejar caer la cabeza.'
    ],
    errores: ['Jalar la cabeza con las manos.', 'Levantar toda la espalda (eso es un sit-up).', 'Hacerlo muy rápido.'],
    consejo: 'El movimiento es corto: solo subes los omóplatos. La calidad importa más que la cantidad.'
  }
];

/* Plan de cuerpo completo (Full Body) 3 días por semana. Se alterna A → B → C. */
const RUTINAS = [
  {
    id: 'A', nombre: 'Día A', subtitulo: 'Cuerpo completo · Enfoque empuje', color: '#4ade80', duracion: 45,
    ejercicios: ['caminata-calentamiento', 'sentadilla-goblet', 'press-banca', 'remo-maquina', 'plancha', 'bicicleta-estatica']
  },
  {
    id: 'B', nombre: 'Día B', subtitulo: 'Cuerpo completo · Enfoque tracción', color: '#60a5fa', duracion: 45,
    ejercicios: ['caminata-calentamiento', 'prensa-piernas', 'jalon-pecho', 'press-hombros', 'curl-biceps', 'extension-triceps', 'crunch']
  },
  {
    id: 'C', nombre: 'Día C', subtitulo: 'Cuerpo completo · Enfoque piernas', color: '#f472b6', duracion: 45,
    ejercicios: ['caminata-calentamiento', 'peso-muerto-rumano', 'zancadas', 'press-pecho-maquina', 'elevaciones-laterales', 'plancha', 'eliptica']
  }
];

const CONSEJOS = [
  'Técnica primero, peso después. Domina el movimiento con poco peso antes de subir.',
  'Descansa al menos un día entre sesiones: el músculo crece cuando descansas, no cuando entrenas.',
  'Toma agua antes, durante y después del entrenamiento.',
  'Duerme 7 – 9 horas. El sueño es la mejor herramienta de recuperación que existe.',
  'Anota el peso que usas en cada ejercicio y súbelo poco a poco. Eso se llama progresión.',
  'No compares tu día 1 con el año 5 de alguien más. Compite contigo.',
  'Si algo duele (no arde, duele), detente y pregunta a un instructor.',
  'Come proteína en cada comida: pollo, huevo, frijol, atún, yogur.',
  'Llega con un plan. Abrir esta app antes de entrar al gym ya es medio camino.',
  'La constancia le gana al entrenamiento perfecto: 3 días a la semana, todas las semanas.',
  'Respira: exhala en el esfuerzo (al empujar o jalar) e inhala al regresar.',
  'Limpia la máquina después de usarla y regresa las pesas a su lugar. Buen gym, buena gente.',
  'Las primeras 2 semanas es normal sentir dolor muscular al día siguiente. Pasa solo.',
  'Estira 5 minutos al terminar: piernas, pecho y espalda. Tu cuerpo te lo agradece mañana.'
];

const PRIMEROS_PASOS = [
  { titulo: 'Elige tu día', texto: 'Empieza con el Día A. Alterna A → B → C, tres veces por semana, con un día de descanso entre cada uno.' },
  { titulo: 'Sigue la rutina', texto: 'Toca cada ejercicio para ver cómo se hace, márcalo al terminar y usa el temporizador entre series.' },
  { titulo: 'Registra tu progreso', texto: 'Al finalizar se guarda tu sesión. Revisa tu historial, tu IMC y tu consumo de agua en Salud.' }
];
