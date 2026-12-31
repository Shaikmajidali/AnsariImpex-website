function initMenu(){
const m=document.getElementById('m'),nav=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');m.setAttribute('aria-expanded',false)};
}
