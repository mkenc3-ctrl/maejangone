// 점포ONE © 2026 이상호. 모든 권리 보유. 저작권자의 서면 허락 없이 복제·배포·수정·재사용할 수 없습니다.
// 앱 설치(홈 화면 추가)와 인터넷이 끊겨도 열리게 하는 서비스 워커 — 화면 파일은 네트워크 우선(고친 판이 바로 보임), 끊기면 저장본
var CACHE = 'maejangone-v117';
var SHELL = ['store.html', 'js/core.js', 'js/seed.js', 'js/food.js', 'js/docs.js', 'js/staff.js', 'js/work.js', 'js/slip.js', 'js/salesin.js', 'js/xport.js', 'js/sns.js', 'js/close.js', 'js/photo.js', 'js/report.js', 'js/chat.js', 'js/tax.js', 'js/fin.js', 'js/intro.js', 'js/hq.js', 'js/sync.js', 'js/people.js', 'js/stdform.js', 'js/foodone.js', 'js/visa.js', 'js/chg.js', 'js/hcal.js', 'js/restart.js', 'js/stksheet.js', 'js/opreq.js', 'js/roster.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var same = new URL(e.request.url).origin === location.origin;
  if (!same) return; // 글자 읽기 도구 등 바깥 파일은 브라우저에 맡김
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function (res) {
    if (res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); }
    return res;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
