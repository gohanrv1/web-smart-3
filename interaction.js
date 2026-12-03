(() => {
  const nav=document.querySelector('#navigation');
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const sections=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);
  function updateActive(){
    let active=sections[0];const offset=document.querySelector('.site-header').getBoundingClientRect().height+40;
    for(const section of sections)if(section.getBoundingClientRect().top<=offset)active=section;
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)active=sections.at(-1);
    links.forEach(a=>{if(active&&a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  }
  if(sections.length){let queued=false;addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>{updateActive();queued=false})}},{passive:true});addEventListener('resize',updateActive);updateActive();
    links.forEach(a=>a.addEventListener('click',()=>{closeMenu();document.querySelector(a.hash)?.focus({preventScroll:true})}));
  }
  const config=window.SMART_CONFIG||{};
  const contactChannels=document.querySelector('#contact-channels');
  if(contactChannels){
    if(config.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)){const a=document.createElement('a');a.href='mailto:'+config.email;a.textContent=config.email;contactChannels.append(a)}
    if(config.phone&&/^[+\d\s()-]+$/.test(config.phone)){const a=document.createElement('a');a.href='tel:'+config.phone.replace(/[^+\d]/g,'');a.textContent=config.phone;contactChannels.append(a)}
    if(config.address){const p=document.createElement('p');p.textContent=config.address;contactChannels.append(p)}
    if(contactChannels.childElementCount)document.querySelector('#channels-pending').hidden=true;
  }
  const form=document.querySelector('#contact-form');if(!form)return;
  // Local demonstration: no server endpoint, storage, or network submission.
  form.noValidate=true;
  const status=document.querySelector('#form-status'),fields=[...form.querySelectorAll('input,textarea,select')];
  const submit=form.querySelector('button[type="submit"]');let busy=false;
  const endpoint=typeof config.contactEndpoint==='string'&&config.contactEndpoint.startsWith('https://')?config.contactEndpoint:'';
  submit.disabled=false;
  if(endpoint){submit.textContent='Enviar solicitud';form.querySelector('.form-notice').textContent='Los datos de este formulario se enviarán para atender tu solicitud.'}
  const service=form.querySelector('#service'),value=new URLSearchParams(location.search).get('servicio');
  if(value&&[...service.options].some(o=>o.value===value))service.value=value;
  fields.forEach(field=>{const error=document.createElement('p');error.id=field.id+'-error';error.className='field-error';field.after(error);field.setAttribute('aria-describedby',error.id)});
  function validate(field){
    let message='';const value=field.value.trim();
    if(field.required&&!value)message='Completa este campo para continuar.';
    else if(field.id==='name'&&value.length<2)message='Escribe un nombre de al menos 2 caracteres.';
    else if(field.type==='email'&&field.validity.typeMismatch)message='Escribe un correo válido, por ejemplo nombre@empresa.com.';
    else if(field.id==='message'&&value.length<10)message='Cuéntanos un poco más: escribe al menos 10 caracteres.';
    else if(field.maxLength>0&&value.length>field.maxLength)message='Reduce el texto a '+field.maxLength+' caracteres.';
    field.setAttribute('aria-invalid',String(Boolean(message)));document.getElementById(field.id+'-error').textContent=message;return !message;
  }
  fields.forEach(field=>{field.addEventListener('blur',()=>validate(field));field.addEventListener('input',()=>{status.textContent='';if(field.getAttribute('aria-invalid')==='true')validate(field)})});
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(busy)return;
    const invalid=fields.filter(field=>!validate(field));
    if(invalid.length){status.textContent='Revisa '+invalid.length+' campo'+(invalid.length===1?'':'s')+' antes de continuar.';status.dataset.state='error';invalid[0].focus();return}
    status.dataset.state='success';
    if(!endpoint){status.textContent='Prueba completada. Los campos son válidos. No se ha enviado ni guardado ningún dato; el canal corporativo está pendiente de configuración.';status.focus();return}
    busy=true;submit.disabled=true;form.setAttribute('aria-busy','true');status.dataset.state='sending';status.textContent='Enviando tu solicitud…';
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
    try{const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(fields.map(field=>[field.name,field.value.trim()]))),signal:controller.signal});if(!response.ok)throw Error('send');status.dataset.state='success';status.textContent='Solicitud enviada. El canal corporativo ha recibido tu mensaje.'}
    catch{status.dataset.state='error';status.textContent='No pudimos enviar la solicitud. Conservamos lo que escribiste en pantalla para que puedas volver a intentarlo.'}
    finally{clearTimeout(timeout);busy=false;submit.disabled=false;form.removeAttribute('aria-busy');status.focus()}
  });
})();
