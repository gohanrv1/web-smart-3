async page => {
  const results=[],errors=[];page.on('pageerror',e=>errors.push(e.message));
  const check=(condition,message)=>{if(!condition)throw Error(message);results.push(message)};
  const base='http://127.0.0.1:4173/';
  for(const width of [1440,768,390,320]){
    await page.setViewportSize({width,height:900});
    for(const name of ['index','nosotros','servicios','proyectos','contacto']){
      await page.goto(base+name+'.html');await page.evaluate(()=>document.fonts.ready);
      check(await page.locator('h1').count()===1,name+' h1 '+width);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' sin desbordamiento '+width);
      check(await page.locator('#navigation [aria-current=page]').count()===1,name+' navegación activa '+width);
      if(width===1440||width===390)await page.screenshot({path:'territorio-vivo-qa/final-'+name+'-'+width+'.png',fullPage:true});
    }
  }
  await page.setViewportSize({width:390,height:844});await page.goto(base);
  await page.locator('.menu-toggle').click();check(await page.locator('.menu-toggle').getAttribute('aria-expanded')==='true','Menú móvil abre');
  await page.keyboard.press('Escape');check(await page.locator('.menu-toggle').getAttribute('aria-expanded')==='false','Escape cierra menú');
  await page.locator('.menu-toggle').click();await page.locator('#navigation a[href="servicios.html"]').click();check(page.url().endsWith('servicios.html'),'Navegación multipágina');
  await page.goto(base+'index.html');await page.locator('.map-tabs [data-place=tumaco]').click();check((await page.locator('#map-title').textContent()).includes('aprendizaje'),'Selección de Tumaco');
  await page.locator('.map-point[data-place=meta]').focus();await page.keyboard.press('Enter');check((await page.locator('#map-title').textContent()).includes('METATIC'),'Mapa con teclado');
  await page.locator('#zoom-in').click();check(await page.locator('#zoom-level').textContent()==='150 %','Zoom');await page.locator('#zoom-reset').click();check(await page.locator('#zoom-level').textContent()==='100 %','Restablecer mapa');
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();check(await page.locator('#motion-toggle').getAttribute('aria-pressed')==='true','Preferencia de movimiento reducido');
  await page.goto(base+'contacto.html?servicio=Ingenier%C3%ADa%20y%20consultor%C3%ADa');check(await page.locator('#service').inputValue()==='Ingeniería y consultoría','Servicio preseleccionado');
  await page.locator('button[type=submit]').click();check(await page.locator('#name').getAttribute('aria-invalid')==='true','Validación de campos vacíos');
  await page.locator('#name').fill('Prueba QA');await page.locator('#email').fill('correo-invalido');await page.locator('#message').fill('Consulta de prueba para un proyecto educativo.');await page.locator('button[type=submit]').click();check(await page.locator('#email').getAttribute('aria-invalid')==='true','Validación de correo');
  await page.screenshot({path:'territorio-vivo-qa/form-errors.png',fullPage:true});
  await page.locator('#email').fill('qa@example.com');await page.locator('button[type=submit]').click();check((await page.locator('#form-status').textContent()).includes('No se ha enviado'),'Confirmación honesta de prueba local');
  await page.screenshot({path:'territorio-vivo-qa/form-confirmation.png',fullPage:true});
  await page.route('**/site-config.js',route=>route.fulfill({contentType:'text/javascript',body:"window.SMART_CONFIG={contactEndpoint:'https://receiver.example/submit'}"}));
  await page.route('https://receiver.example/submit',route=>route.fulfill({status:500,body:'error'}));
  await page.reload();await page.locator('#name').fill('Prueba QA');await page.locator('#email').fill('qa@example.com');await page.locator('#message').fill('Consulta de prueba para un proyecto educativo.');await page.locator('button[type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('#form-status').dataset.state==='error');check((await page.locator('#message').inputValue()).includes('proyecto educativo'),'Error conserva los datos');
  await page.unroute('https://receiver.example/submit');await page.route('https://receiver.example/submit',route=>route.fulfill({status:200,body:'ok'}));await page.locator('button[type=submit]').click();await page.waitForFunction(()=>document.querySelector('#form-status').dataset.state==='success');check((await page.locator('#form-status').textContent()).includes('Solicitud enviada'),'Confirmación tras respuesta satisfactoria simulada');
  await page.unrouteAll();check(errors.length===0,'Sin errores JavaScript');return {checks:results.length,results,errors};
}
