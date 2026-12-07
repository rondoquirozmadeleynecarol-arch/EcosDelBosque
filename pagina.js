const svgPaths = [
  ['Agua','M24 5C22 14 12 22 12 29a12 12 0 0 0 24 0C36 22 27 13 24 5z M18 29q1 6 7 6','#87d4df'],
  ['Tierra','M4 36l14-22 7 11 6-16 14 27z M13 23l5 3 4-5 M26 21l5 3 4-4','#afc884'],
  ['Fuego','M24 5q4 12-2 18 8-2 10-11 10 15 4 23-5 8-15 6Q8 39 10 27q1-6 7-12-1 9 4 10 5-9 3-20z M24 30q-7 7 0 10 8-3 0-10z','#eda47a'],
  ['Viento','M5 20h22c11 0 10-14 2-13q-5 1-4 6 M8 26h28c8 0 8-10 3-10 M13 32h14c10 0 8 13 1 10q-4-1-3-5','#a5bedd']
];
const portals=document.querySelector('#puertas');
for (const [name,path,color] of svgPaths){
  const link=document.createElement('a');
  link.href='#'+name.toLowerCase();
  link.style.setProperty('--elemento',color);
  link.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48"><path d="'+path+'"/></svg><span>'+name+'</span>';
  portals.append(link);
}
const audio=document.querySelector('#audio'), sound=document.querySelector('#sonido');
function updateSound(){
  const playing=!audio.paused;
  sound.setAttribute('aria-pressed',playing);
  sound.setAttribute('aria-label',playing?'Silenciar ambiente':'Activar sonido ambiental');
  sound.querySelector('.sonidoval').textContent=playing?'Sonido activado':'Sonido desactivado';
}
sound.onclick=async()=>{if(audio.paused){audio.volume=.3;try{await audio.play()}catch{sound.querySelector('.sonidoval').textContent='Audio no disponible'}}else audio.pause()};
audio.onplay=audio.onpause=updateSound;
const bg=document.querySelector('.fondo'),motion=document.querySelector('#mov');
function setMotion(active){motion.textContent=active?'Ⅱ':'▷';motion.setAttribute('aria-label',active?'Pausar fondo animado':'Animar fondo')}
async function startMotion(){if(!bg.hasAttribute('src'))bg.src='media/menu.mp4';try{await bg.play()}catch{setMotion(false)}}
bg.onplay=()=>setMotion(true);bg.onpause=()=>setMotion(false);
motion.onclick=()=>bg.paused?startMotion():bg.pause();
if(matchMedia('(prefers-reduced-motion: reduce)').matches)setMotion(false);else startMotion();
document.querySelector('#trailer video').onplay=()=>audio.pause();
document.querySelector('#iniciar').onclick=()=>{
  audio.pause();
  const frame=document.createElement('iframe');
  frame.src='juego/index.html';frame.title='Ecos del Bosque en Unity';frame.allow='autoplay; fullscreen';frame.allowFullscreen=true;
  document.querySelector('#marco').replaceChildren(frame);frame.focus();
};
