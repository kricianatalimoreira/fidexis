const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('.visually-hidden').textContent='Abrir menu';nav.classList.remove('open')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menuButton.setAttribute('aria-expanded','true');menuButton.querySelector('.visually-hidden').textContent='Fechar menu';nav.classList.add('open')}})
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menuButton.focus()}});
const copy=document.querySelector('[data-copy]');const status=document.querySelector('.copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='E-mail copiado.'}catch{status.textContent='Não foi possível copiar. Selecione o endereço acima.'}})
