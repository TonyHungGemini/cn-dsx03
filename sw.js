var CACHE = "cn-dsx03-v11";
var ASSETS = ["./", "./index.html", "./app_style.css", "./images_catalog.js?v=11", "./images_index.js?v=11", "./pending_phones.js?v=11", "./khmer_places.js?v=11", "./app_script.js?v=11", "./security_face.js?v=11", "./manifest.webmanifest?v=11", "./icon-192.png?v=11", "./icon-512.png?v=11"];

self.addEventListener("install", function(e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      return Promise.allSettled(ASSETS.map(function(u) { return c.add(u); }));
    })
  );
});

self.addEventListener("activate", function(e) {
  e.waitUntil(
    caches.keys().then(function(ks) {
      return Promise.all(
        ks.map(function(k) {
          if (k !== CACHE) return caches.delete(k);
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

// Network-First strategy: Always fetch fresh resources from server when online; fallback to cache when offline
self.addEventListener("fetch", function(e) {
  var u = new URL(e.request.url);
  if (u.hostname.indexOf("script.google") >= 0 || u.hostname.indexOf("googleusercontent") >= 0) return;
  if (u.pathname.indexOf("/api/") >= 0) return;
  if (e.request.method !== "GET") return;

  e.respondWith(
    fetch(e.request)
      .then(function(resp) {
        if (resp && resp.status === 200) {
          var cp = resp.clone();
          caches.open(CACHE).then(function(c) {
            c.put(e.request, cp);
          });
        }
        return resp;
      })
      .catch(function() {
        return caches.match(e.request).then(function(r) {
          return r || (e.request.mode === "navigate" ? caches.match("./index.html") : null);
        });
      })
  );
});
