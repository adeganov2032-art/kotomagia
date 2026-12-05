/* КОТОМАГИЯ · офлайн-кэш, сборка 2026-12-05-pvp-fix */
const V='kotomagia-2026-12-05-pvp-fix';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();
  e.waitUntil(caches.open(V).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k!==V).map(k=>caches.delete(k)));
  await self.clients.claim();})())});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.hostname.endsWith('supabase.co'))return;
  const isShell=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html');
  if(isShell){e.respondWith((async()=>{
    try{const net=await fetch(req);const c=await caches.open(V);c.put('./index.html',net.clone());return net}
    catch(err){const c=await caches.open(V);
      return (await c.match('./index.html'))||(await c.match('./'))||Response.error()}})());return}
  e.respondWith((async()=>{
    const c=await caches.open(V);const hit=await c.match(req);
    if(hit){fetch(req).then(r=>{if(r&&r.status===200)c.put(req,r.clone())}).catch(()=>{});return hit}
    try{const net=await fetch(req);if(net&&net.status===200)c.put(req,net.clone());return net}
    catch(err){return hit||Response.error()}})());
});