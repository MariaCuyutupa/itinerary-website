var C="trip-v3",P=["./","index.html","data/stays.csv","data/activities.csv","data/flights.csv","config.js","manifest.json","icon.svg"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(P)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  var u=new URL(e.request.url);
  if(u.hostname==="maps.google.com"||u.hostname==="www.google.com")return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok||r.type==="opaque"){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:false}).then(function(m){return m||caches.match("index.html")})}));
});
