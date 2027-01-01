(function(root,factory){const v=factory();if(typeof module==='object'&&module.exports)module.exports=v;else root.Diary=v;})(globalThis,function(){
'use strict';
const T=typeof tr==='function'?tr:s=>s;
const ENC=new TextEncoder(),DEC=new TextDecoder('utf-8',{fatal:true}),VERSION=2,ITERS=600000;
const empty=()=>({version:VERSION,clients:[]});
const clientFields=['code','alias','age','gender','role','workplace','source','project','request','contract','consent','corporateCustomer','corporateRequest','sponsorMeeting','connection','companyRecommendations','status','outcome','packageSize'];
const sessionFields=['date','status','format','type','payment','minutes','attendanceNote','material','hypothesis','interventions','response','countertransference','dynamics','next','safety','currency','billed','received','due','redeem'];
const supervisionFields=['date','format','supervisor','minutes','question','reflection','decision','sessionId'];
const str=(v,max=12000)=>{if(v===undefined||v===null)return '';if(typeof v!=='string'||v.length>max)throw Error(T('Некорректное текстовое поле'));return v;};
const keys=(r,fields)=>Object.fromEntries(fields.map(k=>[k,str(r[k])]));
const id=v=>{if(typeof v!=='string'||!/^[-a-zA-Z0-9_]{1,100}$/.test(v))throw Error(T('Некорректный идентификатор'));return v;};
const date=v=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(v))throw Error(T('Некорректная дата'));const d=new Date(v+'T00:00:00Z');if(isNaN(d)||d.toISOString().slice(0,10)!==v)throw Error(T('Некорректная дата'));return v;};
const mins=v=>{const n=Number(v);if(!Number.isInteger(n)||n<0||n>1440)throw Error(T('Некорректное число минут'));return String(n);};
const allowed=(v,a)=>{if(!a.includes(v))throw Error(T('Некорректное значение'));return v;};
const currencies=['RUB','EUR','USD','GBP','CHF','CAD','AUD','KZT','BYN'];
// Keep monetary arithmetic in exact integer minor units, not floating point.
function minor(raw){
 if(raw==='')return null;
 const v=str(raw,32).trim().replace(',','.');
 if(!/^\d{1,8}(?:\.\d{1,2})?$/.test(v))throw Error(T('Введите неотрицательную сумму с двумя знаками после запятой.'));
 const [a,b='']=v.split('.'),n=Number(a)*100+Number(b.padEnd(2,'0'));
 if(n>1000000000)throw Error(T('Сумма превышает допустимый предел.'));
 return n;
}
const decimal=n=>n===null?'':String(Math.floor(n/100))+'.'+String(n%100).padStart(2,'0');
function financialFields(x){
 x.currency=x.currency||'RUB';allowed(x.currency,currencies);
 const b=minor(x.billed),r=minor(x.received);
 if(b===null&&r!==null)throw Error(T('Укажите начисление перед вводом оплаты.'));
 if(x.due){date(x.due);if(b===null||b===0)throw Error(T('Срок оплаты требует положительного начисления.'));}
 x.billed=decimal(b);x.received=decimal(r);x.redeem=x.redeem||'no';allowed(x.redeem,['no','yes']);
 if(x.redeem==='yes'&&x.status!=='completed')throw Error(T('Списывать из пакета можно только состоявшуюся встречу.'));
 return x;
}
function packageSize(raw){
 if(raw==='')return '';
 if(!/^\d{1,4}$/.test(raw)||Number(raw)>1000)throw Error(T('Размер пакета должен быть от 0 до 1000.'));
 return String(Number(raw));
}
const packageUsage=c=>c.sessions.filter(s=>s.redeem==='yes'&&s.status==='completed').length;
function packageBalance(c){const bought=c.packageSize===''?0:Number(c.packageSize),used=packageUsage(c);return {bought,used,remaining:bought-used};}
function isPaid(s){return s.billed===''?s.payment==='paid':minor(s.billed)>0&&(minor(s.received)??0)>=minor(s.billed);}
function finance(d,from,to,asOf){
 date(from);date(to);date(asOf);
 if(from>to)throw Error(T('Начало периода не может быть позже окончания.'));
 const result={completed:0,cancelled:0,missed:0,unpriced:0,legacyPaid:0,currencies:{},packages:[]};
 for(const c of d.clients){
  if(c.packageSize!=='')result.packages.push({code:c.code,...packageBalance(c)});
  for(const s of c.sessions){
   if(s.date<from||s.date>to)continue;
   if(s.status==='completed')result.completed++;
   if(s.status==='cancelled')result.cancelled++;
   if(s.status==='missed')result.missed++;
   if(s.billed===''){result.unpriced++;if(s.payment==='paid')result.legacyPaid++;continue;}
   const b=minor(s.billed),r=minor(s.received)??0,debt=Math.max(0,b-r),extra=Math.max(0,r-b);
   const v=result.currencies[s.currency]??={records:0,billed:0,received:0,debt:0,overpaid:0,overdue:0,paid:0,partial:0,unpaid:0};
   v.records++;v.billed+=b;v.received+=r;v.debt+=debt;v.overpaid+=extra;
   if(debt&&s.due&&s.due<asOf)v.overdue+=debt;
   if(b>0&&r>=b)v.paid++;else if(b>0&&r>0)v.partial++;else if(b>0)v.unpaid++;
   if(!Object.values(v).every(Number.isSafeInteger))throw Error(T('Сумма превышает допустимый предел.'));
  }
 }
 return result;
}

