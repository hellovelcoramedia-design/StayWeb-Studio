(function(){
 const cfg=window.STAYWEB_CONFIG||{};
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
 const revealEls=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});revealEls.forEach(el=>io.observe(el));}else revealEls.forEach(el=>el.classList.add('visible'));
 document.querySelectorAll('[data-sales-deck]').forEach(a=>{if(cfg.salesDeckUrl)a.href=cfg.salesDeckUrl;});
 const params=new URLSearchParams(location.search),packageChoice=params.get('package'),propertyChoice=params.get('property');
 const packageField=document.querySelector('select[name="package"]');
 if(packageField&&packageChoice){const option=[...packageField.options].find(o=>o.text.toLowerCase().includes(packageChoice.toLowerCase()));if(option)packageField.value=option.value;}
 const propertyField=document.querySelector('select[name="property_type"]');
 if(propertyField&&propertyChoice){const option=[...propertyField.options].find(o=>o.text.toLowerCase().includes(propertyChoice.toLowerCase()));if(option)propertyField.value=option.value;}
 document.querySelectorAll('form[data-enquiry-form]').forEach(form=>form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const checkin=form.querySelector('[name="check_in"]'),checkout=form.querySelector('[name="check_out"]');
  if(checkin&&checkout&&checkin.value&&checkout.value&&checkout.value<=checkin.value){checkout.setCustomValidity('Check-out must be after check-in.');checkout.reportValidity();checkout.setCustomValidity('');return;}
  const data=new FormData(form),lines=[];for(const [k,v] of data.entries())lines.push(k.replace(/[_-]/g,' ')+': '+v);
  const msg='Hello StayWeb Studio, I would like to enquire.\n'+lines.join('\n');
  const status=form.querySelector('.form-status');if(status){status.style.display='block';status.textContent='Your enquiry is ready. '+(cfg.whatsappNumber?'Opening WhatsApp…':cfg.contactEmail?'Opening your email app…':'Add your WhatsApp number or email in assets/js/config.js to enable sending. You can copy the message below.');}
  const preview=form.querySelector('[data-message-preview]');if(preview){preview.hidden=false;preview.textContent=msg;}
  if(cfg.whatsappNumber){window.open('https://wa.me/'+cfg.whatsappNumber.replace(/\D/g,'')+'?text='+encodeURIComponent(msg),'_blank','noopener');}
  else if(cfg.contactEmail){window.location.href='mailto:'+cfg.contactEmail+'?subject='+encodeURIComponent('Website enquiry')+'&body='+encodeURIComponent(msg);}
 }));
 document.querySelectorAll('[data-copy-message]').forEach(btn=>btn.addEventListener('click',async()=>{const box=document.querySelector(btn.dataset.copyMessage);if(!box)return;try{await navigator.clipboard.writeText(box.textContent);btn.textContent='Copied';}catch(e){btn.textContent='Select and copy the message';}}));
})();