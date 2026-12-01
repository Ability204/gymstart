/* GymStart · Service Worker
   Estrategia "red primero, caché de respaldo": siempre intenta traer la versión
   más nueva y, si no hay internet, sirve la copia guardada (funciona offline). */
const CACHE = 'gymstart-v4'; // subir la versión al publicar cambios
const ARCHIVOS = [
  './', './index.html', './css/styles.css', './js/data.js', './js/app.js',
  './manifest.json', './icons/icon-192.png', './icons/icon-512.png',
  './gifs/caminata-calentamiento.gif',
  './gifs/bicicleta-estatica.gif',
  './gifs/eliptica.gif',
  './gifs/sentadilla-goblet.gif',
  './gifs/prensa-piernas.gif',
  './gifs/zancadas.gif',
  './gifs/peso-muerto-rumano.gif',
  './gifs/press-banca.gif',
  './gifs/press-pecho-maquina.gif',
  './gifs/flexiones.gif',
  './gifs/remo-maquina.gif',
  './gifs/jalon-pecho.gif',
  './gifs/press-hombros.gif',
  './gifs/elevaciones-laterales.gif',
  './gifs/curl-biceps.gif',
  './gifs/extension-triceps.gif',
  './gifs/plancha.gif',
  './gifs/crunch.gif'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // cache: 'no-cache' obliga a revalidar con el servidor (evita servir archivos viejos tras una actualización)
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        const copia = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
