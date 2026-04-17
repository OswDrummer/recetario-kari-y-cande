const CACHE_NAME = 'recetario-v2'; // Cambiamos a v2 para forzar la actualización
const assets = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './portada.jpg',
  './manifest.json',
  './batidos.html',
  './especialidades.html',
  './galletas.html',
  './postres.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Intentamos cachear todo; si un archivo aún no existe (ej. galletas.html), 
      // podrías tener un error en la consola, pero el sitio seguirá funcionando.
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});