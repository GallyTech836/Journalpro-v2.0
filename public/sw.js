// Service worker mínimo: solo existe para que la app sea instalable.
// No cachea nada, así cada deploy de Vercel se ve al instante.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
