const regions = {
  agua: {label:'Agua', mark:'≋', title:'El Santuario del Agua', color:'#8ed1e3', lore:'Las cascadas suben hacia las montañas. Bajo el agua, tres mecanismos esperan la luz de la linterna para devolverle al río su cauce.', cast:['Slime_de_Agua','Serpiente_Abisal']},
  tierra: {label:'Tierra', mark:'◇', title:'Las Raíces de la Tierra', color:'#b6ce89', lore:'Las raíces se abren paso entre las rocas y crecen hacia el cielo. Tres semillas perdidas guardan la fuerza del árbol ancestral.',cast:['Guardian_de_Piedra','Titan_de_Piedra']},
  fuego: {label:'Fuego', mark:'♢', title:'El Valle de las Brasas', color:'#f3ab76', lore:'Bajo la ceniza aún arde el fuego que protegía el valle. La Linterna de los Ecos distingue los braseros verdaderos entre las llamas.',cast:['Demonio_de_Brasas','Salamandra_Infernal']},
  viento: {label:'Viento', mark:'∿', title:'Los Dominios del Viento', color:'#c5bded', lore:'Las plataformas flotan a la deriva. Tras los tres tótems que gobiernan las corrientes, alguien del pasado del mago aguarda al aprendiz.',cast:['Espiritu_del_Viento','Amigo']},
  bosque: {label:'El bosque', mark:'✧', title:'Los rostros del bosque', color:'#dfc687', lore:'Una señal trae al aprendiz de vuelta a casa. Un espíritu, un maestro y un rey conocen fragmentos distintos de lo que ocurrió en su ausencia.',cast:['Aprendiz','Espiritu_del_Bosque','Mago_de_las_Brasas','Rey']},
  mapa: {label:'Mapa', mark:'⌖', title:'El bosque completo', color:'#b4d7bd', lore:'Explora la maqueta del bosque desde arriba. Gira el terreno, acércate a los santuarios y sigue los caminos que conectan los cuatro elementos.',cast:['Mapa']}
};
const figures = {
  Slime_de_Agua:['Slime de Agua','Criatura del santuario','agua','Vigila las orillas y se acerca al aprendiz con pequeños saltos.'],
  Serpiente_Abisal:['Serpiente Abisal','Guardiana del mecanismo','serpiente','Acecha junto al último mecanismo del río y lo defiende con proyectiles de agua.'],
  Guardian_de_Piedra:['Guardián de Piedra','Centinela de las raíces','tierra','Despierta cuando alguien se acerca y golpea el suelo con sus puños de roca.'],
  Titan_de_Piedra:['Titán de Piedra','Guardián de la semilla','titan','Protege la última semilla. Sus golpes envían ondas de choque a través del terreno.'],
  Demonio_de_Brasas:['Demonio de Brasas','Criatura del valle','demonio','Avanza entre las cenizas y sorprende con ataques rápidos antes de retroceder.'],
  Salamandra_Infernal:['Salamandra Infernal','Guardiana del brasero','fuego','Custodia el último brasero sagrado. Las llamas que deja a su paso estrechan el camino.'],
  Espiritu_del_Viento:['Espíritu del Viento','Criatura de las corrientes','viento','Vuela entre las plataformas y se lanza desde el aire cuando detecta al aprendiz.'],
  Amigo:['El antiguo amigo','Portador del artefacto real','amigo','Conoció al maestro antes de la llegada del rey. Ahora lleva un artefacto capaz de invocar ráfagas.'],
  Aprendiz:['El Aprendiz','Protagonista','aprendiz','Volvió al bosque que había abandonado. Lleva la Linterna de los Ecos para revelar lo que la corrupción oculta.'],
  Espiritu_del_Bosque:['Espíritu del Bosque','Guía del prólogo','espiritu-bosque','En la antigua casa del mago, una pequeña criatura guía al aprendiz hacia la linterna de su maestro.'],
  Mago_de_las_Brasas:['Mago de las Brasas','Maestro del aprendiz','mago','Custodió el equilibrio entre los elementos hasta que una bebida encantada debilitó su magia.'],
  Rey:['El Rey','Monarca sin magia','rey','Quiere controlar los corazones elementales. Desde las sombras, enfrenta a viejos amigos para hacerse con el bosque.'],
  Mapa:['Mapa del bosque','Maqueta del mundo','mapa','Gira con un dedo o arrastrando el ratón. Para desplazar el mapa, usa dos dedos o el botón derecho.']
};
const root = document.getElementById('atlas');
root.innerHTML = `<div class="at-inner"><header class="at-heading"><span class="at-kicker">Cuaderno del aprendiz</span><h2>Atlas del bosque</h2></header><nav class="at-nav" aria-label="Territorios y mapa"></nav><div class="at-spread"><div class="at-page"><h3 class="at-region"></h3><p class="at-lore"></p><div class="at-cast" aria-label="Modelos de este territorio"></div></div><div class="at-plate"><div class="at-stage"><div class="at-cross at-cross-a" aria-hidden="true">✧</div><div class="at-cross at-cross-b" aria-hidden="true">✧</div><img class="at-poster" alt=""><canvas class="at-canvas" hidden></canvas><button type="button" class="at-launch">Explorar en 3D</button></div><div class="at-controls" hidden><button type="button" data-action="left" aria-label="Girar a la izquierda">↶</button><button type="button" data-action="right" aria-label="Girar a la derecha">↷</button><button type="button" data-action="in" aria-label="Acercar">+</button><button type="button" data-action="out" aria-label="Alejar">−</button><button type="button" data-action="reset">Centrar</button></div><div class="at-cap"><span class="at-kicker at-role"></span><h4 class="at-name"></h4><p class="at-note"></p><span class="at-status" role="status"></span></div></div></div></div>`;
const el = s => root.querySelector(s);
let selectedRegion, currentId, viewer, pendingEngine, serial=0, wants3D=false;
const nav = el('.at-nav'), cast=el('.at-cast'), poster=el('.at-poster'), canvas=el('canvas'), launch=el('.at-launch'), controls=el('.at-controls'), status=el('.at-status');
for(const [id,r] of Object.entries(regions)){
  const b=document.createElement('button');
  b.type='button'; b.dataset.region=id;
  b.innerHTML=`<span aria-hidden="true">${r.mark}</span> ${r.label}`;
  b.onclick=()=>showRegion(id);
  nav.append(b);
}
function showRegion(id){
  selectedRegion=id;
  const group=regions[id];
  root.style.setProperty('--at-tone',group.color);
  el('.at-region').textContent=group.title; el('.at-lore').textContent=group.lore;
  nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.region===id));
  cast.replaceChildren();
  for(const key of group.cast){
    const [name,role,img]=figures[key], button=document.createElement('button');
    button.type='button';button.dataset.figure=key;
    button.innerHTML=`<img src="atlas-assets/portraits/${img}.webp" loading="lazy" alt=""><span>${name}<small>${role}</small></span>`;
    button.onclick=()=>choose(key);cast.append(button);
  }
  choose(group.cast[0]);
}
function choose(id){
  serial++;
  currentId=id;
  const [name,role,portrait,note]=figures[id];
  el('.at-name').textContent=name;el('.at-role').textContent=role;el('.at-note').textContent=note;
  poster.src=`atlas-assets/portraits/${portrait}.webp`;poster.alt=name;canvas.setAttribute('aria-label',`Modelo 3D de ${name}`);
  cast.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.figure===id));
  poster.hidden=false;canvas.hidden=true;controls.hidden=true;launch.hidden=false;launch.disabled=false;launch.textContent='Explorar en 3D';status.textContent='';
  if(wants3D) explore();
}
async function explore(){
  const ticket=++serial;
  wants3D=true;launch.disabled=true;launch.textContent='Cargando modelo…';
  status.textContent='';
  try {
    if(!pendingEngine) pendingEngine=import('./atlas-assets/engine.js').then(m=>m.createViewer(canvas)).catch(e=>{pendingEngine=null;throw e});
    viewer=await pendingEngine;
    if(ticket!==serial)return;
    const scene=await viewer.load(currentId);
    if(ticket!==serial){viewer.release(scene);return}
    canvas.hidden=false;poster.hidden=true;controls.hidden=false;launch.hidden=true;
    viewer.display(scene,selectedRegion==='mapa');
    status.textContent='Arrastra para girar. Usa la rueda o los botones para acercarte.';
  }catch{
    if(ticket!==serial)return;
    wants3D=false;canvas.hidden=true;poster.hidden=false;controls.hidden=true;launch.hidden=false;launch.disabled=false;launch.textContent='Reintentar en 3D';
    status.textContent='El visor 3D no pudo abrirse en este navegador. Puedes explorar las ilustraciones de todos los personajes.';
  }
}
launch.onclick=explore;
controls.onclick=e=>{const b=e.target.closest('button');if(b&&viewer)viewer.move(b.dataset.action)};
function readHash(scroll){
  const key=location.hash.slice(1);
  if(Object.hasOwn(regions,key)){showRegion(key);if(scroll)root.scrollIntoView({block:'start'})}
  else if(!selectedRegion)showRegion('agua');
}
readHash(true);
window.addEventListener('hashchange',()=>readHash(true));
