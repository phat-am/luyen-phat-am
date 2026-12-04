// Lưu sẵn file của app trên điện thoại. Có mạng thì lấy bản mới nhất;
// mất mạng, hoặc trang trên mạng bị lỗi/bị xóa (404, 5xx), thì mở bản đã lưu trong máy.
const C='phatam-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const fromCache=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./',{ignoreSearch:true}):undefined));
  e.respondWith(
    fetch(r).then(res=>{
      if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}
      return fromCache().then(x=>x||res);
    }).catch(()=>fromCache().then(x=>x||Response.error()))
  );
});
