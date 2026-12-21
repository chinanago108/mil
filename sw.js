/* ミルをアプリとしてインストールできるようにするための最小限のサービスワーカー。
   キャッシュはせず、常に最新版を読み込む(更新がすぐ反映されるように)。 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request)); });
