// Puts each HTML file into its place, then starts the menu and enquiry form
const slots=[...document.querySelectorAll('[data-file]')];
Promise.all(slots.map(async s=>{
  const r=await fetch(s.dataset.file);
  if(!r.ok) throw new Error(s.dataset.file);
  return r.text();
})).then(html=>{
  slots.forEach((s,i)=>s.outerHTML=html[i]);
  initMenu();
  initEnquiry();
  initLanguage();
  initPrices();
  initDownloads();
  if(location.hash) document.querySelector(location.hash)?.scrollIntoView();
}).catch(()=>{
  document.body.textContent='The page could not load. Open it through a web server or the live website.';
});
