// 우리 언제 만날까? — 오프라인 보관 v1.13
// v1.13 (2026-12-09): 버전만 올림 (관제탑 창의 v1.12와 겹치지 않게)
// v1.10 (2026-12-02): 버전만 올림
// v1.9 (2026-12-02): 분위기 파일(js/themes.js)도 보관
// v1 (2026-11-28): 처음 만듦. 앱 껍데기만 보관하고, 자료(Firebase)는 늘 새로 받아요. 새 버전이면 CACHE 이름을 바꿔요.
const CACHE = 'uri-eonje-v1.13';
const SHELL = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/store.js', 'js/time.js', 'js/parse.js', 'js/config.js', 'js/themes.js', 'img/icon.svg', 'img/icon-192.png', 'img/dalryeok.svg', 'manifest.webmanifest', 'version.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// 같은 사이트 파일: 인터넷 먼저, 안 되면 보관본
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
