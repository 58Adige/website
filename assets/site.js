const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
// The 3D farm is loaded only when the reader gets close to it.
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();import('./farm.js?v=1').catch(()=>$('#scene').classList.add('failed'))}},{rootMargin:'900px'}).observe($('#scene'));
// Trade: with the rule, changing an offer clears both acceptances.
{const tab=$$('.trade .tabs button'),A=$('#accept'),R=$('#refuse'),rod=$('#rod'),name=$('#rodName'),a=$('#okA'),b=$('#okB'),out=$('#deal');let rule,step,t;
 const wood=()=>{rod.src='assets/rod-wood.png';name.textContent='Wooden rod';rod.classList.remove('swap');void rod.offsetWidth;rod.classList.add('swap')};
 const reset=r=>{clearTimeout(t);rule=r;step=0;rod.src='assets/rod-gold.png';rod.classList.remove('swap');name.textContent='Golden rod';a.textContent=b.textContent='';A.textContent='Accept the trade';A.disabled=R.disabled=false;R.hidden=true;tab.forEach((x,i)=>x.setAttribute('aria-pressed',(i==1)==r));out.textContent='Three koi for a golden rod. Sounds fair.'};
 const done=m=>{step=2;R.hidden=true;A.disabled=false;A.textContent='Start again';out.textContent=m};
 A.onclick=()=>{if(step==2)return reset(rule);a.textContent='Accepted';
  if(step==1){b.textContent='Accepted';return done('You saw the wooden rod and agreed to it. Your choice.')}
  A.disabled=true;out.textContent='You accepted. Waiting for the other player.';
  t=setTimeout(()=>{wood();if(rule){a.textContent=b.textContent='';step=1;A.disabled=false;A.textContent='Accept anyway';R.hidden=false;out.textContent='The offer changed, so your acceptance was cleared. Look again: that is a wooden rod.'}
   else{b.textContent='Accepted';done('They swapped the rod and accepted. You paid 3 koi for a wooden rod.')}},1300)};
 R.onclick=()=>done('You refused and kept your 3 koi.');
 tab.forEach((x,i)=>x.onclick=()=>reset(i==1));reset(false)}
// Credits: two saved copies against one ledger.
{const tab=$$('.bank .tabs button'),buy=$('#buy'),save=$('#save'),out=$('.bank .say');let fixed,db,game,items;
 const show=m=>{$('#b-items').textContent=items;$('#b-db').textContent=db;$('#b-game').textContent=game;$('#b-how').textContent=fixed?'asks the ledger':'what it remembers';buy.disabled=db<10;save.disabled=!items;out.textContent=m};
 const reset=f=>{fixed=f;db=game=50;items=0;tab.forEach((b,i)=>b.setAttribute('aria-pressed',(i==1)==f));show('The player has 50 credits. Buy something on the website.')};
 buy.onclick=()=>{db-=10;items++;if(fixed)game=db;show(fixed?`The ledger subtracted 10. The game sees ${game} too.`:`The website saved ${db}, but the game still remembers ${game}.`)};
 save.onclick=()=>{if(fixed)return show('The game has no copy of its own to save, so the balance stays right.');const back=game-db;db=game;show(back?`The game saved its old number. ${back} credits came back, and the player keeps the item.`:'Nothing changed. Buy something first.')};
 tab.forEach((b,i)=>b.onclick=()=>reset(i==1));reset(false)}
$('.ticks').innerHTML='<i></i>'.repeat(414);
// Timeline
{const m=s=>{if(s=='now'){const d=new Date();return d.getFullYear()*12+d.getMonth()+d.getDate()/31}const[y,k]=s.split('-');return y*12+ +k-1},from=2023*12+6,to=Math.max(2027*12+6,m('now')+2),pc=x=>(x-from)/(to-from)*100,T=$('.time'),y=document.createElement('div');
 for(let k=2023;k*12<to;k++){const s=document.createElement('span');s.textContent=k;s.style.left=Math.max(0,pc(k*12))+'%';y.append(s)}
 $('.years').append(y);T.style.setProperty('--y','100%');
 $$('.track').forEach(t=>{const i=$('i',t),f=m(i.dataset.f),e=m(i.dataset.t);i.style.left=pc(f)+'%';i.style.width=pc(e)-pc(f)+'%';t.style.background=[2024,2025,2026,2027].map(k=>`linear-gradient(#b9c0be,#b9c0be) ${pc(k*12)}% 0/1px 100% no-repeat`).join()});
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){T.classList.add('seen');o.disconnect()}},{threshold:.15}).observe(T)}
