// Shows the products and prices of the selected country
function initPrices(){
  const select=document.getElementById('price-country'), box=document.getElementById('price-list');
  const tr=s=>document.documentElement.lang==='ar'&&ARABIC[s]||s;
  let data={}, failed=false;
  COUNTRIES.forEach(c=>select.add(new Option(c,c)));
  function show(){
    [...select.options].forEach(o=>o.text=tr(o.value||'Select your country'));
    box.textContent='';
    const c=select.value;
    if(!c) return;
    const items=data[c]||[];
    if(failed||!items.length){
      box.textContent=tr(failed?'Prices could not be loaded. Please contact us.':'No prices added for this country yet. Please contact us.');
      return;
    }
    const table=box.appendChild(document.createElement('table'));
    const row=(cells,tag)=>{const r=table.insertRow();cells.forEach(v=>r.appendChild(document.createElement(tag)).textContent=v)};
    row([tr('Product'),tr('Price')],'th');
    const ar=document.documentElement.lang==='ar';
    items.forEach(i=>{
      row([ar&&i.nameAr||i.name, i.currency+' '+i.price+(i.unit?' / '+i.unit:'')],'td');
      if(!i.image) return;
      const pic=document.createElement('img');
      pic.src=i.image; pic.alt=''; pic.className='thumb';
      table.rows[table.rows.length-1].cells[0].prepend(pic);
    });
  }
  select.onchange=show;
  new MutationObserver(show).observe(document.documentElement,{attributeFilter:['lang']});
  show();
  fetch('api/prices',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()})
    .then(d=>data=d).catch(()=>failed=true).finally(show);
}
