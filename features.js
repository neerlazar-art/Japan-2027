const cities=window.GUIDE_DATA.cities;
const key='japan2027-v21-tools';
let prefs={theme:'sage',days:{},modes:{},queries:{},areas:{},scrolls:{}};try{prefs={...prefs,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}};
prefs.theme=prefs.theme==='dark'?'dark':'sage';delete prefs.compact;
const {modes,queries,areas}=prefs;
function el(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
function btn(txt,fn,active){const b=el('button',txt,'tool-button'+(active?' selected':''));b.type='button';b.onclick=fn;if(active!==undefined)b.setAttribute('aria-pressed',String(active));return b}
function theme(){document.documentElement.dataset.theme=prefs.theme;const b=document.getElementById('theme-toggle');if(b){b.textContent=prefs.theme==='dark'?'Sage':'Dark';b.title='Switch to '+(prefs.theme==='dark'?'Sage':'Dark');b.setAttribute('aria-label',b.title)}document.querySelector('meta[name="theme-color"]')?.setAttribute('content',prefs.theme==='dark'?'#202326':'#C5CFBF')}
theme();document.getElementById('theme-toggle').onclick=()=>{prefs.theme=prefs.theme==='dark'?'sage':'dark';save();theme()};
let openPlace=null; let openDetail=null;
function renderPlace(i,id,day,toggle,update,mode,index,list){
 const state=window.guideState, card=el('article','','tool-place destination-card');card.dataset.place=i.id;
 const trigger=el('button','','destination-trigger');trigger.type='button';const labels=el('span','','destination-labels');labels.append(el('small',[i.area,i.category].filter(Boolean).join(' · '),'place-meta'),el('span',i.name,'destination-title'));trigger.append(labels,el('span','▾','destination-chevron'));card.append(trigger);const body=el('div','','destination-body');card.append(body);const placeKey=id+':'+mode+':'+i.id;body.hidden=openPlace!==placeKey;trigger.setAttribute('aria-expanded',String(!body.hidden));trigger.onclick=()=>{const wasOpen=!body.hidden;document.querySelectorAll('.destination-card').forEach(c=>{c.querySelector('.destination-body').hidden=true;c.querySelector('.destination-trigger').setAttribute('aria-expanded','false');const d=c.querySelector('.destination-details');d.hidden=true;const b=c.querySelector('.detail-action');b.textContent='Details ▾';b.setAttribute('aria-expanded','false')});openPlace=wasOpen?null:placeKey;openDetail=null;body.hidden=wasOpen;trigger.setAttribute('aria-expanded',String(!wasOpen));};
 const grid=el('div','','destination-actions'); const links=el('div');links.innerHTML=window.placeMapLinks(i);const main=links.querySelector('.place-map-pair');if(main)grid.append(...main.children);
 grid.append(btn(day.includes(i.id)?'✓ My Day':'+ My Day',()=>{toggle(i.id);update()}),btn(state.done(i.id)?'Restore':'Mark visited',()=>window.toggleDone(i.id,id)));
 const detail=el('div','','destination-details');detail.id='detail-'+id+'-'+mode+'-'+i.id;detail.hidden=openDetail!==placeKey;
 const expand=btn(detail.hidden?'Details ▾':'Details ▴',()=>{detail.hidden=!detail.hidden;openDetail=detail.hidden?null:placeKey;expand.textContent=detail.hidden?'Details ▾':'Details ▴';expand.setAttribute('aria-expanded',String(!detail.hidden))});expand.classList.add('detail-action');expand.setAttribute('aria-expanded',String(!detail.hidden));expand.setAttribute('aria-controls',detail.id);grid.append(expand);grid.children[2].classList.add('day-action');grid.children[3].classList.add('visited-action');body.append(grid);
 for(const [label,value] of [['',i.desc],['',i.tip],['Address',i.address],['Hours',i.hours],['Transit',i.transit],['',i.context]])if(value){const line=el('p');if(label){line.append(el('strong',label+': '),document.createTextNode(value))}else line.textContent=value;detail.append(line)}
 if(i.website){const link=el('a','Website ↗','place-map-button');link.href=i.website;link.target='_blank';link.rel='noopener noreferrer';detail.append(link)}
 const related=links.querySelector('.related-map-links');if(related){detail.append(el('h4','Individual locations'));detail.append(related)}body.append(detail);
 if(mode==='day'){const order=el('div','','day-order');const pos=day.indexOf(i.id);for(const [delta,label] of [[-1,'↑ Move earlier'],[1,'↓ Move later']]){const b=btn(label,()=>{const other=day.indexOf(list[index+delta]?.id);if(other<0)return;[day[pos],day[other]]=[day[other],day[pos]];save();update()});b.disabled=index+delta<0||index+delta>=list.length;order.append(b)}body.append(order)}
 return card;
}
window.enhanceCity=(id,container)=>{
 const items=cities[id].sections.flatMap(s=>s.items), byId=Object.fromEntries(items.map(i=>[i.id,i]));
 const day=prefs.days[id]??(prefs.days[id]=[]); 
 const state=window.guideState;
 const bar=el('div','','travel-tools');const tabs=el('div','','tool-tabs');const content=el('div','','tool-content');const status=el('div','','status-tabs'),options=el('div','','view-options');bar.append(tabs,status,options,content);container.children[0].after(bar);
 const original=[...container.children].filter(n=>n!==bar&&n!==container.children[0]);
 function update(){
  const mode=modes[id]||'categories';tabs.replaceChildren();for(const [k,label] of [['categories','Categories'],['areas','Areas'],['search','Search'],['day',`My Day (${day.length})`]])tabs.append(btn(label,()=>{openPlace=null;openDetail=null;modes[id]=k;save();update()},mode===k));
  const visited=items.filter(i=>state.done(i.id)).length,view=state.view(id),available=items.filter(i=>state.matches(i,id)),hidden=state.hiddenAreas(id),remaining=items.filter(i=>!state.done(i.id)&&!hidden.some(h=>h.manual&&h.area===(i.area||'Other'))).length;
  status.replaceChildren();for(const [k,label] of [['unvisited',`Remaining (${remaining})`],['visited',`Visited (${visited})`],['all','All']])status.append(btn(label,()=>state.setView(id,k),view===k));
  options.replaceChildren();if(view==='visited'&&visited)options.append(btn('Restore all visited',()=>state.restoreAll(id)));
  if(hidden.length){const section=el('details','','hidden-areas');section.append(el('summary','Hidden Areas ('+hidden.length+')'));for(const h of hidden){const row=el('div','','hidden-area-row');const label=el('div');label.append(el('strong',h.area),el('small',h.complete?'All visited':h.remaining+' remaining · hidden'));row.append(label);if(h.manual)row.append(btn('Restore area',()=>state.restoreArea(id,h.area)));if(h.complete){row.append(btn('View area',()=>{modes[id]='areas';areas[id]=h.area;save();state.setView(id,'all')}));row.append(btn('Restore destinations',()=>state.resetArea(id,h.area)))}section.append(row)}options.append(section)}

  original.forEach(n=>n.hidden=mode!=='categories');content.replaceChildren();if(mode==='categories'){for(const old of container.querySelectorAll('article[data-place]')){const item=byId[old.dataset.place];if(item)old.replaceWith(renderPlace(item,id,day,toggle,update,mode,0,[]))}return;}
  let list=available;
  if(mode==='areas'){
   const grid=el('div','','area-buttons');const choices=['All areas',...new Set(available.map(i=>i.area||'Other'))].sort((a,b)=>a==='All areas'?-1:b==='All areas'?1:a.localeCompare(b));
   const selected=choices.includes(areas[id])?areas[id]:'All areas';if(areas[id]!==selected){areas[id]=selected;save()}
   for(const a of choices)grid.append(btn(a,()=>{areas[id]=a;save();update()},a===selected));content.append(grid);
   if(selected!=='All areas'){list=list.filter(i=>(i.area||'Other')===selected);if(view==='unvisited'){const actions=el('div','','area-actions');actions.append(btn('Hide '+selected,()=>state.hideArea(id,selected)));content.append(actions)}}
   list.sort((a,b)=>(a.area||'Other').localeCompare(b.area||'Other'));
  }
  const results=el('div','','tool-results');
  function render(list){results.replaceChildren();if(!list.length)results.append(el('p',mode==='day'?'No destinations in this view.':'No matching destinations.'));let lastArea=null;list.forEach((i,index)=>{const name=i.area||'Other';if(mode==='areas'&&areas[id]==='All areas'&&name!==lastArea){results.append(el('h3',name,'area-result-heading'));lastArea=name}results.append(renderPlace(i,id,day,toggle,update,mode,index,list))})}
  if(mode==='search'){const input=el('input','','tool-input');input.type='search';input.placeholder='Search destinations';input.value=queries[id]||'';const filter=()=>{queries[id]=input.value;save();const words=input.value.toLowerCase().trim().split(/\s+/);render(available.filter(i=>words.every(w=>JSON.stringify(i).toLowerCase().includes(w))))};input.oninput=filter;content.append(input,results);filter();return}
  if(mode==='day')list=day.map(k=>byId[k]).filter(i=>i&&state.matches(i,id));content.append(results);render(list);
 }
 function toggle(k){const pos=day.indexOf(k);if(pos<0)day.push(k);else day.splice(pos,1);save()}
 update();
};

function activeCity(){return document.querySelector('input[name="city-tab"]:checked')?.id.replace('tab-radio-','')||'master'}
let restoring=false,scrollTimer;
window.guideRemember=(id=activeCity())=>{clearTimeout(scrollTimer);if(!restoring){prefs.scrolls[id]=window.scrollY;save()}};
window.guideRestore=id=>{clearTimeout(scrollTimer);restoring=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{window.scrollTo({top:Number(prefs.scrolls[id])||0,behavior:'auto'});restoring=false}))};
if('scrollRestoration' in history)history.scrollRestoration='manual';window.addEventListener('scroll',()=>{if(restoring)return;const id=activeCity();clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>window.guideRemember(id),150)},{passive:true});window.addEventListener('pagehide',()=>window.guideRemember());document.addEventListener('visibilitychange',()=>{if(document.hidden)window.guideRemember()});document.addEventListener('click',e=>{const link=e.target.closest?.('a[href]');if(link&&/^https?:/i.test(link.href)&&link.origin!==location.origin){link.target='_blank';link.rel='noopener noreferrer';window.guideRemember()}},true);
window.guideExportTools=()=>({days:prefs.days,theme:prefs.theme});window.guideImportTools=x=>{if(x.days)for(const id of Object.keys(cities)){if(Array.isArray(x.days[id])){const valid=new Set(cities[id].sections.flatMap(s=>s.items.map(i=>i.id)));prefs.days[id]=[...new Set(x.days[id].filter(k=>valid.has(k)))];}}if(['light','sage','dark'].includes(x.theme))prefs.theme=x.theme==='dark'?'dark':'sage';save();theme()};
const foodPanel=document.getElementById('food-panel'),foodToggle=document.getElementById('food-toggle');function foodOpen(open){foodPanel.hidden=!open;foodToggle.setAttribute('aria-expanded',String(open));if(open){document.getElementById('food-offline').hidden=navigator.onLine;foodPanel.scrollIntoView({block:'start',behavior:'auto'})}}foodToggle.onclick=()=>{window.guideRemember();foodOpen(foodPanel.hidden)};document.getElementById('food-close').onclick=()=>foodOpen(false);foodPanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{window.guideRemember();foodOpen(false)}));
async function updateStatus(){let ready=false;try{if('caches'in window&&await caches.has('japan-2027-v3-4')){const c=await caches.open('japan-2027-v3-4');ready=(await Promise.all(['./index.html','./styles.css','./app.js','./features.js','./phrases.js','./receipts.js','./entry-qr.js','./destinations.json','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(f=>c.match(f)))).every(Boolean)}}catch{}document.getElementById('app-status').textContent='v3.4 · '+(ready?'Offline ready':navigator.onLine?'Offline not verified':'Offline cache incomplete');document.getElementById('food-offline').hidden=navigator.onLine;}
updateStatus();window.addEventListener('online',updateStatus);window.addEventListener('offline',updateStatus);if('serviceWorker'in navigator){navigator.serviceWorker.ready.then(updateStatus);navigator.serviceWorker.addEventListener('controllerchange',updateStatus)}
document.querySelectorAll('input[name="city-tab"]').forEach(r=>r.addEventListener('change',()=>{openPlace=null;openDetail=null;document.querySelectorAll('.destination-card').forEach(c=>{c.querySelector('.destination-body').hidden=true;c.querySelector('.destination-trigger').setAttribute('aria-expanded','false');c.querySelector('.destination-details').hidden=true;const b=c.querySelector('.detail-action');b.textContent='Details ▾';b.setAttribute('aria-expanded','false')})}));

// v3.4: local packing progress and date-aware schedule.
(()=>{const boxes=[...document.querySelectorAll('[data-pack]')];const key='japan2027-packing-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};function update(){document.getElementById('packing-progress').textContent=`${boxes.filter(b=>b.checked).length}/${boxes.length} packed`;try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(boxes.map(b=>[b.dataset.pack,b.checked]))))}catch{}}boxes.forEach(b=>{b.checked=!!saved[b.dataset.pack];b.addEventListener('change',update)});document.getElementById('packing-reset').onclick=()=>{if(confirm('Reset packing checklist?')){boxes.forEach(b=>b.checked=false);update()}};update();function highlight(){const now=new Date();const day=z=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:z,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`};document.querySelectorAll('.schedule-row').forEach(r=>{const d=day(r.dataset.timezone||'Asia/Tokyo');r.classList.toggle('current-leg',d>=r.dataset.start&&d<=r.dataset.end)});const task=document.querySelector('.pretrip-task');const ny=day('America/New_York'),jp=day('Asia/Tokyo');task?.classList.toggle('current-leg',ny==='2027-01-02'||jp==='2027-01-03')}highlight();setInterval(highlight,60000)})();


// Keep jump navigation clear of the larger responsive header, including wrapped mobile tabs.
(()=>{const header=document.querySelector('header.sticky');if(!header)return;const update=()=>document.documentElement.style.setProperty('--guide-scroll-offset',(Math.ceil(header.getBoundingClientRect().height)+12)+'px');update();if('ResizeObserver'in window)new ResizeObserver(update).observe(header);window.addEventListener('resize',update,{passive:true});})();
