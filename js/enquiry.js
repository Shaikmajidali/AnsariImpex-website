// Emails each enquiry through FormSubmit. The WhatsApp button also opens WhatsApp.
const COMPANY_EMAIL='ansariimpex.007@gmail.com';
const OFFICIAL_EMAIL=''; // put the official email here to send a copy to it
const WHATSAPP='919032518592';

function initEnquiry(){
  const $=i=>document.getElementById(i);
  const status=t=>$('st').textContent=document.documentElement.lang==='ar'&&ARABIC[t]||t;
  const message=()=>`Enquiry from ${$('n').value}\nContact: ${$('r').value}\nCountry: ${$('c').value}\nProduct: ${$('p').value}\n${$('q').value}`;
  const link=()=>$('sw').href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(message());
  $('enquiry').addEventListener('input',link); link();
  let sending=false;

  async function email(){
    if(sending) return;
    sending=true; status('Sending your enquiry...');
    const body={name:$('n').value,contact:$('r').value,country:$('c').value,product:$('p').value,requirements:$('q').value,_subject:'Website enquiry'};
    if(OFFICIAL_EMAIL) body._cc=OFFICIAL_EMAIL;
    try{
      const r=await fetch('https://formsubmit.co/ajax/'+COMPANY_EMAIL,{method:'POST',headers:{'content-type':'application/json',accept:'application/json'},body:JSON.stringify(body)});
      const d=await r.json();
      if(!r.ok||String(d.success)!=='true') throw 0;
      status('Your enquiry has been emailed to us.');
    }catch(e){status('The email was not sent. Please contact us on WhatsApp.')}
    sending=false;
  }
  function send(event){
    if(!$('n').value.trim()||!$('r').value.trim()){
      event.preventDefault(); status('Please enter your name and your email or phone number.'); return;
    }
    link(); email();
  }
  $('sw').onclick=send;
  $('se').href='#enquiry'; $('se').removeAttribute('target');
  $('se').onclick=e=>{send(e);e.preventDefault()};
}