function sess(r){const x=keys(r,sessionFields);x.id=id(r.id);date(x.date);mins(x.minutes);allowed(x.status,['completed','planned','cancelled','missed','rescheduled']);allowed(x.format,['online','offline']);allowed(x.type,['coaching','consulting','therapy','other']);allowed(x.payment,['paid','unpaid','pending','unknown']);if(x.status==='completed'&&Number(x.minutes)<=0)throw Error(T('Для состоявшейся встречи укажите длительность.'));return financialFields(x);}
function sup(r){const x=keys(r,supervisionFields);x.id=id(r.id);date(x.date);mins(x.minutes);if(Number(x.minutes)<=0)throw Error(T('Укажите длительность супервизии.'));allowed(x.format,['individual','own-group','observation','intervision']);if(x.sessionId)id(x.sessionId);return x;}
function unique(arr){const s=new Set();for(const x of arr){if(s.has(x.id))throw Error(T('Повтор идентификатора'));s.add(x.id);}return arr;}
function client(r){const x=keys(r,clientFields);x.id=id(r.id);x.packageSize=packageSize(x.packageSize);if(!x.code.trim()||x.code.length>60)throw Error(T('Нужен уникальный код клиента.'));if(x.age&&(!/^\d{1,3}$/.test(x.age)||Number(x.age)>120))throw Error(T('Некорректный возраст.'));allowed(x.status,['active','paused','completed','referred']);if(!Array.isArray(r.sessions)||!Array.isArray(r.supervisions)||r.sessions.length>10000||r.supervisions.length>10000)throw Error(T('Некорректный журнал'));x.sessions=unique(r.sessions.map(sess));x.supervisions=unique(r.supervisions.map(sup));if(packageBalance(x).remaining<0)throw Error(T('Списаний больше, чем купленных встреч в пакете.'));for(const s of x.supervisions){if(s.sessionId&&!x.sessions.some(v=>v.id===s.sessionId))throw Error(T('Супервизия ссылается на отсутствующую встречу'));}return x;}
function validate(d){if(!d||![1,VERSION].includes(d.version)||!Array.isArray(d.clients)||d.clients.length>10000)throw Error(T('Некорректный формат дневника'));const source=d.version===1?d.clients.map(c=>({...c,packageSize:'',sessions:Array.isArray(c.sessions)?c.sessions.map(s=>({...s,currency:'RUB',billed:'',received:'',due:'',redeem:'no'})):c.sessions})):d.clients;const clients=unique(source.map(client)),codes=new Set();for(const c of clients){const k=c.code.trim().toLowerCase();if(codes.has(k))throw Error(T('Код клиента уже используется.'));codes.add(k);}return {version:VERSION,clients};}
function stats(c){const sessions=c.sessions.filter(s=>s.status==='completed').sort((a,b)=>a.date.localeCompare(b.date));const paid=sessions.filter(isPaid),own=c.supervisions.filter(s=>['individual','own-group'].includes(s.format));return {sessions:sessions.length,paid:paid.length,minutes:sessions.reduce((a,s)=>a+Number(s.minutes),0),supervisionMinutes:own.reduce((a,s)=>a+Number(s.minutes),0),first:sessions[0]?.date||'',last:sessions.at(-1)?.date||''};}
function aggregate(d){let s={practiceSessions:0,practiceMinutes:0,paidSessions:0,supervisionOwnMinutes:0,observationMinutes:0,intervisionMinutes:0};for(const c of d.clients){const t=stats(c);s.practiceSessions+=t.sessions;s.practiceMinutes+=t.minutes;s.paidSessions+=t.paid;s.supervisionOwnMinutes+=t.supervisionMinutes;s.observationMinutes+=c.supervisions.filter(x=>x.format==='observation').reduce((n,x)=>n+Number(x.minutes),0);s.intervisionMinutes+=c.supervisions.filter(x=>x.format==='intervision').reduce((n,x)=>n+Number(x.minutes),0);}return s;}
function b64(a){let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s);}
function unb64(s){if(typeof s!=='string'||s.length>35000000||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error(T('Неверная кодировка'));return Uint8Array.from(atob(s),x=>x.charCodeAt(0));}
function available(){return !!globalThis.crypto?.subtle;}
async function keyFor(pass,salt){if(typeof pass!=='string'||pass.length<16||pass.length>1024)throw Error(T('Парольная фраза от 16 символов. Лучше длинная уникальная фраза.'));const base=await crypto.subtle.importKey('raw',ENC.encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ITERS,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);}
function envelope(salt,iv,cipher){return {format:'openpractice-diary-v2',kdf:'PBKDF2-SHA256',iterations:ITERS,salt:b64(salt),iv:b64(iv),ciphertext:b64(cipher)};}
async function createKey(pass){const salt=crypto.getRandomValues(new Uint8Array(16));return {salt,key:await keyFor(pass,salt)};}
const aad=ENC.encode('openpractice-diary-v2');
async function encrypt(d,ref){const plain=ENC.encode(JSON.stringify(validate(d)));if(plain.length>20000000)throw Error(T('Дневник слишком большой для этой версии.'));const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad,tagLength:128},ref.key,plain));return envelope(ref.salt,iv,ct);}
async function decrypt(e,pass){if(!['openpractice-diary-v1','openpractice-diary-v2'].includes(e?.format)||e.kdf!=='PBKDF2-SHA256'||e.iterations!==ITERS)throw Error(T('Не поддерживаемый формат файла'));const salt=unb64(e.salt),iv=unb64(e.iv),ct=unb64(e.ciphertext);if(salt.length!==16||iv.length!==12||ct.length<16||ct.length>20000016)throw Error(T('Некорректный формат файла'));const key=await keyFor(pass,salt);try{const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:ENC.encode(e.format),tagLength:128},key,ct);const raw=JSON.parse(DEC.decode(plain));if(raw.version!==(e.format==='openpractice-diary-v1'?1:2))throw Error('version');return {data:validate(raw),ref:{key,salt},migrated:raw.version===1};}catch{throw Error(T('Не удалось открыть: неверная фраза или поврежденный файл.'));}}
return {empty,clientFields,sessionFields,supervisionFields,client,sess,sup,validate,stats,aggregate,finance,packageBalance,minor,currencies,available,createKey,encrypt,decrypt};
});
