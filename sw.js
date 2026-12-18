var C="alc-v4";
var HOSTS=["www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com","cdnjs.cloudflare.com"];
var PRE=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
var EXT=["app","auth","firestore"].map(function(x){return"https://www.gstatic.com/firebasejs/10.12.2/firebase-"+x+"-compat.js"});
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){
 return Promise.all([c.addAll(PRE)].concat(EXT.map(function(u){return c.add(new Request(u,{mode:"no-cors"})).catch(function(){})})))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function nav(r){return new Promise(function(res){var done=false;
 var t=setTimeout(function(){caches.match("index.html").then(function(m){if(m&&!done){done=true;res(m)}})},2500);
 fetch(r).then(function(n){var cp=n.clone();caches.open(C).then(function(c){c.put("index.html",cp)}).catch(function(){});if(!done){done=true;clearTimeout(t);res(n)}})
 .catch(function(){clearTimeout(t);caches.match("index.html").then(function(m){if(!done){done=true;res(m||Response.error())}})})})}
self.addEventListener("fetch",function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=="GET")return;
 if(u.origin!==location.origin&&HOSTS.indexOf(u.hostname)<0)return;
 if(r.mode==="navigate"){e.respondWith(nav(r));return}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&(res.ok||res.type==="opaque")){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)}).catch(function(){})}return res})}))});
