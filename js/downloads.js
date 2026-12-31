// Shows a download button when its PDF is in the files folder
function initDownloads(){
  document.querySelectorAll('[data-pdf]').forEach(async a=>{
    const file=a.dataset.pdf;
    const r=await fetch(file,{method:'HEAD'}).catch(()=>null);
    if(!r||!r.ok||!(r.headers.get('content-type')||'').includes('pdf')) return;
    a.href=file;
    a.hidden=false;
    document.querySelector('[data-soon="'+file+'"]').remove();
  });
}
