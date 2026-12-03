const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
const media=matchMedia('(min-width: 801px)');media.addEventListener('change',()=>{if(media.matches)closeMenu()});
const form=document.querySelector('#contact-form');
const filters=[...document.querySelectorAll('[data-filter]')];
function showProjects(id){let count=0;document.querySelectorAll('[data-project]').forEach(project=>{const show=id==='all'||project.dataset.project===id;project.hidden=!show;if(show)count++});filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===id)));const status=document.querySelector('#filter-status');if(status)status.textContent=count===1?'1 proyecto':count+' proyectos'}
filters.forEach(b=>b.addEventListener('click',()=>showProjects(b.dataset.filter)));
function followHash(){const id=location.hash.slice(1);if(filters.some(b=>b.dataset.filter===id)){showProjects('all');const el=document.getElementById(id);if(el)el.scrollIntoView()}}
addEventListener('hashchange',followHash);if(location.hash&&filters.length)followHash();
