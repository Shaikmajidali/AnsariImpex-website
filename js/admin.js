const $=i=>document.getElementById(i);
let adminName='', password='', data={};
const say=t=>$('msg').textContent=t;
const api=(method,body)=>fetch('api/prices',{method,body,cache:'no-store',headers:{'x-name':encodeURIComponent(adminName),'x-password':encodeURIComponent(password)}});
COUNTRIES.forEach(c=>$('country').add(new Option(c,c)));

$('sign').onclick=async()=>{
  adminName=$('adminName').value.trim(); password=$('password').value; say('Signing in...');
  try{
    const check=await api('POST');
    if(check.status===401) return say('Wrong name or password.');
    const saved=await api('GET');
    if(!check.ok||!saved.ok) throw 0;
    data=await saved.json();
    $('login').hidden=true; $('panel').hidden=false; $('who').textContent='Signed in as '+adminName; say(''); draw();
  }catch(e){say('Could not connect. Check the Cloudflare setup.')}
};

// Makes the picture small so the price list stays fast
async function shrink(file){
  const img=await createImageBitmap(file), k=Math.min(1,480/Math.max(img.width,img.height));
  const c=document.createElement('canvas');
  c.width=Math.round(img.width*k); c.height=Math.round(img.height*k);
  const x=c.getContext('2d');
  x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL('image/jpeg',0.75);
}

// Saves first, and changes the screen only when saving worked
async function save(next){
  say('Saving...');
  const r=await api('PUT',JSON.stringify(next)).catch(()=>null);
  if(!r||!r.ok){say('Not saved. Please try again.');return false}
  data=next; draw(); say('Saved. The website may take a minute to update.');
  return true;
}
function draw(){
  const c=$('country').value, box=$('list');
  box.textContent='';
  (data[c]||[]).forEach((item,n)=>{
    const row=box.appendChild(document.createElement('p'));
    row.textContent=item.name+': '+item.currency+' '+item.price+(item.unit?' / '+item.unit:'')+' ';
    if(item.image){const pic=document.createElement('img');pic.src=item.image;pic.alt='';pic.className='thumb';row.prepend(pic)}
    const del=row.appendChild(document.createElement('button'));
    del.textContent='Delete';
    del.onclick=()=>{if(del.textContent==='Delete'){del.textContent='Click again to delete';return}
      save({...data,[c]:data[c].filter((_,i)=>i!==n)})};
  });
}
$('country').onchange=draw;
$('add').onclick=async()=>{
  const item={};
  ['name','nameAr','price','currency','unit'].forEach(k=>item[k]=$(k).value.trim());
  if(!item.name||!item.price||!item.currency||Number(item.price)<0) return say('Enter the product name, price and currency.');
  const c=$('country').value;
  $('add').disabled=true;
  const file=$('image').files[0];
  const old=(data[c]||[]).find(i=>i.name.toLowerCase()===item.name.toLowerCase());
  try{item.image=file?await shrink(file):old&&old.image||''}
  catch(e){$('add').disabled=false;return say('This picture could not be read. Try a JPG or PNG.')}
  // Adding the same product name again updates its price
  const others=(data[c]||[]).filter(i=>i.name.toLowerCase()!==item.name.toLowerCase());
  if(await save({...data,[c]:[...others,item]})) ['name','nameAr','price','unit','image'].forEach(k=>$(k).value='');
  $('add').disabled=false;
};
