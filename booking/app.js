'use strict';
const $=id=>document.getElementById(id),B=Booking,editor=document.documentElement.dataset.mode==='editor';
const initial='<!doctype html>\n'+document.documentElement.outerHTML;
let cfg=B.normalize(JSON.parse($('settings').textContent)),body='';
function el(t,v){const n=document.createElement(t);if(v!==undefined)n.textContent=v;return n;}
function option(v,t){const o=el('option',t);o.value=v;return o}
function chooseTimes(){const d=B.dates(cfg).find(d=>d.date===$('date').value);$('time').replaceChildren();for(const t of d?.times||[])$('time').append(option(t,t));$('draft').hidden=true;}
function serviceInfo(){const s=cfg.services[Number($('service').value)];$('service-detail').textContent=s?s.format+' · '+s.minutes+tr(' мин · ')+B.money(cfg,s):'';$('draft').hidden=true;}
function render(){ $('book-title').textContent=cfg.name;$('booking-note').textContent=cfg.notice;$('timezone').textContent=tr('Время специалиста: ')+cfg.timezone+tr('. Выберите дату в течение ближайших 30 дней.');$('service').replaceChildren();cfg.services.forEach((s,i)=>$('service').append(option(i,s.name)));$('date').replaceChildren();for(const d of B.dates(cfg))$('date').append(option(d.date,localDate(d.date)+' · '+tr(B.days[d.day])));chooseTimes();serviceInfo();$('client-msg').textContent='';}
function fromEditor(requireContact){const services=$('services').value.split(/\r?\n/).filter(x=>x.trim()).map(line=>{const s=line.split('|').map(v=>v.trim());if(s.length!==4||!/^\d+$/.test(s[2])||!/^\d+$/.test(s[3]))throw Error(tr('Каждая услуга: название | формат | минут | цена.'));return {name:s[0],format:s[1],minutes:Number(s[2]),price:Number(s[3])};});const schedule={};for(let k=0;k<7;k++)schedule[k]=$('day-'+k).value.split(',').map(t=>t.trim()).filter(Boolean);return B.normalize({name:$('pro-name').value,timezone:$('zone').value,email:$('email').value,telegram:$('tg').value,currency:$('currency').value,services,schedule,notice:$('notice').value},requireContact)}
function download(contents){const blob=new Blob([contents],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='booking.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
if(editor){$('editor').hidden=false;for(const [k,id] of [['name','pro-name'],['timezone','zone'],['email','email'],['telegram','tg'],['currency','currency'],['notice','notice']])$(id).value=cfg[k];$('services').value=cfg.services.map(s=>[s.name,s.format,s.minutes,s.price].join(' | ')).join('\n');for(const k of [1,2,3,4,5,6,0]){const l=el('label',B.days[k]),input=el('input');input.id='day-'+k;input.value=(cfg.schedule[k]||[]).join(', ');l.append(input);$('week').append(l);}$('settings-form').onsubmit=e=>{e.preventDefault();try{cfg=fromEditor(false);render();$('editor-msg').textContent=tr('Предпросмотр обновлен.');}catch(err){$('editor-msg').textContent=err.message;}};$('export').onclick=()=>{try{cfg=fromEditor(true);render();const close='</'+'script>';const marker='<script id="settings" type="application/json">';const start=initial.indexOf(marker);const end=initial.indexOf(close,start);if(start<0||end<0)throw Error(tr('Не удалось подготовить файл.'));let html=initial.slice(0,start+marker.length)+B.encodeConfig(cfg)+initial.slice(end);html=html.replace(/lang="(ru|en)"/,'lang="'+(english?'en':'ru')+'"').replace('data-mode="editor"','data-mode="client"');download(html);$('editor-msg').textContent=tr('Файл подготовлен. Откройте его и проверьте перед публикацией.');}catch(err){$('editor-msg').textContent=err.message;}};}
$('date').onchange=chooseTimes;$('time').onchange=()=>$('draft').hidden=true;$('service').onchange=serviceInfo;$('booking-form').onsubmit=e=>{e.preventDefault();try{body=B.request(cfg,Number($('service').value),$('date').value,$('time').value);$('preview').textContent=body;const links=B.links(cfg,body);for(const [id,url] of [['mail-link',links.mail],['tg-link',links.telegram]]){const a=$(id);a.hidden=!url;if(url)a.href=url;else a.removeAttribute('href');}$('draft').hidden=false;$('draft-msg').textContent=links.mail||links.telegram?'':tr('Демонстрационный режим: контакт специалиста пока не задан.');$('client-msg').textContent='';
 // Review the new draft before the next Tab reaches a delivery action.
 $('draft-title').focus();
 $('draft').scrollIntoView({block:'nearest'});
}catch(err){$('client-msg').textContent=err.message;}};$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(body);$('draft-msg').textContent=tr('Текст скопирован.');}catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents($('preview'));sel.removeAllRanges();sel.addRange(range);$('draft-msg').textContent=tr('Текст выделен. Скопируйте его обычным способом.');}};
function switchBooking(){
 // On first load the selects are empty. Later, keep IDs and ISO values
 // while replacing translated option labels and clearing the old draft.
 const previous=$('service').options.length
  ? {service:$('service').value,date:$('date').value,time:$('time').value}
  : null;
 paintLanguage();
 const raw=JSON.parse($('settings').textContent);
 const demo=editor&&raw.name===B.demo.name;
 if(demo){
  const translate=v=>tr(v);
  const original=B.demo;
  const localized={...original,name:translate(original.name),notice:translate(original.notice),services:original.services.map(x=>({...x,name:translate(x.name),format:translate(x.format)}))};
  const variants=[original,localized,{...original,name:translations[original.name],notice:translations[original.notice],services:original.services.map(x=>({...x,name:translations[x.name],format:translations[x.format]}))}];
  for(const [key,id] of [['name','pro-name'],['notice','notice'],['services','services']]){
   const format=v=>key==='services'?v.map(x=>[x.name,x.format,x.minutes,x.price].join(' | ')).join('\n'):v;
   if(variants.some(v=>format(v[key])===$(id).value))$(id).value=format(localized[key]);
   if(variants.some(v=>format(v[key])===format(cfg[key])))cfg[key]=localized[key];
  }
 }
 if(editor)for(let k=0;k<7;k++)$('day-'+k).parentElement.firstChild.data=tr(B.days[k]);
 $('editor-msg').textContent='';$('draft-msg').textContent='';
 render();
 if(previous){
  $('service').value=previous.service;
  serviceInfo();
  // Assigning a date that has expired deliberately leaves no selection.
  $('date').value=previous.date;
  chooseTimes();
  $('time').value=previous.time;
 }
}
language.onchange=()=>{english=language.value==='en';switchBooking()};
switchBooking();
