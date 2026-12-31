'use strict';
const translations=__ENGLISH__;
const language=document.getElementById('language');
let english=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang)==='en';
function tr(key){return english && Object.hasOwn(translations,key)?translations[key]:key}
function localDate(value){
 if(!value)return '—';
 return new Intl.DateTimeFormat(english?'en-GB':'ru-RU',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'))
}
// Collect template strings once, before user content is inserted.
const staticNodes=[];
const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){
 const n=walker.currentNode;
 if(Object.hasOwn(translations,n.data))staticNodes.push([n,n.data]);
}
function paintLanguage(){
 document.documentElement.lang=english?'en':'ru';
 language.value=document.documentElement.lang;
 for(const [node,original] of staticNodes)node.data=tr(original);
}
