// 점포ONE © 2026 이상호. 모든 권리 보유. 저작권자의 서면 허락 없이 복제·배포·수정·재사용할 수 없습니다.
// 앱 설치(홈 화면 추가)와 인터넷이 끊겨도 열리게 하는 서비스 워커 — 화면 파일은 네트워크 우선(고친 판이 바로 보임), 끊기면 저장본
var CACHE = 'maejangone-v167';
var SHELL = ['store.html', 'js/core.js', 'js/seed.js', 'js/food.js', 'js/docs.js', 'js/staff.js', 'js/work.js', 'js/slip.js', 'js/salesin.js', 'js/xport.js', 'js/sns.js', 'js/close.js', 'js/photo.js', 'js/report.js', 'js/chat.js', 'js/tax.js', 'js/taxself.js', 'js/fin.js', 'js/intro.js', 'js/hq.js', 'js/sync.js', 'js/people.js', 'js/stdform.js', 'js/foodone.js', 'js/visa.js', 'js/chg.js', 'js/hcal.js', 'js/restart.js', 'js/stksheet.js', 'js/opreq.js', 'js/roster.js', 'js/pwreset.js', 'js/push.js', 'js/staffbook.js', 'js/ease.js', 'js/plus.js', 'js/snap.js', 'js/dform.js', 'js/mrep.js', 'js/ceoview.js', 'js/howto.js', 'js/entry.js', 'js/chart3d.js', 'theme.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var same = new URL(e.request.url).origin === location.origin;
  if (!same) return; // 글자 읽기 도구 등 바깥 파일은 브라우저에 맡김
  if (/\.mp4$/i.test(new URL(e.request.url).pathname)) return; // 사용법 영상은 브라우저가 나눠 받음(아이폰 재생) · 저장 안 함
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(function (res) {
    if (res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); }
    return res;
  }).catch(function () {   // 끊기면 저장본, 저장본도 없으면(새로 생긴 파일) 잠깐 뒤 한 번 더
    return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || new Promise(function (ok) { setTimeout(ok, 500); }).then(function () { return fetch(e.request.url, { cache: 'no-cache' }); }); });
  }));
});

// 2026-12-07 앱을 닫아도 오는 알림(웹 푸시): 서버 함수 push-send 가 보낸 것을 휴대폰 알림으로 띄움
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: '점포ONE', body: e.data ? e.data.text() : '' }; }
  var opt = { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.tag || undefined, renotify: !!d.tag, data: { url: d.url || '' }, requireInteraction: !!d.urgent, vibrate: d.urgent ? [300, 120, 300, 120, 300] : [200, 100, 200] };
  e.waitUntil(self.registration.showNotification(d.title || '점포ONE', opt));
});
// 알림을 누르면: 열려 있는 점포ONE 창으로 가서 그 화면을 열고, 없으면 새로 엶
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || (self.registration.scope + 'store.html');
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ws) {
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i];
      if (w.url.indexOf(self.registration.scope) === 0 && 'focus' in w) { return w.focus().then(function (c) { return c && 'navigate' in c ? c.navigate(url) : c; }).catch(function () { }); }
    }
    return self.clients.openWindow ? self.clients.openWindow(url) : null;
  }));
});
