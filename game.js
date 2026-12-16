(()=>{'use strict';
const $=s=>document.querySelector(s),LS='mmm_save_v2',MAXL=30;
const DEPTS=[['Fresh Produce',1,'#40c057'],['Dairy',4,'#339af0'],['Bakery',8,'#f08c00'],['Snacks',13,'#e03131'],['Frozen',19,'#1c7ed6']];
const P=[['Apple',2,0,'<circle cx="20" cy="23" r="12" fill="#e03131"/><circle cx="16" cy="19" r="3.5" fill="#fff" opacity=".35"/><path d="M20 11q1-6 6-7q0 6-6 7z" fill="#2f9e44"/>'],
['Banana',2,0,'<path d="M8 12q4 22 26 18q-14 0-18-20z" fill="#fcc419" stroke="#e67700" stroke-width="2"/>'],
['Carrot',3,0,'<path d="M12 14h16l-8 24z" fill="#f76707"/><path d="M20 14l-4-9M20 14v-10M20 14l4-9" stroke="#2f9e44" stroke-width="3" stroke-linecap="round"/>'],
['Milk',3,1,'<path d="M11 14l9-8 9 8v24H11z" fill="#f1f3f5" stroke="#339af0" stroke-width="2"/><rect x="11" y="22" width="18" height="10" fill="#339af0"/>'],
['Cheese',4,1,'<path d="M4 28L22 8l14 6v18z" fill="#fcc419" stroke="#e67700" stroke-width="2"/><circle cx="20" cy="24" r="3" fill="#f59f00"/><circle cx="29" cy="20" r="2" fill="#f59f00"/>'],
['Eggs',3,1,'<ellipse cx="20" cy="22" rx="11" ry="14" fill="#fff4e0" stroke="#e8c999" stroke-width="2"/><ellipse cx="16" cy="16" rx="3" ry="5" fill="#fff" opacity=".6"/>'],
['Bread',3,2,'<rect x="4" y="12" width="32" height="22" rx="11" fill="#d9822b"/><path d="M13 14l3 8M21 14l3 8M29 14l-1 6" stroke="#f8c37a" stroke-width="2.5" stroke-linecap="round"/>'],
['Cake',6,2,'<rect x="6" y="20" width="28" height="16" rx="3" fill="#f783ac"/><rect x="6" y="20" width="28" height="6" fill="#fff"/><circle cx="20" cy="15" r="4" fill="#e03131"/>'],
['Donut',4,2,'<circle cx="20" cy="21" r="15" fill="#ffa8a8" stroke="#d9480f" stroke-width="2"/><circle cx="20" cy="21" r="5" fill="#fff7e6"/>'],
['Chips',4,3,'<path d="M8 6h24l-2 32H10z" fill="#e03131"/><circle cx="20" cy="22" r="7" fill="#fcc419"/><path d="M8 6h24v4H8z" fill="#fa5252"/>'],
['Choco',5,3,'<rect x="7" y="6" width="26" height="30" rx="3" fill="#6f4a2b"/><path d="M7 16h26M7 26h26M20 6v30" stroke="#4a2f1a" stroke-width="2"/>'],
['Soda',4,3,'<rect x="10" y="7" width="20" height="30" rx="4" fill="#1c7ed6"/><rect x="10" y="17" width="20" height="9" fill="#fff"/><rect x="13" y="4" width="14" height="4" rx="2" fill="#adb5bd"/>'],
['Ice cream',6,4,'<path d="M13 22h14l-7 16z" fill="#e6a85c"/><circle cx="20" cy="16" r="9" fill="#f783ac"/><circle cx="17" cy="13" r="2.5" fill="#fff" opacity=".5"/>'],
['Pizza',7,4,'<path d="M4 8q16-8 32 0L20 38z" fill="#fcc419" stroke="#d9480f" stroke-width="2"/><circle cx="16" cy="14" r="3" fill="#e03131"/><circle cx="25" cy="15" r="3" fill="#e03131"/><circle cx="20" cy="26" r="3" fill="#e03131"/>'],
['Peas',5,4,'<rect x="7" y="6" width="26" height="32" rx="4" fill="#2f9e44"/><circle cx="15" cy="22" r="4" fill="#b2f2bb"/><circle cx="25" cy="22" r="4" fill="#b2f2bb"/><circle cx="20" cy="29" r="4" fill="#b2f2bb"/>']];
const TYPES=[['Regular',1,1,1,3],['Granny',1.5,1,2,1],['Rusher',.65,1.6,3,1],['Foodie',1,1.3,5,1],['VIP',.85,2.2,8,1]];
const SK=['#ffd8b5','#f1b98a','#c68642','#8d5524'],HC=['#2b1b0e','#5a3825','#e6b800','#c0392b','#6c4a2f'],SH=['#4dabf7','#ff6b6b','#69db7c','#da77f2','#ffa94d','#38d9a9'];
const UP={pat:['Cozy Music','Customers wait 12% longer',40,5],price:['Golden Scale','+15% coins per sale',50,5],life:['Happy Guarantee','+1 customer may leave',120,3],cof:['Coffee Machine','+1 coffee break per level',60,5]};
const ACH=[['first','First Sale','Serve a customer',()=>S.st.sv>=1],['s100','Busy Bee','Serve 100 customers',()=>S.st.sv>=100],['s500','Market Legend','Serve 500 customers',()=>S.st.sv>=500],['rich','Coin Collector','Earn 2000 coins',()=>S.st.ea>=2000],['perf','Flawless','Get 3 stars on a level',()=>Object.values(S.stars).includes(3)],['l10','Rising Star','Reach level 10',()=>S.max>=10],['dept','Expansion','Unlock every department',()=>S.max>=19],['ups','Shop Owner','Buy 5 upgrades',()=>S.st.up>=5],['vip','VIP Service','Serve a VIP',()=>S.st.vip>=1],['l30','Market Master','Beat level 30',()=>S.stars[30]>0]];
const DEF=()=>({coins:0,max:1,stars:{},up:{pat:0,price:0,life:0,cof:0},sfx:1,mus:1,vol:.6,ach:{},st:{sv:0,ea:0,up:0,vip:0},daily:{d:'',s:0}});
let S=DEF(),G={run:0,paused:0},arm=0;
try{const j=JSON.parse(localStorage.getItem(LS)||localStorage.getItem('mmm_save_v1')||'null');if(j){const d=DEF();S=Object.assign(d,j,{up:Object.assign(d.up,j.up),st:Object.assign(d.st,j.st),daily:Object.assign(d.daily,j.daily)})}}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
/* audio */

let AC;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,d=.1,type='sine',v=.15,t0=0,f2,mus){if(!(mus?S.mus:S.sfx))return;const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(Math.max(.0002,v*S.vol),t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
const snd={pick:()=>tone(700,.07,'square',.1),coin:()=>{tone(880,.1,'triangle',.25);tone(1320,.15,'triangle',.25,.09)},bad:()=>tone(200,.3,'sawtooth',.2,0,90),leave:()=>tone(260,.2,'square',.12,0,150),
 win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.25,i*.12)),lose:()=>tone(300,.7,'sawtooth',.2,0,70),buy:()=>{tone(600,.08,'triangle',.2);tone(900,.12,'triangle',.2,.08)}};
const MEL=[0,4,7,9,7,4,2,5];let step=0;
setInterval(()=>{if(G.run&&!G.paused&&S.mus){step++;tone(262*2**(MEL[step%8]/12)*(step%16<8?1:1.33),.28,'triangle',.07,0,0,1)}},320);
snd.ach=()=>[660,880,1100].forEach((f,i)=>tone(f,.15,'triangle',.25,i*.08));
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const ico=(i,z)=>`<svg viewBox="0 0 40 40" width="${z}" height="${z}" class="pi">${P[i][3]}</svg>`;
const ov=h=>{$('#ov').innerHTML='<div class="card">'+h+'</div>';$('#ov').hidden=false},cl=()=>{$('#ov').hidden=true};
function txt(m){const e=document.createElement('div');e.className='fl';e.textContent=m;$('#app').appendChild(e);setTimeout(()=>e.remove(),1300)}
function sndUI(){$('#bSfx').textContent=S.sfx?'🔊':'🔇';$('#bMus').textContent=S.mus?'🎵':'🚫'}
function chk(){for(const a of ACH)if(!S.ach[a[0]]&&a[3]()){S.ach[a[0]]=1;txt('🏆 '+a[1]);snd.ach();save()}}
/* characters */
const MOUTH=['M22 36q8 9 16 0','M23 39h14','M23 42q7-7 14 0'];
const ACC={0:'',1:'<circle cx="23" cy="27" r="5.5" fill="none" stroke="#555" stroke-width="1.5"/><circle cx="37" cy="27" r="5.5" fill="none" stroke="#555" stroke-width="1.5"/>',2:'<rect x="11" y="13" width="38" height="4" fill="#e03131"/>',3:'<path d="M15 14q-8-12 3-12 4-6 12 0 11 0 5 12z" fill="#fff" stroke="#ccc"/>',4:'<rect x="15" y="23" width="13" height="8" rx="3" fill="#111"/><rect x="32" y="23" width="13" height="8" rx="3" fill="#111"/><path d="M17 10l4-9 5 7 4-9 4 9 5-7 4 9z" fill="#fcc419" stroke="#b45f06"/>'};
function person(c){const hair=c.hs===0?`<path d="M11 28q-2-24 19-24t19 24q-6-11-19-11t-19 11z" fill="${c.hc}"/>`:c.hs===1?`<path d="M11 28q-2-24 19-24t19 24q-6-11-19-11t-19 11z" fill="${c.hc}"/><circle cx="30" cy="4" r="7" fill="${c.hc}"/>`:`<path d="M11 28q-2-24 19-24t19 24q-6-11-19-11t-19 11z" fill="${c.hc}"/><rect x="9" y="22" width="9" height="26" rx="4" fill="${c.hc}"/><rect x="42" y="22" width="9" height="26" rx="4" fill="${c.hc}"/>`;
 return`<svg class="ch" viewBox="0 -4 60 88"><ellipse cx="30" cy="80" rx="20" ry="4" fill="#0003"/><rect x="9" y="48" width="9" height="24" rx="4.5" fill="${c.sh}"/><rect x="42" y="48" width="9" height="24" rx="4.5" fill="${c.sh}"/><rect x="12" y="44" width="36" height="36" rx="14" fill="${c.sh}"/><rect x="12" y="44" width="36" height="10" rx="5" fill="#fff" opacity=".25"/><circle cx="30" cy="28" r="19" fill="${c.sk}"/>${hair}<circle cx="23" cy="27" r="2.6" fill="#222"/><circle cx="37" cy="27" r="2.6" fill="#222"/><circle cx="18" cy="34" r="3" fill="#ff8787" opacity=".5"/><circle cx="42" cy="34" r="3" fill="#ff8787" opacity=".5"/><path data-m="${c.id}" d="${MOUTH[0]}" stroke="#7a2e2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>${ACC[c.t]}</svg>`}
function decor(){const u=()=>'<div class="unit">'+[0,1,2].map(()=>'<div class="row">'+Array.from({length:6},()=>ico(Math.random()*15|0,22)).join('')+'</div>').join('')+'</div>';$('#decor').innerHTML=u()+u()}
/* game */
const cfg=L=>({goal:4+L,nd:DEPTS.filter(d=>d[1]<=L).length,mi:Math.min(7,1+Math.floor(L/4.5)),pat:Math.max(7.5,22-L*.5),sp:Math.max(1.8,6.5-L*.16)});
const rnd=a=>a[Math.random()*a.length|0];
function start(L){cl();const c=cfg(L);G={lv:L,c,run:1,paused:0,served:0,lost:0,lives:3+S.up.life,tray:[],cust:[],sel:0,nid:1,sp:0,frz:0,cof:1+S.up.cof,got:0,sat:0,sig:''};
 $('#shelf').innerHTML=DEPTS.map((d,di)=>L>=d[1]?`<div class="dp" style="--c:${d[2]}"><b>${d[0]}</b><div class="pg">${[0,1,2].map(k=>{const i=di*3+k;return`<button class="pr" data-p="${i}" aria-label="${P[i][0]}, ${P[i][1]} coins">${ico(i,42)}<small>${P[i][0]} · ${P[i][1]}</small></button>`}).join('')}</div></div>`:`<div class="dp lock"><b>🔒 ${d[0]}</b><span>Unlocks at level ${d[1]}</span></div>`).join('');
 $('#cust').innerHTML='';ac();spawn();G.sp=c.sp;txt('Level '+L);const nd=DEPTS.find(d=>d[1]===L&&L>1);if(nd)setTimeout(()=>txt('🆕 '+nd[0]+' department!'),800);draw()}
function spawn(){const c=G.c,pool=[];TYPES.forEach((t,i)=>{if(t[3]<=G.lv)for(let k=0;k<t[4];k++)pool.push(i)});const t=rnd(pool),T=TYPES[t];
 const n=Math.min(8,Math.max(1+Math.floor(Math.random()*c.mi),Math.ceil(c.mi/2))+(t===3?1:0)),m=(c.pat+3.2*n)*T[1]*(1+.12*S.up.pat);
 G.cust.push({id:G.nid++,t,sk:rnd(SK),hc:t===1?'#c9c9c9':rnd(HC),hs:Math.random()*3|0,sh:rnd(SH),o:Array.from({length:n},()=>Math.random()*c.nd*3|0),p:m,m,md:0})}
function tick(dt){
 if(G.frz>0)G.frz-=dt;else for(const c of G.cust)c.p-=dt;
 const gone=G.cust.filter(c=>c.p<=0);
 if(gone.length){G.cust=G.cust.filter(c=>c.p>0);G.lost+=gone.length;snd.leave();txt('😠 Customer left!');if(G.lost>=G.lives)return lose()}
 if(!G.cust.length&&G.sp>.6)G.sp=.6;
 G.sp-=dt;if(G.sp<=0&&G.cust.length<3&&G.served+G.cust.length<G.c.goal){spawn();G.sp=G.c.sp*(.7+Math.random()*.6)}
}
function draw(){
 if(!G.lv)return;const c=G.cust;if(!c.find(x=>x.id===G.sel))G.sel=c.length?c[0].id:0;
 const sig=c.map(x=>x.id).join()+'|'+G.sel+'|'+G.tray.join();
 if(sig!==G.sig){G.sig=sig;
  $('#cust').innerHTML=c.map(x=>{const left=G.tray.slice(),s=x.id===G.sel;
   const it=x.o.map(i=>{const k=left.indexOf(i);if(s&&k>=0){left.splice(k,1);return`<span class="it ok">${ico(i,26)}</span>`}return`<span class="it">${ico(i,26)}</span>`}).join('');
   x.md=0;return`<div class="c${s?' sel':''}" data-id="${x.id}"><div class="bub">${it}</div><div class="pb"><i data-b="${x.id}"></i></div><div class="tag">${TYPES[x.t][0].toUpperCase()}</div>${person({...x,t:x.t})}</div>`}).join('');
  $('#tray').innerHTML=G.tray.map(i=>ico(i,32)).join('')||'<em>Tap products to fill the bag</em>'}
 for(const x of c){const b=$('[data-b="'+x.id+'"]');const r=Math.max(0,x.p/x.m);if(b){b.style.width=r*100+'%';b.style.background='hsl('+r*120+',80%,50%)'}
  const m=r>.6?0:r>.3?1:2;if(m!==x.md){x.md=m;const e=$('[data-m="'+x.id+'"]');if(e)e.setAttribute('d',MOUTH[m])}}
 $('#hLv').textContent=G.lv;$('#hCoin').textContent=S.coins;$('#hSat').textContent=G.served?Math.round(G.sat/G.served*100)+'%':'--';
 $('#hHeart').innerHTML=Array.from({length:G.lives},(_,i)=>`<span class="${i<G.lives-G.lost?'h1':'h0'}">♥</span>`).join('');
 $('#goalBar').style.width=G.served/G.c.goal*100+'%';$('#goalTxt').textContent=G.served+' / '+G.c.goal+' customers served';
 $('#cfN').textContent=G.cof;$('#shop').classList.toggle('frz',G.frz>0)}
function serve(){const x=G.cust.find(c=>c.id===G.sel);if(!x||!G.tray.length)return;
 if(x.o.slice().sort().join()===G.tray.slice().sort().join()){
  const r=Math.max(0,x.p/x.m),mood=r>=.66?['Delighted!',1.5]:r>=.33?['Happy',1.25]:['Okay',1],T=TYPES[x.t],
  v=Math.round(x.o.reduce((s,i)=>s+P[i][1],0)*(1+.15*S.up.price)*T[2]*mood[1]);
  S.coins+=v;S.st.ea+=v;S.st.sv++;if(x.t===4)S.st.vip++;G.got+=v;G.served++;G.sat+=r;G.cust=G.cust.filter(c=>c!==x);snd.coin();txt(mood[0]+' +'+v+' coins');save();G.tray=[];chk();if(G.served>=G.c.goal)win()}
 else{x.p-=x.m*.25;snd.bad();txt('Wrong order! Patience drops');G.tray=[]}}
function win(){G.run=0;const L=G.lv,st=G.lost===0?3:G.lost===1?2:1,b=10+5*L,sat=Math.round(G.sat/G.served*100),nd=DEPTS.find(d=>d[1]===L+1);
 S.coins+=b;S.st.ea+=b;S.stars[L]=Math.max(S.stars[L]||0,st);S.max=Math.min(MAXL,Math.max(S.max,L+1));save();chk();snd.win();
 ov((L===MAXL?`<h1>🏆 Market Master!</h1><p>You cleared all 30 levels!</p>`:`<h1>Level ${L} complete!</h1>`)+`<div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><p>Sales ${G.got} + bonus ${b} <i class="coin"></i></p><p>Customer satisfaction: <b>${sat}%</b></p>`+(nd?`<p>🆕 <b>${nd[0]}</b> department unlocks next level!</p>`:'')
 +(L<MAXL?`<button class="btn big" data-a="next">Next level ▶</button>`:'')+`<button class="btn alt" data-a="shop">Upgrades (${S.coins} coins)</button><button class="btn alt" data-a="retry">Replay level</button><button class="btn alt" data-a="menu">Menu</button>`)}
function lose(){G.run=0;save();snd.lose();ov(`<h1>😢 Too many unhappy customers</h1><p>You kept ${G.got} coins from sales. Buy upgrades and try again!</p><button class="btn big" data-a="retry">Retry level</button><button class="btn alt" data-a="shop">Upgrades (${S.coins} coins)</button><button class="btn alt" data-a="menu">Menu</button>`)}
/* screens */
function menu(){G={run:0,paused:0};arm=0;$('#cust').innerHTML='';$('#tray').innerHTML='';$('#shelf').innerHTML='';$('#shop').classList.remove('frz');$('#hLv').textContent='-';$('#hHeart').innerHTML='';$('#hSat').textContent='--';$('#goalBar').style.width=0;$('#goalTxt').textContent='';$('#hCoin').textContent=S.coins;
 ov(`<div class="logo">Mini Market<br>Master</div><p>Serve shoppers, earn coins, grow your supermarket!</p><p><i class="coin"></i><b>${S.coins}</b></p>${S.daily.d!==day()?`<button class="btn gold" data-a="claim">🎁 Claim daily reward</button>`:''}<button class="btn big" data-a="lvl" data-v="${S.max}">▶ ${S.max>1?'Continue: Level '+S.max:'Play'}</button><div class="two"><button class="btn alt" data-a="levels">Levels</button><button class="btn alt" data-a="shop">Upgrades</button><button class="btn alt" data-a="achs">Awards</button><button class="btn alt" data-a="set">Settings</button></div><button class="btn alt sm" data-a="how">How to play</button>`)}
const levels=()=>ov(`<h2>Choose level</h2><div class="lvs">${Array.from({length:MAXL},(_,i)=>`<button class="lv" data-a="lvl" data-v="${i+1}" ${i+1>S.max?'disabled':''}>${i+1}<small>${'★'.repeat(S.stars[i+1]||0)}</small></button>`).join('')}</div><button class="btn alt" data-a="menu">Back</button>`);
function shopV(){ov(`<h2>Upgrades <i class="coin"></i>${S.coins}</h2>`+Object.entries(UP).map(([k,u])=>{const l=S.up[k],mx=l>=u[3],cost=u[2]*(l+1);return`<div class="up"><div><b>${u[0]}</b> Lv ${l}/${u[3]}<br>${u[1]}</div><button class="btn sm" data-a="buy" data-v="${k}" ${mx||S.coins<cost?'disabled':''}>${mx?'MAX':cost+' coins'}</button></div>`}).join('')+`<button class="btn alt" data-a="menu">Back</button>`)}
const achs=()=>ov(`<h2>Achievements ${Object.keys(S.ach).length}/${ACH.length}</h2>`+ACH.map(a=>`<div class="up ${S.ach[a[0]]?'got':'no'}"><div><b>${S.ach[a[0]]?'🏆':'🔒'} ${a[1]}</b><br>${a[2]}</div></div>`).join('')+`<button class="btn alt" data-a="menu">Back</button>`);
const settings=()=>ov(`<h2>Settings</h2><button class="btn alt" data-a="sfx2">Sound effects: ${S.sfx?'ON':'OFF'}</button><button class="btn alt" data-a="mus2">Music: ${S.mus?'ON':'OFF'}</button><label><b>Volume</b> <input id="vol" type="range" min="0" max="100" value="${S.vol*100}"></label><button class="btn alt sm" data-a="reset">Reset progress</button><button class="btn" data-a="menu">Back</button>`);
const how=()=>ov(`<h2>How to play</h2><ul><li>Tap a customer to choose who you serve (highlighted).</li><li>Read their speech bubble, then tap the matching products on the shelves to fill the bag.</li><li>Press <b>Serve ✔</b>. Fast service makes shoppers delighted and pay bigger tips.</li><li>Wrong order? The bag empties and patience drops.</li><li>If a patience bar runs out the customer leaves. Lose all hearts and the level fails.</li><li>Rushers are impatient, Grannies are patient, Foodies order big, VIPs pay double.</li><li>☕ freezes patience for 6 seconds. New departments unlock as you level up.</li><li>Keyboard: P or Esc pauses, Enter serves.</li></ul><button class="btn" data-a="menu">Got it</button>`);
function pause(){if(!G.run||G.paused)return;G.paused=1;ov(`<h1>⏸ Paused</h1><button class="btn big" data-a="resume">Resume</button><button class="btn alt" data-a="retry">Restart level</button><button class="btn alt" data-a="how2">How to play</button><button class="btn alt" data-a="menu">Quit to menu</button>`)}
const resume=()=>{if(G.run){G.paused=0;cl()}};
const A={play:()=>start(S.max),lvl:v=>start(+v),next:()=>start(G.lv+1),retry:()=>start(G.lv),menu,levels,shop:shopV,how,achs,set:settings,how2:()=>{how();$('.card .btn').dataset.a='pause2'},pause2:()=>{G.paused=0;pause()},pause,resume,
 serve:()=>G.run&&!G.paused&&serve(),clear:()=>{if(G.run&&!G.paused){G.tray=[]}},
 cof:()=>{if(G.run&&!G.paused&&G.cof>0){G.cof--;G.frz=6;snd.buy();txt('☕ Customers relax!')}},
 sfx:()=>{S.sfx=+!S.sfx;sndUI();save();snd.pick()},mus:()=>{S.mus=+!S.mus;sndUI();save()},
 sfx2:()=>{A.sfx();settings()},mus2:()=>{A.mus();settings()},
 claim:()=>{const s=S.daily.d===day(-1)?S.daily.s+1:1,r=50+25*Math.min(s-1,6);S.daily={d:day(),s};S.coins+=r;S.st.ea+=r;save();snd.coin();menu();txt('🎁 +'+r+' coins · day '+s+' streak')},
 buy:k=>{const u=UP[k],l=S.up[k],c=u[2]*(l+1);if(l<u[3]&&S.coins>=c){S.coins-=c;S.up[k]++;S.st.up++;save();snd.buy();chk();shopV()}},
 reset:(v,t)=>{if(arm){S=DEF();save();sndUI();menu()}else{arm=1;t.textContent='Tap again to erase everything'}}};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-p],.c');if(!t)return;ac();
 if(t.dataset.a){if(t.dataset.a!=='reset')arm=0;return A[t.dataset.a]&&A[t.dataset.a](t.dataset.v,t)}
 if(!G.run||G.paused)return;
 if(t.dataset.p!==undefined){if(G.cust.length&&G.tray.length<8){G.tray.push(+t.dataset.p);snd.pick()}}
 else{G.sel=+t.dataset.id;snd.pick()}});
document.addEventListener('input',e=>{if(e.target.id==='vol'){S.vol=e.target.value/100;save()}});
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key.toLowerCase()==='p'){G.paused?(!$('#ov').hidden&&G.run&&resume()):pause()}else if(e.key==='Enter'&&G.run&&!G.paused)serve()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
let last=0;function loop(t){const dt=Math.min(.1,(t-last)/1000||0);last=t;if(G.run&&!G.paused){tick(dt);if(G.run)draw()}requestAnimationFrame(loop)}
window.MMM={get G(){return G},get S(){return S}};
decor();sndUI();menu();requestAnimationFrame(loop);
})();
