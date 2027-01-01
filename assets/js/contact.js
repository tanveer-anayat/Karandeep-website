'use strict';
const byId = id => document.getElementById(id);
const clock=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
function tick(){
  const now=new Date();
  const value=clock.format(now).toUpperCase();
  for(const id of ['local']){
    byId(id).textContent=value;
    byId(id).dateTime=now.toISOString();
  }
}
tick();
setInterval(tick,15000);

const email='me@karandeeparora.com';
const waLink='https://wa.me/918427168052';
async function copyText(text,button){
  const label=button.querySelector('span')||button;
  let copied=false;
  try{await navigator.clipboard.writeText(text);copied=true}
  catch{
    const helper=document.createElement('textarea');
    helper.value=text;
    helper.style.cssText='position:fixed;top:0;left:-200vw';
    document.body.appendChild(helper);
    try{helper.select();copied=document.execCommand('copy')}catch{}
    helper.remove();button.focus({preventScroll:true});
  }
  if(!copied){window.prompt('Select and copy this text',text);return}
  const original=button.id==='copyDraft'?'Copy message':'Copy email';
  label.textContent='Copied!';
  button.classList.add('active');
  clearTimeout(button.timer);
  button.timer=setTimeout(()=>{label.textContent=original;button.classList.remove('active')},2000);
}
for (const id of ['copyEmail'])byId(id).addEventListener('click',()=>copyText(email,byId(id)));
byId('copyDraft').addEventListener('click',()=>copyText(byId('draft').value,byId('copyDraft')));
const form=byId('enquiry');
const brief=byId('brief');
const person=byId('name');
const company=byId('company');
const start=byId('start');
const prompts=Array.from(form.querySelectorAll('.prompt'));
const timelines=Array.from(form.querySelectorAll('.times button'));
const back=byId('back');
const review=prompts.length-1;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let index=0, editing=false, busy=false;
const canMove=()=>!calm.matches && typeof form.animate==='function';
const chosen=()=>Array.from(form.querySelectorAll('input[name="service"]:checked'),el=>el.value);
function update(){
  byId('count').textContent=brief.value.length+' / '+brief.maxLength;
  byId('fallback').hidden=true;
  for(const field of [person,brief]){
    field.setCustomValidity(field.value && !field.value.trim()?'Please enter more than spaces.':'');
  }
}
function lines(){
  const services=chosen();
  return [
    'I’m '+person.value.trim()+(company.value.trim()?' from '+company.value.trim():'')+'.',
    services.length?'Interested in: '+services.join(' / '):'',
    start.value?'Preferred start: '+start.value:'',
    brief.value.trim()
  ];
}
function compose(){return ['Hi Karandeep,',...lines()].filter(Boolean).join('\n\n')}
function refreshPrompt(){
  const first=person.value.trim().split(/\s+/)[0];
  byId('hello').textContent=first && first.length<=24?'Nice to meet you, '+first+'.':'Nice to meet you.';
  const tips={
    'Website':'What should visitors be able to do on your site?',
    'Online store':'What do you sell, and what should checkout look like?',
    'Web or mobile app':'Who will use your app, and what should they be able to do?',
    'Fixes or support':'What’s going wrong? A link and a description of what you expected would help.',
    'Backend or API':'What systems do you need to connect, and what should they share?',
    'Calls, SMS or video':'How would you like calls, messages or video to work for your users?'
  };
  const picks=chosen();
  byId('inspire').textContent=picks.length===1?tips[picks[0]]:'What would you like to build or improve?';
  byId('backText').textContent=editing?'Cancel edit':'Back';
  back.hidden=index===0 && !editing;
  for (const button of timelines)button.setAttribute('aria-pressed',String(button.textContent.trim()===start.value));
  const action=prompts[index].querySelector('.next span');
  if(action)action.textContent=editing?'Save changes':index===3?'Review message':'Continue';
  if(index===review){
    const parts=lines();
    ['summaryName','summaryService','summaryTime','summaryBrief'].forEach((id,i)=>{
      const field=byId(id);
      field.textContent=parts[i]||'Add a service (optional)';
      field.parentElement.setAttribute('aria-label',(parts[i]||'Add a service')+'. Edit');
    });
  }
}
function showCompany(focus){
  byId('companyBox').hidden=false;
  byId('addCompany').hidden=true;
  byId('addCompany').setAttribute('aria-expanded','true');
  if(focus){
    company.focus();
    if(canMove())company.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:280});
  }
}
byId('addCompany').addEventListener('click',()=>showCompany(true));
if(/Mac|iPhone|iPad/.test(navigator.platform))byId('shortcut').textContent='⌘ + Enter';
form.addEventListener('input',update);
window.addEventListener('pageshow',()=>{
  if(company.value)showCompany(false);
  update();refreshPrompt();
});
function keepInView(){
  const r=form.getBoundingClientRect();
  const head=document.querySelector('.bar').getBoundingClientRect().bottom;
  const room=window.visualViewport?.height||window.innerHeight;
  if(r.top<head-4 || r.top>room*.36 || (r.bottom>room && r.top>head+30)){
    form.scrollIntoView({block:'start',behavior:calm.matches?'instant':'smooth'});
  }
}
// The previous answer remains in the DOM. Switching prompts never clears a field.
async function show(target,edit=false){
  if(busy || target===index || !prompts[target])return;
  busy=true;
  form.setAttribute('aria-busy','true');
  const direction=target>index?1:-1;
  const old=prompts[index];
  const initialHeight=form.getBoundingClientRect().height;
  const easing='cubic-bezier(.2,.8,.2,1)';
  try{
    if(canMove()){
      const exit=old.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY('+(-14*direction)+'px)'}],{duration:145,easing:'ease-in',fill:'both'});
      await exit.finished.catch(()=>{});
      exit.cancel();
    }
    old.hidden=true;
    index=target;
    editing=edit;
    byId('fallback').hidden=true;
    refreshPrompt();
    const next=prompts[index];
    next.hidden=false;
    const destinationHeight=form.getBoundingClientRect().height;
    const focusTarget=index===0?person:index===3?brief:next.querySelector('h2');
    focusTarget.focus({preventScroll:true});
    keepInView();
    if(canMove()){
      if(Math.abs(initialHeight-destinationHeight)>2){
        form.animate([{height:initialHeight+'px',overflow:'clip'},{height:destinationHeight+'px',overflow:'clip'}],{duration:340,easing});
      }
      const plane=form.querySelector('.plane');
      plane.animate([{transform:'translate(0,0)'},{transform:'translate(7px,-7px) rotate(-8deg)',offset:.38},{transform:'translate(0,0)'}],{duration:600,easing});
      form.querySelector('.trail').animate([{strokeDashoffset:'0'},{strokeDashoffset:String(-20*direction)}],{duration:650,easing});
      const animations=Array.from(next.children,(piece,i)=>piece.animate([
        {opacity:0,transform:'translateY('+(20*direction)+'px)'},
        {opacity:1,transform:'translateY(0)'}
      ],{duration:355,delay:i*55,fill:'backwards',easing}));
      await animations[0].finished.catch(()=>{});
    }
  }finally{
    busy=false;
    form.removeAttribute('aria-busy');
  }
}
function advance(){
  if(busy||index===review||index===2)return;
  update();
  if(index===0&&!person.reportValidity())return;
  if(index===3&&!brief.reportValidity())return;
  show(editing?review:index+1);
}
let snapshot;
for (const button of form.querySelectorAll('[data-edit]')){
  button.addEventListener('click',()=>{
    if(busy)return;
    snapshot={name:person.value,company:company.value,start:start.value,brief:brief.value,services:chosen()};
    show(Number(button.dataset.edit),true);
  });
}
function previous(){
  if(busy)return;
  if(editing){
    person.value=snapshot.name;company.value=snapshot.company;
    start.value=snapshot.start;brief.value=snapshot.brief;
    for(const box of form.querySelectorAll('input[name="service"]'))box.checked=snapshot.services.includes(box.value);
    update();show(review);
  }else if(index>0)show(index-1);
}
back.addEventListener('click',previous);
form.querySelectorAll('.next').forEach(button=>button.addEventListener('click',advance));
for(const button of timelines){
  button.addEventListener('click',()=>{
    if(busy)return;
    start.value=button.textContent.trim();
    timelines.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    show(editing?review:3);
  });
}
form.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  if(event.repeat && event.key==='Enter' && event.target!==brief){event.preventDefault();return}
  if(event.key==='Escape' && (index>0||editing)){event.preventDefault();previous();return}
  if(event.key!=='Enter'||event.target.closest('button,a')||index===review)return;
  if(event.target===brief&&!event.metaKey&&!event.ctrlKey)return;
  event.preventDefault();
  advance();
});
form.addEventListener('submit',event=>{
  event.preventDefault();
  if(busy)return;
  if(index!==review){advance();return}
  if(!['email','whatsapp'].includes(event.submitter?.value))return;
  update();
  if(!person.checkValidity()){show(0);return}
  if(!brief.checkValidity()){show(3);return}
  const mail=event.submitter?.value==='email';
  const draft=compose();
  const base=mail?'mailto:'+email+'?subject=Project%20enquiry':waLink;
  const url=base+(mail?'&body=':'?text=')+encodeURIComponent(draft.toWellFormed?.() ?? draft);
  const long=url.length>1900;
  byId('draft').value=draft;
  byId('draftLabel').textContent=long?'This message may be too long for a link. Copy it, then open the app and paste it.':'If your draft didn’t open, copy the message and paste it into your app.';
  byId('openApp').href=long?base:url;
  byId('openApp').textContent=mail?'Open email':'Open WhatsApp';
  byId('openApp').target=mail?'_self':'_blank';
  byId('fallback').hidden=false;
  if(long){byId('copyDraft').focus();return}
  if(mail)window.location.href=url;
  else window.open(url,'_blank','noopener,noreferrer');
});
