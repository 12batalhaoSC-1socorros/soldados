// Service worker mínimo: deixa o site instalável como aplicativo.
// NÃO guarda nada em cache: o site sempre vem da internet, então uma atualização (novo index.html) aparece na hora.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
