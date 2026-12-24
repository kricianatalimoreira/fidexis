const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.querySelector('.visually-hidden').textContent='Abrir menu';nav.classList.remove('open')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';if(open){closeMenu()}else{menuButton.setAttribute('aria-expanded','true');menuButton.querySelector('.visually-hidden').textContent='Fechar menu';nav.classList.add('open')}})
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menuButton.focus()}});

const emailPanel=document.getElementById('email-panel');
const emailTriggers=Array.from(document.querySelectorAll('[data-email-open]'));
const emailClose=emailPanel.querySelector('[data-email-close]');
let previousEmailTrigger=null;
function closeEmailPanel(restoreFocus=false){
  if(emailPanel.hidden)return;
  emailPanel.hidden=true;
  emailTriggers.forEach(trigger=>trigger.setAttribute('aria-expanded','false'));
  if(restoreFocus){
    const trigger=previousEmailTrigger;
    if(trigger&&trigger.getClientRects().length)trigger.focus();
    else document.querySelector('.floating-email').focus();
  }
}
emailTriggers.forEach(trigger=>trigger.addEventListener('click',event=>{
  event.preventDefault();
  if(!emailPanel.hidden&&previousEmailTrigger===trigger){closeEmailPanel(true);return;}
  previousEmailTrigger=trigger;
  emailPanel.hidden=false;
  emailTriggers.forEach(item=>item.setAttribute('aria-expanded',String(item===trigger)));
  emailClose.focus();
}));
emailClose.addEventListener('click',()=>closeEmailPanel(true));
document.addEventListener('click',event=>{
  if(!emailPanel.hidden&&!emailPanel.contains(event.target)&&!event.target.closest('[data-email-open]'))closeEmailPanel();
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!emailPanel.hidden){event.preventDefault();closeEmailPanel(true);}
});
function legacyCopy(text){
  const textarea=document.createElement('textarea');
  textarea.value=text;textarea.setAttribute('readonly','');
  Object.assign(textarea.style,{position:'fixed',top:'0',left:'0',opacity:'0',pointerEvents:'none'});
  document.body.appendChild(textarea);textarea.focus();textarea.select();
  try{return document.execCommand('copy');}catch{return false;}finally{textarea.remove();}
}
document.querySelectorAll('[data-copy]').forEach(button=>{
  button.addEventListener('click',async()=>{
    const inPanel=emailPanel.contains(button);
    const status=inPanel?emailPanel.querySelector('.email-panel-status'):document.querySelector('.copy-status');
    let copied=false;
    try{
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(button.dataset.copy);copied=true;}
    }catch{}
    if(!copied)copied=legacyCopy(button.dataset.copy);
    if(copied){status.textContent='E-mail copiado.';button.focus();}
    else if(inPanel){
      const address=document.getElementById('email-address');address.focus();address.select();
      status.textContent='Endereço selecionado. Use Ctrl+C ou a opção Copiar.';
    }else status.textContent='Não foi possível copiar. Selecione o endereço acima.';
  });
});
