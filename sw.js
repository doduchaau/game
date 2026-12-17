// Mở ngay bản đã lưu, không chờ mạng. Mỗi lần sửa game PHẢI tăng số ở KHO: máy người chơi sẽ tải trọn bản mới ở nền và dùng từ lần mở sau.
const KHO = 'wls-11';
const TEP = [
  './',
  'index.html',
  'style.css',
  'manifest.webmanifest',
  'js/countries.js',
  'js/bonganh.js',
  'js/thamquyen.js',
  'js/engine.js',
  'js/ngansach.js',
  'js/thuongmai.js',
  'js/quansu.js',
  'js/tancong.js',
  'js/thoigian.js',
  'js/ui-thuongmai.js',
  'js/ui-quansu.js',
  'js/content-chientranh.js',
  'js/content-quansu.js',
  'js/content-bovoibo.js',
  'js/content-chuoi.js',
  'js/content-trongnuoc.js',
  'js/content-bonganh.js',
  'js/content-quocgia.js',
  'js/content-quocsach.js',
  'js/content-daisu.js',
  'js/content-nuocngoai.js',
  'js/bieudo.js',
  'js/canhve.js',
  'js/ui.js',
  'font/vietnamese.woff2',
  'font/latin.woff2',
  'font/latin-ext.woff2',
  'anh/icon-192.png',
  'anh/icon-512.png',
  'anh/icon-180.png',
];
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP.map(t => new Request(t, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('wls-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(KHO).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
