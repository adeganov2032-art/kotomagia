const V="kotomagia-2026-12-07-shop";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))))});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{const k=await caches.keys();await Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)));await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(u.hostname.endsWith("supabase.co"))return;
const shell=r.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html");
if(shell){e.respondWith((async()=>{try{const n=await fetch(r);const c=await caches.open(V);c.put("./index.html",n.clone());return n}catch(err){const c=await caches.open(V);return await c.match("./index.html")||await c.match("./")||Response.error()}})());return}
e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r);
if(hit){fetch(r).then(x=>{if(x&&x.status===200)c.put(r,x.clone())}).catch(()=>{});return hit}
try{const n=await fetch(r);if(n&&n.status===200)c.put(r,n.clone());return n}catch(err){return hit||Response.error()}})())});