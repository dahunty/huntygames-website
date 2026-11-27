(function(){var k='hgLang',l;try{l=localStorage.getItem(k)}catch(e){}
if(!l)l=(navigator.language||'de').toLowerCase().indexOf('de')===0?'de':'en';
document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;
window.hgToggle=function(){l=l==='de'?'en':'de';document.documentElement.setAttribute('data-lang',l);document.documentElement.lang=l;try{localStorage.setItem(k,l)}catch(e){}};})();
