/* Videos zu Severed Front. Ein Eintrag erscheint erst, wenn die YouTube-Kennung (id) eingetragen und der Tag erreicht ist.
   Vor dem Klick wird nichts von YouTube geladen. */
var SF_VIDEOS=[
 {id:'',ab:'2027-01-02',de:'Teaser',en:'Teaser',hoch:true,bild:'/img/sf/spiel-bruecke.jpg'},
 {id:'',ab:'2027-01-04',de:'Der Konvoi',en:'The convoy',hoch:true,bild:'/img/sf/spiel-furt.jpg'},
 {id:'',ab:'2027-01-06',de:'Seegefecht',en:'Naval battle',hoch:true,bild:'/img/sf/spiel-seegefecht.jpg'},
 {id:'',ab:'2027-01-08',de:'Großangriff',en:'Full assault',hoch:true,bild:'/img/sf/spiel-einschlag.jpg'}
];
(function(){
 var ziel=document.getElementById('sfvideos'); if(!ziel)return;
 var heute=new Date().toISOString().slice(0,10), n=0;
 SF_VIDEOS.forEach(function(v){
  if(!/^[\w-]{11}$/.test(v.id)||v.ab>heute)return; n++;
  var b=document.createElement('button'); b.className='yt'+(v.hoch?' hoch':''); b.type='button';
  b.style.backgroundImage='url('+v.bild+')';
  b.innerHTML='<b>▶</b><span class="de"></span><span class="en"></span><small class="de">Klick lädt das Video von YouTube</small><small class="en">Click loads the video from YouTube</small>';
  b.querySelector('span.de').textContent=v.de; b.querySelector('span.en').textContent=v.en;
  b.onclick=function(){var f=document.createElement('iframe');f.className=b.className;f.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0';f.title=v.de;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f)};
  ziel.appendChild(b);
 });
 if(n)document.getElementById('sfvideoteil').hidden=false;
})();
