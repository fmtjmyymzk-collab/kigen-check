// Opens the app instantly: the page comes from this phone's cache, and a fresh
// copy is fetched in the background for next time. Data calls go straight to Google.
var CACHE = "kigen-v2";
var SHELL = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png", "zxing.min.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.hostname.indexOf("google.com") >= 0 || url.hostname.indexOf("googleusercontent.com") >= 0) return; // data: always live
  var sameOrigin = url.origin === self.location.origin;
  var cacheable = sameOrigin || url.hostname === "unpkg.com" || url.hostname.indexOf("fonts.g") === 0;
  if (!cacheable) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: sameOrigin }).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      if (hit) { e.waitUntil(fresh); return hit; }   // instant from cache, update in background
      return fresh;
    });
  }));
});
