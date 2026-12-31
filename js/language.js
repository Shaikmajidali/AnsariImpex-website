function initLanguage(){
  const nodes=[], walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const n=walk.currentNode, key=n.nodeValue.trim();
    if(ARABIC[key]) nodes.push([n,n.nodeValue,key]);
  }
  const attrs=[];
  document.querySelectorAll('[alt],[placeholder],[aria-label]').forEach(el=>{
    ['alt','placeholder','aria-label'].forEach(a=>{
      const v=el.getAttribute(a);
      if(v&&ARABIC[v]) attrs.push([el,a,v]);
    });
  });
  function setLanguage(lang){
    const ar=lang==='ar';
    document.documentElement.lang=lang;
    document.documentElement.dir=ar?'rtl':'ltr';
    nodes.forEach(([n,en,key])=>n.nodeValue=ar?en.replace(key,ARABIC[key]):en);
    attrs.forEach(([el,a,en])=>el.setAttribute(a,ar?ARABIC[en]:en));
    document.querySelectorAll('img[data-swap]').forEach(i=>i.src='images/'+i.dataset.swap+(ar?'-ar':'')+'.jpg');
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
    document.getElementById('enquiry').dispatchEvent(new Event('input'));
    try{localStorage.setItem('lang',lang)}catch(e){}
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang));
  let saved='en';
  try{saved=localStorage.getItem('lang')||'en'}catch(e){}
  setLanguage(saved);
}
