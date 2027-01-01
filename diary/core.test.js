const test=require('node:test'),assert=require('node:assert/strict'),D=require('./core.js');
const fake={version:1,clients:[{id:'one',code:'DEMO-01',status:'active',request:'Вымышленный тест',sessions:[{id:'meeting',date:'2026-12-30',status:'completed',format:'online',type:'coaching',payment:'paid',minutes:'50'},{id:'planned',date:'2027-01-05',status:'planned',format:'online',type:'coaching',payment:'pending',minutes:'50'}],supervisions:[{id:'sup',date:'2026-12-31',format:'own-group',minutes:'40',sessionId:'meeting'}]}]};
test('count only completed meetings and own case supervision',()=>{let x=D.validate(fake);assert.deepEqual(D.stats(x.clients[0]),{sessions:1,paid:1,minutes:50,supervisionMinutes:40,first:'2026-12-30',last:'2026-12-30'});assert.equal(D.aggregate(x).practiceSessions,1);assert.equal(D.aggregate(x).supervisionOwnMinutes,40);assert.ok(!JSON.stringify(D.aggregate(x)).includes('DEMO'));});
test('reject duplicate codes and dangling supervision references',()=>{assert.throws(()=>D.validate({...fake,clients:[...fake.clients,{...fake.clients[0],id:'two'}]}));assert.throws(()=>D.validate({...fake,clients:[{...fake.clients[0],sessions:[]}]}));});
test('vault encrypt, decrypt, fresh IV, reject wrong pass and modified ciphertext',async()=>{const phrase='fictional test passphrase never used in practice',ref=await D.createKey(phrase);const a=await D.encrypt(fake,ref),b=await D.encrypt(fake,ref);assert.notEqual(a.iv,b.iv);assert.ok(!JSON.stringify(a).includes('DEMO-01'));const x=await D.decrypt(a,phrase);assert.deepEqual(x.data,D.validate(fake));await assert.rejects(D.decrypt(a,'different incorrect phrase 123'),/Не удалось/);const tampered={...a,ciphertext:(a.ciphertext[0]==='A'?'B':'A')+a.ciphertext.slice(1)};await assert.rejects(D.decrypt(tampered,phrase),/Не удалось/);});

const sample=(id,opts={})=>({id,date:'2027-01-02',status:'completed',format:'online',type:'coaching',payment:'unknown',minutes:'50',...opts});
const withSessions=(sessions,packageSize='')=>D.validate({version:2,clients:[{id:'one',code:'DEMO-01',status:'active',source:'Fictional',packageSize,sessions,supervisions:[]}]});
test('exact money parsing, decimal comma and explicit zero',()=>{
 assert.equal(D.minor('0,10'),10);assert.equal(D.minor('0.20'),20);assert.equal(D.minor(''),null);assert.equal(D.minor('0'),0);
 for(const bad of ['-1','1.001','1e4','Infinity','10000000.01','']){if(bad!=='')assert.throws(()=>D.minor(bad));}
 const x=withSessions([sample('a',{billed:'12,30',received:'3.1'})]);assert.equal(x.clients[0].sessions[0].billed,'12.30');assert.equal(x.clients[0].sessions[0].received,'3.10');
});
test('session totals grouped by currency, no offsets between debts and overpayments, period inclusive',()=>{
 const d=withSessions([sample('a',{billed:'100.10',received:'30.20',due:'2027-01-03'}),sample('b',{billed:'10',received:'20',due:'2027-01-04'}),sample('c',{currency:'EUR',billed:'25.50',received:'25.50'}),sample('cancel',{status:'cancelled',date:'2027-01-03',billed:'50',received:'0',due:'2027-01-04'}),sample('legacy',{payment:'paid'}),sample('outside',{date:'2027-01-04',billed:'999',received:'999'})]);
 const f=D.finance(d,'2027-01-02','2027-01-03','2027-01-04');
 assert.deepEqual(f.currencies.RUB,{records:3,billed:16010,received:5020,debt:11990,overpaid:1000,overdue:6990,paid:1,partial:1,unpaid:1});
 assert.deepEqual(f.currencies.EUR,{records:1,billed:2550,received:2550,debt:0,overpaid:0,overdue:0,paid:1,partial:0,unpaid:0});
 assert.equal(f.legacyPaid,1);assert.equal(f.unpriced,1);assert.equal(f.completed,4);assert.equal(f.cancelled,1);
 assert.throws(()=>D.finance(d,'2027-01-04','2027-01-03','2027-01-04'));
});
test('financial data validation refuses ambiguous receipts, invalid currency and package overdraft',()=>{
 for(const bad of [{received:'10'},{currency:'JPY',billed:'10'},{billed:'0',due:'2027-01-03'},{billed:'10',due:'2027-02-31'},{status:'cancelled',redeem:'yes'},{redeem:'yes'}])assert.throws(()=>withSessions([sample('bad',bad)]));
 assert.throws(()=>withSessions([sample('a',{redeem:'yes'}),sample('b',{redeem:'yes'})],'1'));
 const d=withSessions([sample('a',{redeem:'yes'}),sample('b')],'3');
 assert.deepEqual(D.packageBalance(d.clients[0]),{bought:3,used:1,remaining:2});
 assert.equal(D.finance(d,'2028-01-01','2028-01-01','2028-01-01').packages[0].remaining,2);
});
test('old v1 vault opens with all original fields and no inferred money; v2 cannot be mistaken for v1',async()=>{
 const phrase='fictional test passphrase for migration';
 const ref=await D.createKey(phrase);const iv=crypto.getRandomValues(new Uint8Array(12));
 const enc=new TextEncoder(),b64=a=>Buffer.from(a).toString('base64');
 const raw=JSON.stringify(fake);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('openpractice-diary-v1'),tagLength:128},ref.key,enc.encode(raw));
 const v1={format:'openpractice-diary-v1',kdf:'PBKDF2-SHA256',iterations:600000,salt:b64(ref.salt),iv:b64(iv),ciphertext:b64(ct)};
 const opened=await D.decrypt(v1,phrase);assert.equal(opened.migrated,true);assert.equal(opened.data.version,2);
 assert.equal(opened.data.clients[0].request,'Вымышленный тест');assert.equal(opened.data.clients[0].sessions[0].billed,'');assert.equal(opened.data.clients[0].sessions[0].payment,'paid');
 const c=opened.data.clients[0];c.sessions[0].billed='130.10';c.sessions[0].received='30.10';c.sessions[0].currency='EUR';c.packageSize='3';c.sessions[0].redeem='yes';
 const next=await D.encrypt(opened.data,opened.ref);assert.equal(next.format,'openpractice-diary-v2');assert.ok(!JSON.stringify(next).includes('130.10'));
 const x=await D.decrypt(next,phrase);assert.equal(x.migrated,false);assert.equal(x.data.clients[0].sessions[0].billed,'130.10');assert.equal(D.packageBalance(x.data.clients[0]).remaining,2);
 await assert.rejects(D.decrypt({...next,format:'openpractice-diary-v1'},phrase),/Не удалось/);
 const agg=D.aggregate(x.data);assert.equal(agg.paidSessions,0);assert.ok(!JSON.stringify(agg).includes('EUR'));assert.ok(!JSON.stringify(agg).includes('DEMO'));
});
