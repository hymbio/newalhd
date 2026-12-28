'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
function add(root, tag, value, cls){
  const el = document.createElement(tag);
  if(value != null) el.textContent = value;
  if(cls) el.className = cls;
  root.append(el);
  return el;
}
all('[data-t]').forEach(el=>{
  const [a,b]=el.dataset.t.split('.');
  el.textContent=CONFIG[a][b];
});
const menu=$('#menu'), nav=$('#nav');
function toggle(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
function accordion(root,group,title){
  const details=add(root,'details');
  const summary=add(details,'summary');
  add(summary,'span',title);
  details.addEventListener('toggle',()=>{
    if(details.open) for(const sibling of root.children) if(sibling!==details) sibling.open=false;
  });
  details.setAttribute('name',group);
  return details;
}
const select=$('#servico'), manual=$('#manual'), statusText=$('#status');
function clearMessage(){manual.hidden=true;manual.value='';statusText.textContent=''}
function proposal(index){
  select.selectedIndex=index;
  clearMessage();
  location.hash='contato';
}
CONFIG.servicos.forEach(([name,summary,tags,info],i)=>{
  add(select,'option',name);
  const item=accordion($('#lista-servicos'),'servico',name);
  add(item.firstChild,'small',summary);
  const body=add(item,'div',null,'body');
  add(body,'p',info);
  const list=add(body,'ul');
  tags.forEach(t=>add(list,'li',t));
  const cta=add(body,'button','Pedir orçamento ↗','link');
  cta.onclick=()=>proposal(i);
});
add(select,'option','Outro projeto');
CONFIG.sobre.passos.forEach(([name,description])=>{
  const li=add($('#passos'),'li');add(li,'strong',name);add(li,'p',description);
});
CONFIG.faq.forEach(([q,r])=>add(accordion($('#perguntas'),'faq',q),'p',r));
const project=$('#projeto'), video=$('#video'), player=$('video');
CONFIG.projetos.forEach(([name,category,image,kind,description,index])=>{
  const item=add($('#projetos'),'article');item.dataset.category=category;
  const button=add(item,'button');
  const cover=add(button,'div',null,'cover');
  const img=add(cover,'img');img.loading='lazy';img.alt='';img.src=image;
  add(cover,'span',name);
  add(button,'strong',kind);
  add(button,'span','Ver conceito ↗');
  button.onclick=()=>{
    $('#nome').textContent=name;
    $('#resumo').textContent=description;
    $('#projeto a').onclick=()=>{project.close();proposal(index)};
    project.showModal();
  };
});
['Todos',...new Set(CONFIG.projetos.map(p=>p[1]))].forEach((label,i)=>{
  const b=add($('#filtros'),'button',label);
  b.setAttribute('aria-pressed',String(i===0));
  b.onclick=()=>{
    all('#filtros button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    all('#projetos article').forEach(el=>el.hidden=i!==0 && el.dataset.category!==label);
  };
});
$('#play').onclick=()=>{ video.showModal();player.play().catch(()=>{}); };
video.onclose=()=>player.pause();
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d){
    const rect=d.getBoundingClientRect();
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close();
  }};
});
const c=CONFIG.contato;
const channels=[['Discord',c.discord],['Instagram',c.instagram],['WhatsApp',c.whatsapp&&'https://wa.me/'+c.whatsapp.replace(/\D/g,'')],['E-mail',c.email&&'mailto:'+c.email]];
for(const [label,url] of channels){
  if(!url||!/^https:\/\/|^mailto:/i.test(url))continue;
  const link=add($('#canais'),'a',label+' ↗','pill');
  link.href=url;link.target='_blank';link.rel='noopener noreferrer';
}
$('#brief').oninput=clearMessage;
$('#brief').onsubmit=async e=>{
  e.preventDefault();
  const idea=$('#ideia').value.trim();
  const text='Olá, New Solutions! Gostaria de um orçamento.\nServiço: '+select.value+(idea?'\n'+idea:'');
  try{
    await navigator.clipboard.writeText(text);
    manual.hidden=true;
    statusText.textContent='Mensagem copiada! Abra um dos canais de contato, cole e envie.';
  }catch{
    manual.hidden=false;manual.value=text;manual.focus();manual.select();
    statusText.textContent='Copie o texto abaixo e envie pelo canal de sua preferência.';
  }
};
$('#ano').textContent=new Date().getFullYear();
