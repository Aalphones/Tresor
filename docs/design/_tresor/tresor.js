(()=>{

'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={box:'M3 8l9-5 9 5-9 5z M3 8v9l9 5 9-5V8 M12 13v9',cards:'M4 5l3-1 M3 9l2 11 5-1 M9 4h11v16H9z M12 9h5 M12 13h3',heart:'M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-4 4 0 8 8 14 8-6 12-10 8-14z',queue:'M3 14l4-9h10l4 9v5H3z M3 14h5l2 2h4l2-2h5',scan:'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5 M6 12h12',sun:'M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',list:'M8 5h13 M8 12h13 M8 19h13 M3 5h1 M3 12h1 M3 19h1',trend:'M3 16l6-6 4 4 8-9 M16 5h5v5',coin:'M20 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M15 8c-5-2-8 4-2 4 4 0 2 4-2 3 M12 6v2 M12 15v2',lego:'M3 9h18v10H3z M6 9V5h4v4 M14 9V5h4v4',tech:'M6 7h12l3 9c.4 3-2 4-4 2l-2-2H9l-2 2c-2 2-4.4 1-4-2z M7 11h4 M9 9v4 M15 11h.2 M17 13h.2',pen:'M4 20l5-1L21 7l-4-4L5 15z M14 6l4 4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',filter:'M3 6h7 M14 6h7 M3 12h11 M18 12h3 M3 18h3 M10 18h11 M10 4v4 M14 10v4 M6 16v4',sort:'M4 5h16 M4 10h11 M4 15h7 M17 13v8l-3-3 M17 21l3-3',layers:'M3 7l9-5 9 5-9 5z M3 12l9 5 9-5 M3 17l9 5 9-5',check:'M4 12l5 5L20 6',arrow:'M6 18 18 6 M8 6h10v10',right:'M9 5l7 7-7 7',close:'M5 5l14 14 M19 5 5 19',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',book:'M3 4h6c2 0 3 1 3 3 0-2 1-3 3-3h6v15h-6c-2 0-3 1-3 2 0-1-1-2-3-2H3z M12 7v14',dot:'M12 4v16 M4 12h16',link:'M10 13l4-4 M8 15l-1 1a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0 M13 16a3 3 0 0 0 4 0l4-4a3 3 0 0 0-4-4l-1 1',camera:'M3 7h5l2-3h4l2 3h5v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'};
const i=(name)=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]||icons.box}"/></svg>`;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amount=v=>new Intl.NumberFormat('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2}).format(v);
const eur=v=>v==null?'Offen':amount(v)+' €'; const signed=v=>(v>=0?'+':'−')+eur(Math.abs(v));
const percent=v=>(v>=0?'+':'−')+Math.abs(v).toLocaleString('de-DE',{maximumFractionDigits:1})+' %';
const navItems={sammlung:['Sammlung','layers'],katalog:['Lorcana-Katalog','book'],wunschliste:['Wunschliste','heart'],pruefqueue:['Prüfqueue','queue']};
const groups={'LEGO':'lego','Lorcana':'cards','Pokémon':'cards','Münzen':'coin','Technik':'tech','Autogramme':'pen'};
const swatches={'LEGO':'#f1e7d9','Lorcana':'#e9e3f0','Münzen':'#e7e8d9','Technik':'#dce8ee','Pokémon':'#f2ebcf','Autogramme':'#e8e4de'};
const dataset=[
{id:'lego-10295',n:'Porsche 911',cat:'LEGO',num:'10295',set:'Icons',cond:'Gebraucht · vollständig',pieces:1458,rrp:169.99,factSource:'https://www.lego.com/de-de/product/porsche-911-10295',factLabel:'LEGO Deutschland',img:'_tresor/porsche.jpg',released:'2021',eol:'Unbekannt',source:'BrickLink · Verkaufsdurchschnitt',note:'Turbo und Targa als alternative Bauvarianten.'},
{id:'lego-75640',n:'Baratié · Das schwimmende Restaurant',cat:'LEGO',num:'75640',set:'One Piece',cond:'Versiegelt',released:'2025',eol:'Unbekannt',pieces:3402,rrp:299.99,img:'_tresor/baratie.jpg',factSource:'https://www.lego.com/de-de/product/the-baratie-floating-restaurant-75640',factLabel:'LEGO Deutschland',source:'Beispielvergleich · versiegelt'},
{id:'lego-6769',n:'Fort Legoredo',cat:'LEGO',num:'6769',set:'Western',cond:'Gebraucht · vollständig',released:'1996',eol:'Eingestellt',pieces:687,img:'_tresor/legoredo.jpg',factSource:'https://brickset.com/article/53381',factLabel:'Brickset · Originalausgabe',source:'Eigener Vergleichsverkauf'},
{id:'silver-eagle',n:'American Silver Eagle',cat:'Münzen',num:'2006',set:'USA · 1 Feinunze',cond:'Polierte Platte',img:'_tresor/eagle.png',source:'Metallkurs · Materialwert',note:'Silber · 1 Feinunze Feinsilber.'},
{id:'switch',n:'Nintendo Switch',cat:'Technik',num:'HAC-001',set:'Nintendo · Neon-Rot / Neon-Blau',cond:'Gebraucht',img:'_tresor/switch.jpg',source:'Eigener Vergleichsverkauf'},
{id:'pikachu',n:'Pikachu',cat:'Pokémon',hp:40,type:'Elektro',stage:'Basis',weak:'Kampf ×2',retreat:1,attacks:[{name:'Nagen',damage:'10',cost:['Farblos'],effect:''},{name:'Donnerschock',damage:'30',cost:['Elektro','Farblos'],effect:'Bei Zahl fügt sich Pikachu selbst 10 Schadenspunkte zu.'}],factSource:'https://api.tcgdex.net/v2/de/cards/base1-58',factLabel:'TCGdex · deutsche Spielwerte',num:'58/102',set:'Base Set',rar:'Häufig',lang:'EN',cond:'Near Mint',img:'_tresor/pikachu.webp',source:'Cardmarket · Trendpreis'},
{id:'lego-21318',n:'Baumhaus',cat:'LEGO',num:'21318',set:'Ideas',cond:'Unvollständig',released:'2019',eol:'Eingestellt',endDate:'2024-12-31',pieces:3036,rrp:249.99,factSource:'https://brickset.com/sets?query=21318',factLabel:'Brickset · Setdaten und Verkaufsende',img:'_tresor/baumhaus.jpg',source:'Vergleich ausstehend'},
{id:'autogramm',n:'Signierte Autogrammkarte',cat:'Autogramme',set:'Persönliche Widmung',num:'A-01',cond:'Signiert',source:'Eigene Schätzung'}
];
const catalogTemplate=KATALOG.map(c=>({...c,cat:'Lorcana',lang:'DE',cond:'Near Mint',source:'Cardmarket · Trendpreis'}));

const initial={ 'lego-10295':[1,149.99,152,214.90], 'lc-42':[2,null,12.40,19.80], 'silver-eagle':[6,24.50,25,32.60], 'switch':[1,329,309,178], 'pikachu':[3,null,9,13.50], 'lego-21318':[1,145,null,null], 'lc-21':[1,null,9.50,16.75], 'autogramm':[1,null,null,null], 'lc-2':[2,4.50,5,7.60],'lego-75640':[1,239.99,259,269.50],'lego-6769':[1,null,170,215]};
let seq=40;
const initialCases=[{id:'p-1',item:'lego-21318',title:'Vergleich für ein unvollständiges Set',reason:'Der Vergleichspreis gilt für ein vollständiges Baumhaus. Im Bestand fehlen Teile.',type:'Preisvergleich',done:false},{id:'p-2',item:'lc-42',title:'Finish der gescannten Karte offen',reason:'Der Scan erkennt Elsa, aber der Glanz lässt Normal und Foil offen. Ein neues Exemplar wartet auf Zuordnung.',type:'Scan prüfen',done:false}];
const baseFilter=()=>({q:'',cat:'Alle',set:'',rar:'',finish:'',cond:'',basis:'',eol:'',release:'',lang:'',col:'',type:'',missing:false});
const filters=Object.fromEntries(Object.keys(navItems).map(v=>[v,baseFilter()]));filters.katalog.cat='Lorcana';
const mem={};function pref(k,v){k=(sessionUser?.id||'gast')+'-'+k;try{if(v===undefined)return localStorage.getItem('tresor-mock-'+k);localStorage.setItem('tresor-mock-'+k,v)}catch{if(v===undefined)return mem[k];mem[k]=v}}
let view='sammlung',range='6M',page=1,detailTab='info',reviewTab='offen',showTools=false,toastTimer,undoAction,scanItem='lc-42',actionId='',activeDetail='',lastOpener=null;
let variantSeq=0;
const f=()=>filters[view];
const position=id=>holding[id]||{qty:0,buy:null,entry:null,price:null,finish:'',order:0};
const base=h=>h.buy??h.entry;
function obj(id){
  if(byId.has(id))return byId.get(id);
  const match=/^(lc-\d+)-(normal|foil)$/.exec(id||'');
  if(!match||!byId.has(match[1]))return;
  const print={...byId.get(match[1]),parent:match[1],id,requestedFinish:match[2]==='foil'?'Foil':'Normal'};
  byId.set(id,print);return print;
}
const owned=()=>Object.entries(holding).filter(([,h])=>h.qty>0);

const artImg=o=>customImages[o.id]||o.img;
function photo(o){const src=artImg(o);const pic=o.cat==='Lorcana'||o.cat==='Pokémon';const safe=src&&(/^(https:\/\/api\.lorcana\.ravensburger\.com\/|_tresor\/|data:image\/)/i.test(src));return `<div class="photo ${pic?'cardpic':''} ${o.cat==='Münzen'?'coinpic':''}" style="--tint:${swatches[o.cat]};${safe&&pic&&!src.startsWith('data:')?`--cover:url('${esc(src)}')`:''}">${safe?`<img loading="lazy" src="${esc(src)}" alt="${esc(o.n)}">`:i(groups[o.cat])}</div>`}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&e.target.closest('.photo')){const p=e.target.parentNode;p.innerHTML=i('box')+'<span class="badge-note">Ohne Vorschau</span>'}},true);
function title(o){return o.cat==='Lorcana'?o.n.replace(' - ',' · '):o.n}
function subtitle(o){let h=position(o.id);if(o.cat==='Lorcana')return `${o.num.split(' • ')[0]} · ${o.rar}${h.qty?' · '+h.finish:o.requestedFinish?' · '+o.requestedFinish:''}`;if(o.cat==='LEGO')return `${o.num} · ${o.set} · ${o.cond}`;return `${o.set}${o.cat==='Pokémon'?' · '+o.num:''}`}
function tview(){return pref('view-'+view)||'grid'}
function sort(){return pref('sort-'+view)||(view==='katalog'?'number':'recent')}
const btn=(a,t,cls='secondary',more='')=>`<button type="button" class="${cls}" data-action="${a}" ${more}>${t}</button>`;
const options=(arr,selected)=>arr.map(v=>`<option value="${esc(v[0])}" ${v[0]===selected?'selected':''}>${esc(v[1])}</option>`).join('');
const selField=(name,label,vals,val)=>`<label class="field">${esc(label)}<select name="${name}">${options([['','Alle'],...vals.map(v=>[v,v])],val)}</select></label>`;
function nav(){accountNav();const open=sessionUser?(cases||[]).filter(x=>!x.done).length:0;$('#nav').innerHTML=Object.entries(navItems).map(([v,[label,ic]])=>`<a href="#${v}" ${view===v?'aria-current="page"':''}>${i(ic)}${label}${v==='pruefqueue'&&open?`<span class="count">${open}</span>`:''}</a>`).join('');$('#theme').innerHTML=i(document.documentElement.dataset.theme==='dark'?'sun':'moon');$('#scan').innerHTML=i('scan')+'Scan starten';$('#closer').innerHTML=i('close');}
function stats(){let qty=0,valued=0,total=0,basis=0,match=0;owned().forEach(([,h])=>{qty+=h.qty;if(h.price!=null){valued+=h.qty;total+=h.qty*h.price;if(base(h)!=null){basis+=h.qty*base(h);match+=h.qty*h.price}}});return {qty,valued,total,basis,diff:match-basis}}
const series=[.83,.832,.827,.847,.845,.852,.839,.853,.856,.869,.872,.891,.89,.884,.899,.907,.902,.904,.923,.915,.919,.936,.937,.954,.941,.955,.95,.956,.971,.976,.967,.981,.988,.983,.993,1];
function drawHero(){if(view!=='sammlung'){$('#hero').innerHTML='';return}const s=stats();const cnt=({'1M':7,'3M':18,'6M':36})[range];const data=series.slice(-cnt);const points=data.map((n,j)=>[2+j*695/(cnt-1),81-(n-.82)/.19*74]);const line=points.map(p=>p.join(',')).join(' ');const last=points.at(-1);const queue=cases.filter(c=>!c.done).length;
$('#hero').innerHTML=`<div class="hero-main"><div><div class="hero-label eyebrow">${i('layers')} Geschätzter Sammlungswert</div><div class="hero-value">${amount(s.total)} <small>€</small></div><div class="gain">${i('trend')}${signed(s.diff)} ${s.basis?`(${percent(s.diff/s.basis*100)})`:''}</div><div class="hero-foot">Gegenüber Kauf- oder Einbuchpreis</div></div><div><div class="chart-head"><span class="chart-kicker">Marktwertverlauf</span><div class="range" aria-label="Zeitraum">${['1M','3M','6M'].map(x=>btn('range',x,'',`data-value="${x}" aria-label="${x.slice(0,-1)} Monate" aria-pressed="${x===range}"`)).join('')}</div></div><div class="plot"><svg viewBox="0 0 700 88" preserveAspectRatio="none" role="img" aria-label="Beispielverlauf für den heutigen Bestand von ${eur(s.total*data[0])} bis ${eur(s.total)}"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#b5dc92" stop-opacity=".21"/><stop offset="1" stop-color="#b5dc92" stop-opacity=".015"/></linearGradient></defs>${[15,46,78].map(y=>`<path d="M0 ${y}H700" stroke="#688772" stroke-opacity=".45" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/>`).join('')}<polygon points="2,87 ${line} 697,87" fill="url(#area)"/><polyline points="${line}" fill="none" stroke="#bcdf99" stroke-width="2.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><svg x="${last[0]-4}" y="${last[1]-4}" width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="3.1" fill="#dbedb0"/></svg></svg></div><div class="axis"><span>${range==='6M'?'03. Jun.':range==='3M'?'03. Sept.':'03. Nov.'}</span><span>${range==='6M'?'September':range==='3M'?'Oktober':'November'}</span><span>03. Dez. 2026</span></div></div></div><dl class="metric"><div><dt>Bestand</dt><dd>${i('box')}${s.qty} Exemplare</dd></div><div><dt>Bewertungsabdeckung</dt><dd>${i('check')}${s.valued} von ${s.qty} <small>bewertet</small></dd></div><div><dt>Prüfqueue</dt><dd><button data-action="queue">${i('queue')}${queue} ${queue===1?'offener Fall':'offene Fälle'} ${i('right')}</button></dd></div></dl>`}


const fieldLabels={cat:'Kategorie',set:'Set / Reihe',rar:'Seltenheit',finish:'Finish',cond:'Zustand',basis:'Preisbasis',eol:'EOL-Status',release:'Release-Jahr',lang:'Sprache',col:'Tintenfarbe',type:'Kartentyp'};
const formGroups=['Lorcana','Pokémon'];
const sorts=[['recent','Zuletzt eingebucht'],['value','Höchster Bestandswert'],['name','Name A–Z'],['number','Katalognummer']];
function renderHead(){nav();$('#crumb').hidden=false;$('#crumb').innerHTML=i('members')+esc(space.name)+' · '+esc(currentRole());$('#scan').hidden=!writable();$('#page-title').textContent=({sammlung:'Meine Sammlung',katalog:'Lorcana-Katalog',wunschliste:'Meine Wunschliste',pruefqueue:'Prüfqueue'})[view];document.title='Tresor · '+$('#page-title').textContent;drawHero();renderControls();renderItems()}
function renderControls(){
if(view==='pruefqueue'){$('#list-head').innerHTML='';$('#controls').innerHTML=`<div class="tabbar">${['offen','erledigt'].map((status,idx)=>btn('review-tab',(idx?'Erledigt':'Offen')+' ('+cases.filter(c=>c.done===!!idx).length+')','',`data-value="${status}" aria-pressed="${reviewTab===status}"`)).join('')}</div>`;return}
const current=f();
$('#list-head').innerHTML=`<div class="list-title"><h2>${view==='sammlung'?'Bestand':view==='katalog'?'Kartenausgaben':'Vorgemerkte Stücke'} <small id="found" aria-live="polite"></small></h2><div class="view-switch" aria-label="Ansicht">${[['grid','Galerie'],['list','Tabelle']].map(([key,l])=>btn('layout',i(key),'',`aria-label="${l}" title="${l}" data-value="${key}" aria-pressed="${tview()===key}"`)).join('')}</div></div>`;
const isCards=view==='katalog'||(view==='sammlung'&&current.cat==='Lorcana');
const sortOptions=view==='katalog'?[sorts[3],sorts[2],sorts[1]]:sorts;
$('#controls').innerHTML=`<div class="toolrow"><label class="search">${i('search')}<input type="search" id="query" aria-label="Bestand oder Katalog durchsuchen" placeholder="${isCards?'Kartenname, Set oder Nummer suchen …':'Name, Set oder Nummer suchen …'}" value="${esc(current.q)}"></label>${btn('filters',i('filter')+'Filter','secondary','data-tool="bestand.suchen"')}<div class="sort-wrap">${btn('sort-menu',i('sort')+' '+esc(sortOptions.find(([k])=>k===sort())?.[1]||'Sortierung'),'secondary','aria-expanded="false" aria-controls="sort-menu"')}<div id="sort-menu" class="sort-menu" hidden>${sortOptions.map(([k,label])=>btn('sort-set',esc(label)+(k===sort()?i('check'):''),'',`data-value="${k}" aria-pressed="${k===sort()}"`)).join('')}</div></div></div><div class="subrow">${view==='katalog'?`<span class="badge-note">${KATALOG.length.toLocaleString('de-DE')} Katalogausgaben · Deutsch</span>`:`<div class="cats" aria-label="Kategorien">${['Alle',...Object.keys(groups)].map(c=>btn('category',(c==='Alle'?'':i(groups[c]))+c,'',`data-value="${c}" aria-pressed="${c===current.cat}"`)).join('')}</div>`}${isCards?`<label class="switch"><input type="checkbox" role="switch" id="missing" ${current.missing?'checked':''}>Auch fehlende zeigen</label>`:''}</div><div class="chips" id="chips"></div>`;
}
function candidates(x=f()){let list;
if(view==='wunschliste')list=[...wishes].map(obj).filter(Boolean);
else if(view==='katalog'||(x.cat==='Lorcana'&&x.missing)){const lots=owned().map(([id])=>obj(id)).filter(o=>o.cat==='Lorcana');list=lots;
if(x.missing){const matchingLots=lots.filter(o=>!x.finish||position(o.id).finish===x.finish);const ownedPrints=new Set(matchingLots.map(o=>o.parent||o.id));const absent=catalog.filter(o=>!ownedPrints.has(o.id)).filter(o=>!x.finish||(x.finish==='Normal'?o.foil?.includes('None'):o.foil?.some(a=>a!=='None')));list=[...matchingLots,...absent.map(o=>x.finish?obj(o.id+'-'+x.finish.toLowerCase()):o)]}}
else list=owned().map(([id])=>obj(id));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('de');const terms=norm(x.q).trim().split(/\s+/).filter(Boolean);
list=list.filter(o=>{const h=position(o.id);const fields=[o.n,o.num,o.cat,o.set,o.rar,o.col,h.location,h.build];if(x.cat!=='Alle'&&o.cat!==x.cat)return false;if(x.set&&x.set!==o.set||x.rar&&x.rar!==o.rar||x.col&&!(o.col||'').includes(x.col)||x.type&&x.type!==o.type||x.lang&&x.lang!==o.lang||x.cond&&(!h.qty||x.cond!==o.cond)||x.eol&&x.eol!==o.eol||x.release&&x.release!==o.released)return false;
if(x.finish){if(h.qty&&h.finish!==x.finish)return false;if(!h.qty&&(x.finish==='Foil'?!o.foil?.some(a=>a!=='None'):!o.foil?.includes('None')))return false}
if(x.basis&&(x.basis==='Kaufpreis'&&h.buy==null||x.basis==='Einbuchpreis'&&(h.entry==null||h.buy!=null)||x.basis==='Ohne Bewertung'&&h.price!=null))return false;
let text=norm(fields.join(' '));return terms.every(q=>text.includes(q))});
const order=sort();return list.sort((a,b)=>{if(order==='recent')return position(b.id).order-position(a.id).order;if(order==='value'){const val=o=>{const h=position(o.id);return h.qty&&h.price!=null?h.qty*h.price:-1};return val(b)-val(a)}if(order==='number')return (a.id.startsWith('lc-')&&b.id.startsWith('lc-'))?Number((a.parent||a.id).slice(3))-Number((b.parent||b.id).slice(3)):String(a.num).localeCompare(String(b.num),'de',{numeric:true});return a.n.localeCompare(b.n,'de')})}
function wishlistButton(o){return btn('wish',i('heart'),'wish',`data-id="${esc(o.id)}" data-tool="wunsch.setzen" aria-label="${esc(o.n)} ${wishes.has(o.id)?'von Wunschliste entfernen':'vormerken'}" aria-pressed="${wishes.has(o.id)}"`)}
function itemCard(o){const h=position(o.id);return `<article class="item"><a class="item-link" href="#${view}/objekt/${esc(o.id)}">${photo(o)}<div class="item-copy"><div class="obj-label">${i(groups[o.cat])}${o.cat}</div><h3>${esc(title(o))}</h3><span class="sub">${esc(subtitle(o))}</span></div></a>${wishlistButton(o)}<div class="item-foot"><span>${h.qty?h.qty+' × im Bestand':'Fehlt im Bestand'}</span>${!h.qty?i('book'):h.price==null?'<em>Preis offen</em>':`<strong>${eur(h.qty*h.price)}</strong>`}</div></article>`}
function renderItems(){
if(view==='pruefqueue'){const rows=cases.filter(x=>x.done===(reviewTab==='erledigt'));$('#results').innerHTML=rows.length?rows.map(c=>`<div class="case-row"><div><div class="obj-label">${i('queue')}${esc(c.type)}</div><h3>${esc(c.title)}</h3><p>${esc(title(obj(c.item)))}${c.done?' · '+esc(c.decision):''}</p></div><a class="secondary table-link" href="#pruefqueue/fall/${esc(c.id)}">${c.done?'Ansehen':'Fall prüfen'} ${i('right')}</a></div>`).join(''):empty('Keine Fälle in dieser Ansicht',reviewTab==='offen'?'Alle offenen Entscheidungen sind geklärt.':'Hier erscheinen abgeschlossene Prüfungen.','');return}
const x=f(), rows=candidates(),per=16, max=Math.max(1,Math.ceil(rows.length/per));page=Math.min(page,max);const selection=rows.slice((page-1)*per,page*per);
$('#found').textContent=rows.length.toLocaleString('de-DE')+(view==='katalog'?' Treffer':' Positionen');
$('#chips').innerHTML=Object.entries(x).filter(([k,v])=>v&&fieldLabels[k]&&k!=='cat').map(([k,v])=>btn('clear-chip',esc(v)+i('close'),'chip',`data-value="${k}" aria-label="${esc(fieldLabels[k]+': '+v)} entfernen"`)).join('');
let result='';if(!rows.length){result=empty(view==='wunschliste'&&!wishes.size?'Deine Wunschliste ist leer':'Keine passenden Stücke',view==='wunschliste'&&!wishes.size?'Merke eine Karte über das Herz im Katalog vor.':'Ändere die Suche oder die gesetzten Filter.',view==='wunschliste'&&!wishes.size?btn('catalog','Katalog öffnen'):btn('reset','Filter zurücksetzen'))}
else if(tview()==='grid')result=`<div class="gallery">${selection.map(itemCard).join('')}</div>`;
else result=`<div class="tablewrap"><table><thead><tr><th>Gegenstand</th><th class="less">Kategorie</th><th>Menge</th><th>Wert</th><th><span aria-label="Wunschliste">${i('heart')}</span></th></tr></thead><tbody>${selection.map(o=>{const h=position(o.id);return `<tr><td><a class="table-link" href="#${view}/objekt/${esc(o.id)}">${photo(o)}<span><b>${esc(title(o))}</b><span class="sub">${esc(subtitle(o))}</span></span></a></td><td class="less">${o.cat}</td><td>${h.qty||'Fehlt'}</td><td>${h.qty?eur(h.price==null?null:h.qty*h.price):'–'}</td><td>${wishlistButton(o)}</td></tr>`}).join('')}</tbody></table></div>`;
if(max>1)result+=`<div class="pager">${btn('prev','Zurück','secondary',page===1?'disabled':'')}<span>Seite ${page} von ${max}</span>${btn('next','Weiter','secondary',page===max?'disabled':'')}</div>`;$('#results').innerHTML=result}
function empty(head,msg,action){return `<div class="empty">${i('search')}<h3>${head}</h3><p>${msg}</p>${action}</div>`}
function openSheet(title,html){let sheet=$('#sheet');sheet.classList.remove('filter-sheet','record-sheet','editing-record','work-sheet');if(!sheet.open)lastOpener=document.activeElement;$('#dialog-title').textContent=title;$('#sheet-content').innerHTML=html;if(!sheet.open)sheet.showModal();arrangeWorkSheet();sheet.scrollTop=0;}
function arrangeWorkSheet(){
 const content=$('#sheet-content');const tx=content.querySelector('#transaction');
 let summary=content.querySelector(':scope > .detail-top,:scope > .scanpreview');
 if(tx){const o=obj(actionId);summary=document.createElement('section');summary.className='detail-top';summary.innerHTML=photo(o);const p=content.querySelector(':scope > p');if(p)summary.append(p)}
 if(!summary)return;
 const grid=document.createElement('div');grid.className='work-grid';const controls=document.createElement('div');grid.append(summary);controls.append(...content.childNodes);grid.append(controls);content.replaceChildren(grid);$('#sheet').classList.add('work-sheet');
}
function closeSheet(){const s=$('#sheet');if(s.open)s.close();$('#sheet-content').replaceChildren();document.body.append($('#toast'));if(lastOpener?.isConnected)lastOpener.focus({preventScroll:true})}
function route(){const [v,kind,id]=location.hash.slice(1).split('/');if(accountRoute(v,kind))return;if(!navItems[v]&&v==='inhalt')return;const next=navItems[v]?v:'sammlung';let changed=view!==next;view=next;if(changed){page=1;window.scrollTo(0,0)}renderHead();if(kind==='objekt'&&obj(id)){if(activeDetail!==id)detailTab='info';activeDetail=id;details(id)}else if(kind==='fall'&&cases.some(c=>c.id===id)){caseDetail(id)}else if(kind==='filter'&&view!=='pruefqueue'){activeDetail='';showFilters()}else{activeDetail='';closeSheet()}}
function dismiss(){if($('#facts-form')){details($('#facts-form').dataset.id);$('#sheet [data-action=edit-facts]')?.focus();return}if(accountPage){closeSheet();return}if(location.hash.includes('/')){location.replace('#'+view)}else closeSheet()}
function toast(msg,undo){const el=$('#toast');($('#sheet').open?$('#sheet'):document.body).append(el);clearTimeout(toastTimer);el.innerHTML=esc(msg)+(undo?btn('undo','Rückgängig',''):'');undoAction=undo;el.hidden=false;toastTimer=setTimeout(()=>{el.hidden=true;undoAction=null},undo?11000:3400)}
let filterDraft=null;
function filterChips(key,label,values,iconFor,extra=''){
 const val=filterDraft[key];
 return `<fieldset class="facet-set"><legend>${esc(label)}</legend><div class="facet-options">${['',...values].map(v=>`<button type="button" class="facet-choice" data-action="filter-pick" data-key="${key}" data-value="${esc(v)}" aria-pressed="${v===val}">${v&&iconFor?(key==='col'?`<span class="ink-icon" style="--pigment:${inkColors[v]}">${i(iconFor(v))}</span>`:i(iconFor(v))):''}${esc(v||'Alle')}${v&&v===val?i('check'):''}</button>`).join('')}</div>${extra}</fieldset>`;
}
function filterCategories(){return view==='katalog'?'':`<fieldset class="facet-set"><legend>Kategorie</legend><div class="facet-options">${['Alle',...Object.keys(groups)].map(v=>`<button type="button" class="facet-choice" data-action="filter-pick" data-key="cat" data-value="${v}" aria-pressed="${filterDraft.cat===v}">${v==='Alle'?'':i(groups[v])}${v}</button>`).join('')}</div></fieldset>`}
function setGallery(){
 const names=Object.keys(SETMOTIVE).sort((a,b)=>{const aIndex=catalogTemplate.findIndex(c=>c.set===a),bIndex=catalogTemplate.findIndex(c=>c.set===b);return aIndex-bIndex});
 return `<fieldset class="facet-set set-facet"><legend>Set auswählen</legend><label class="switch filter-missing"><input type="checkbox" role="switch" id="draft-missing" ${filterDraft.missing?'checked':''}>Auch fehlende zeigen</label><div class="set-search-row"><label class="search">${i('search')}<input id="set-search" aria-label="Sets nach Namen suchen" type="search" placeholder="Setnamen suchen …"></label><button type="button" class="facet-choice" data-action="filter-pick" data-key="set" data-value="" aria-pressed="${!filterDraft.set}">Alle Sets</button></div><div class="set-wall" tabindex="0" aria-label="Setmotive durchsuchen">${names.map(name=>{const m=SETMOTIVE[name];return `<button class="set-tile" type="button" data-action="filter-pick" data-key="set" data-value="${esc(name)}" aria-pressed="${name===filterDraft.set}"><span class="set-cover"><img src="${esc(m.art)}" loading="lazy" alt="">${m.logo?`<img class="set-logo" src="${esc(m.logo)}" loading="lazy" alt="">`:''}<span class="set-tick">${i('check')}</span></span><strong>${esc(name)}</strong></button>`}).join('')}</div><small id="sets-empty" class="sub" hidden>Kein Set mit diesem Namen.</small></fieldset>`;
}
function showFilters(){filterDraft={...f()};openSheet('Bestand filtern','');$('#sheet').classList.add('filter-sheet');renderFilterPanel()}
function clearDraft(){filterDraft={...baseFilter(),q:f().q};if(view==='katalog')filterDraft.cat='Lorcana';renderFilterPanel()}
function renderFilterPanel(){
 const x=filterDraft,c=x.cat;const chosen=(c==='Alle'?[...byId.values()]:[...byId.values()].filter(o=>o.cat===c));const unique=key=>[...new Set(chosen.map(o=>o[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
 const cards=formGroups.includes(c);let specific='';
 const rank=['Gewöhnlich','Ungewöhnlich','Selten','Episch','Legendär','Verzaubert','Ikonisch','Mythisch','Speziell'];const rarities=unique('rar');if(c==='Lorcana')rarities.sort((a,b)=>rank.indexOf(a)-rank.indexOf(b));
 if(c==='Lorcana')specific=setGallery();else if(cards||c==='LEGO')specific=filterChips('set',c==='LEGO'?'Themenreihe':'Set',unique('set'));
 if(cards)specific+=filterChips('rar','Seltenheit',rarities,v=>rarityIcon({cat:c,rar:v}))+filterChips('finish','Finish',['Normal','Foil'],v=>v==='Foil'?'lore':'cards')+filterChips('lang','Sprache',unique('lang'));
 if(c==='LEGO')specific+=filterChips('release','Release-Jahr',unique('released'))+filterChips('eol','EOL-Status',unique('eol'));
 if(c==='Lorcana')specific+=filterChips('col','Tintenfarbe',Object.keys(inkColors),()=>'ink')+filterChips('type','Kartentyp',unique('type'));
 if(c==='Pokémon')specific+=filterChips('type','Pokémon-Typ',unique('type'),v=>iconsForType[v]||'diamond');
 const basic=filterChips('basis','Preisbezug',['Kaufpreis','Einbuchpreis','Ohne Bewertung'])+filterChips('cond','Zustand',unique('cond'));
 $('#sheet-content').innerHTML=`<form id="filter-form">${filterCategories()}${specific}${cards||c==='LEGO'?`<details class="other-facets" ${x.basis||x.cond?'open':''}><summary>Bestand und Bewertung</summary>${basic}</details>`:basic}<div class="filter-footer">${btn('filter-reset','Zurücksetzen','quiet')}<button class="primary" id="apply-filters" data-tool="bestand.suchen"></button></div></form>`;
 countFiltered();
}
function countFiltered(){const n=candidates(filterDraft).length;$('#apply-filters').textContent=n.toLocaleString('de-DE')+' Treffer anzeigen'}
function pickFilter(el){
 const k=el.dataset.key,v=el.dataset.value;
 if(k==='cat'){if(v===filterDraft.cat)return;filterDraft={...baseFilter(),q:filterDraft.q,cat:v};renderFilterPanel();return}
 filterDraft[k]=v&&filterDraft[k]===v?'':v;
 for(const b of $('#filter-form').querySelectorAll('[data-key="'+k+'"]'))b.setAttribute('aria-pressed',String(b.dataset.value===filterDraft[k]));
 countFiltered();
}
document.addEventListener('input',e=>{if(e.target.id!=='set-search')return;const query=e.target.value.toLocaleLowerCase('de').trim();const tiles=[...$('#filter-form').querySelectorAll('.set-tile')];tiles.forEach(t=>t.hidden=!t.dataset.value.toLocaleLowerCase('de').includes(query));$('#sets-empty').hidden=tiles.some(t=>!t.hidden)});

function logEvent(id,text,actor=sessionUser.name+' · Demo-Oberfläche'){(historyLog[id]||=[]).unshift({text,actor,date:'03.12.2026'})}
function moneyField(name,label,val){return `<label class="field">${esc(label)}<input name="${name}" type="number" step=".01" min="0" inputmode="decimal" placeholder="Optional" value="${val??''}"></label>`}
function transaction(id,kind){actionId=id;const o=obj(id),h=position(id);const isOut=kind==='dispose';const isCost=kind==='cost';const title=isOut?'Abgang buchen':isCost?'Kaufpreis bearbeiten':'Exemplare einbuchen';
let fields=isCost?moneyField('buy','Kaufpreis pro Stück (€)',h.buy):`<label class="field">Menge<input name="qty" type="number" min="1" ${isOut?`max="${h.qty}"`:''} step="1" value="1" required></label>`;
if(isOut){fields+=`<label class="field">Grund<select name="reason">${options([['Verkauf','Verkauf'],['Geschenk','Geschenk'],['Tausch','Tausch']],'Verkauf')}</select></label><div class="wide form-grid" id="sale-money">${moneyField('gross','Gesamterlös (€)',null)}${moneyField('fees','Gesamtgebühren (€)',null)}</div>`}
else if(!isCost){if(formGroups.includes(o.cat))fields+=`<label class="field">Finish<select name="finish">${options((o.foil||['None',...(o.cat==='Pokémon'?[]:['Silver'])]).reduce((arr,v)=>arr.includes(v==='None'?'Normal':'Foil')?arr:[...arr,v==='None'?'Normal':'Foil'],[]).map(v=>[v,v]),h.qty?h.finish:o.requestedFinish||'Normal')}</select></label>`;fields+=moneyField('buy','Kaufpreis je Stück (€)',null)+editField('location','Lagerort (optional)',h.location||'',{wide:true})}
openSheet(title,`<p class="copy">${esc(o.n)} · ${h.qty} Exemplare im Bestand</p><form class="mt" id="transaction" data-kind="${kind}"><div class="form-grid">${fields}</div><div class="detail-actions">${btn('back-detail','Abbrechen','quiet',`data-id="${id}"`)}<button class="primary">${title}</button></div></form>`)}
function addStock(id,qty,finish,buy,location=position(id).location||''){
const source=obj(id),root=source.parent||id;let lot=Object.keys(holding).find(key=>(obj(key).parent||key)===root&&holding[key].qty>0&&holding[key].finish===finish&&holding[key].buy===buy&&(holding[key].location||'')===location);
if(!lot){lot=Object.hasOwn(holding,root)?root+'-los-'+(++variantSeq):root;const ref=Object.entries(holding).find(([key,p])=>(obj(key).parent||key)===root&&p.qty&&p.finish===finish)?.[1];if(lot!==root)byId.set(lot,{...obj(root),id:lot,parent:root});holding[lot]={qty:0,buy,entry:buy==null?(ref?.price??null):null,price:ref?.price??null,finish,location,order:0,prices:[]};if(holding[lot].price!=null)recordPrice(holding[lot],source.source)}
holding[lot].qty+=qty;holding[lot].order=++seq;logEvent(lot,`${qty} ${qty===1?'Exemplar':'Exemplare'} eingebucht`);return lot}
function scan(pick='lc-42'){scanItem=pick;const o=obj(pick);openSheet('Scan ausprobieren',`<div class="scanpreview">${i('scan')}${photo(o)}</div><p class="copy">Der Demo-Scan nutzt ein Beispielbild. Wähle das erkannte Stück und prüfe die Ausgabe vor dem Buchen.</p><div class="form-grid mt"><label class="field wide">Beispielbild<select id="scan-select">${options([['lc-42','Lorcana · Elsa'],['lego-10295','LEGO · Porsche 911']],pick)}</select></label></div><div class="notice">${esc(title(o))} · ${esc(o.num)}</div><div class="detail-actions">${btn('scan-queue','Zur Prüfung ablegen','secondary','data-tool="prueffall.eroeffnen"')}${btn('receive','Treffer übernehmen','primary',`data-id="${pick}" data-tool="bestand.einbuchen"`)}</div>`)}
function caseDetail(id){const c=cases.find(k=>k.id===id);let choices=c.item==='lego-21318'&&c.type==='Preisvergleich'?[['verwerfen','Vergleich verwerfen'],['schaetzen','Eigene Schätzung hinterlegen']]:formGroups.includes(obj(c.item).cat)?[['Foil','Als Foil einbuchen'],['Normal','Als normale Karte einbuchen'],['verwerfen','Erfassung verwerfen']]:[['buchen','Exemplar einbuchen'],['verwerfen','Erfassung verwerfen']];
openSheet(c.type,`<div class="detail-top">${photo(obj(c.item))}<div><div class="obj-label">${i('queue')}${c.done?'Abgeschlossen':'Offen'}</div><h3>${esc(c.title)}</h3><div class="sub">${esc(obj(c.item).n)}</div></div></div><p class="copy mt">${esc(c.reason)}</p>${c.done?`<div class="notice">${esc(c.decision)} · ${esc(c.by||'Sascha')}</div><div class="detail-actions">${btn('reopen','Fall wieder öffnen','secondary',`data-id="${id}" data-tool="prueffall.oeffnen"`)}</div>`:`<form id="resolve" data-id="${id}"><label class="field mt">Entscheidung<select id="case-choice" name="choice">${options(choices,choices[0][0])}</select></label><label class="field mt" id="estimate" hidden>Schätzwert je Stück (€)<input type="number" name="estimate" min="0" step=".01"></label><label class="field mt">Begründung<input name="reason" placeholder="Optional"></label><div class="detail-actions">${btn('close','Später prüfen','quiet')}<button class="primary" data-tool="prueffall.entscheiden">Entscheidung übernehmen</button></div></form>`}`)}
function showInfo(){openSheet('Über diesen Entwurf',`<p class="copy">Durchsuche deinen Bestand, prüfe Vergleichspreise und ergänze fehlende Karten. Preise, Mengen, Kurven und Prüfungen sind Beispieldaten. Änderungen gelten bis zum Neuladen.</p><div class="notice">Der Marktwertverlauf zeigt einen simulierten Preisverlauf für die heutige Stückzahl. Käufe und Abgänge stehen im Verlauf des Stücks.</div><label class="switch mt"><input id="tools-toggle" type="checkbox" role="switch" ${showTools?'checked':''}>Geplante MCP-Werkzeuge anzeigen</label><p class="copy mt">Beispiel für den Chat: „Zeig mir fehlende legendäre Lorcana-Karten aus dem ersten Kapitel.“ Werkzeugnamen und Scan simulieren den späteren Ablauf.</p><h3 class="subheading">Katalog und Beispielbilder</h3><ul class="source-list"><li>Die Setfilter verwenden die deutschen Titelmotive und Setlogos von Disney / Ravensburger. <a href="https://disneylorcana.com/de/product-archive/" target="_blank" rel="noopener">Offizielles Produktarchiv</a>. Die Spielwertsymbole basieren auf <a href="https://github.com/glimmerdb/lorcana-icons" target="_blank" rel="noopener">Lorcana Icons</a>.</li><li>Deutscher Katalogstand vom 08.11.2026. Vorschaubilder stammen von Disney / Ravensburger. Weitere Katalogbilder laden bei Bedarf. <a href="https://lorcanajson.org/" target="_blank" rel="noopener">LorcanaJSON</a></li><li>LEGO-Produktfotos bei <a href="https://brickset.com/sets/10295-1" target="_blank" rel="noopener">Brickset</a>. Pokémon-Vorschau bei <a href="https://www.tcgdex.net/" target="_blank" rel="noopener">TCGdex</a>.</li><li>Nintendo Switch von Evan-Amos und Silver Eagle von der US Mint. <a href="https://commons.wikimedia.org/wiki/File:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg" target="_blank" rel="noopener">Konsolenfoto</a> · <a href="https://commons.wikimedia.org/wiki/File:2006_AESilver_Proof_Obv.png" target="_blank" rel="noopener">Münzfoto</a></li></ul>`)}


function reset(){filters[view]=baseFilter();if(view==='katalog')filters[view].cat='Lorcana';page=1;renderHead();if($('#sheet').open)dismiss()}
function rerender(){renderHead();if(activeDetail&&$('#sheet').open)details(activeDetail)}
function flipWish(id){const had=wishes.has(id);if(had)wishes.delete(id);else wishes.add(id);rerender();toast(had?'Von der Wunschliste entfernt.':'Auf der Wunschliste vorgemerkt.',()=>{if(had)wishes.add(id);else wishes.delete(id);rerender()})}
document.addEventListener('click',e=>{const el=e.target.closest('[data-action]');if(!el)return;const a=el.dataset.action,v=el.dataset.value,id=el.dataset.id;
switch(a){
case 'theme':{const dark=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=dark?'light':'dark';pref('theme',dark?'light':'dark');nav();break}
case 'remove-photo':{const old=customImages[id];delete customImages[id];rerender();toast('Katalogansicht wiederhergestellt.',()=>{customImages[id]=old;rerender()});break}case 'info':showInfo();break;case 'scan':scan();break;case 'close':dismiss();break;case 'queue':location.hash='pruefqueue';break;case 'catalog':location.hash='katalog';break;
case 'range':range=v;drawHero();break;case 'layout':pref('view-'+view,v);renderHead();break;case 'filters':showFilters();break;
case 'category':{const q=f().q;filters[view]={...baseFilter(),q,cat:v};page=1;renderHead();break}
case 'sort-menu':{const menu=$('#sort-menu');menu.hidden=!menu.hidden;el.setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden)menu.querySelector('[aria-pressed=true]')?.focus();break}
case 'sort-set':pref('sort-'+view,v);page=1;renderHead();$('[data-action=sort-menu]')?.focus();break;
case 'price-range':{const plot=el.closest('.record-prices');const form=el.closest('.record-form');if(plot&&form){plot.innerHTML=plotPrices(position(form.dataset.id),v);plot.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}break}
case 'filter-pick':pickFilter(el);break;case 'filter-reset':clearDraft();break;case 'edit-facts':editFacts(id);break;case 'edit-cancel':details(id);$('#sheet [data-action=edit-facts]')?.focus({preventScroll:true});break;case 'attack-add':$('#attack-fields').insertAdjacentHTML('beforeend',attackInputs());break;case 'attack-drop':el.closest('.attack-edit').remove();break;case 'clear-chip':f()[v]='';page=1;renderHead();break;case 'reset':reset();break;
case 'wish':flipWish(id);break;case 'next':case 'prev':page+=a==='next'?1:-1;renderItems();$('#workspace').scrollIntoView();break;
case 'review-tab':reviewTab=v;renderHead();break;case 'detail-tab':detailTab=v;details(id);break;
case 'receive':case 'dispose':case 'cost':transaction(id,a);break;
case 'back-detail':if(location.hash.endsWith('/'+id))details(id);else if(!location.hash.includes('/'))scan(scanItem);else dismiss();break;
case 'scan-queue':{let c=cases.find(x=>!x.done&&x.item===scanItem&&x.type==='Scan prüfen');if(!c){c={id:'p-'+(cases.length+1),item:scanItem,title:'Scan-Zuordnung bestätigen',type:'Scan prüfen',reason:'Das Beispielbild wurde zur Bestätigung abgelegt.',done:false};cases.push(c)}closeSheet();location.hash='pruefqueue/fall/'+c.id;break}
case 'reopen':{const c=cases.find(x=>x.id===id);c.done=false;reviewTab='offen';caseDetail(id);renderHead();break}
case 'undo':if(undoAction){const fn=undoAction;undoAction=null;fn();toast('Änderung zurückgenommen.')}break;
}});
document.addEventListener('input',e=>{if(e.target.id==='query'){f().q=e.target.value;page=1;renderItems()}});
document.addEventListener('change',e=>{const el=e.target;switch(el.id){
case 'own-photo':{const file=el.files?.[0],id=el.dataset.id,originalSpace=space,originalUser=sessionUser;if(!file)break;if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>12*1024*1024){toast('Bitte ein JPG-, PNG- oder WebP-Bild bis 12 MB auswählen.');break}const r=new FileReader();r.onload=()=>{if(space!==originalSpace||sessionUser!==originalUser||!writable())return;customImages[id]=r.result;rerender();toast('Eigenes Foto für die Demo übernommen.')};r.readAsDataURL(file);break}case 'sort':pref('sort-'+view,el.value);page=1;renderItems();break;case 'missing':f().missing=el.checked;page=1;renderItems();break;
case 'draft-missing':filterDraft.missing=el.checked;countFiltered();break;case 'scan-select':scan(el.value);break;case 'tools-toggle':showTools=el.checked;document.body.classList.toggle('tools-on',showTools);break;
case 'case-choice':$('#estimate').hidden=el.value!=='schaetzen';$('#estimate input').required=el.value==='schaetzen';break}
if(el.name==='reason'&&el.tagName==='SELECT'&&$('#sale-money'))$('#sale-money').hidden=el.value!=='Verkauf'});
function num(v){return v===''||v==null?null:Number(v)}
document.addEventListener('submit',e=>{e.preventDefault();const form=e.target,data=new FormData(form);if(submitAccount(form,data))return;if(form.id==='facts-form'){saveFacts(form,data);return}if(!writable()&&form.id!=='filter-form')return;
if(form.id==='filter-form'){Object.assign(f(),filterDraft);page=1;dismiss();renderHead();return}
if(form.id==='resolve'){const c=cases.find(x=>x.id===form.dataset.id);if(c.done)return;const choice=data.get('choice'),reason=data.get('reason')?.trim(),applied=c.applied;
if(applied&&applied!==choice){toast('Die frühere Buchung zuerst beim Stück berichtigen.');return}
if(!applied){if(choice==='schaetzen'){const h=holding[c.item];h.price=num(data.get('estimate'));if(h.buy==null&&h.entry==null)h.entry=h.price;obj(c.item).source='Manuelle Schätzung';recordPrice(h,obj(c.item).source);logEvent(c.item,'Schätzung bestätigt · '+eur(h.price));c.applied=choice}
else if(['Foil','Normal','buchen'].includes(choice)){const lot=addStock(c.item,1,choice==='buchen'?'Normal':choice,null);logEvent(lot,'Zuordnung im Prüffall bestätigt');c.applied=choice}}
c.done=true;c.decision=$('#case-choice').selectedOptions[0].textContent+(reason?' · '+reason:'');c.by=sessionUser.name+' · Demo-Oberfläche';reviewTab='erledigt';dismiss();renderHead();toast('Prüffall abgeschlossen.');return}
if(form.id!=='transaction')return;const kind=form.dataset.kind;let id=actionId;const h=position(id);let snapshot={...h};const qty=num(data.get('qty')), buy=num(data.get('buy'));let undo;
if(kind==='cost'){h.buy=buy;logEvent(id,buy===null?'Kaufpreis entfernt':'Kaufpreis ergänzt · '+eur(buy));undo=()=>{h.buy=snapshot.buy;logEvent(id,'Änderung des Kaufpreises zurückgenommen')}}
else if(kind==='dispose'){if(!Number.isInteger(qty)||qty<1||qty>h.qty)return;const reason=data.get('reason'),gross=num(data.get('gross')),fees=num(data.get('fees'));h.qty-=qty;let text=reason+' · '+qty+' abgegeben';if(reason==='Verkauf'){if(gross!=null)text+=' · Erlös '+eur(gross);if(fees!=null)text+=' · Gebühren '+eur(fees);if(gross!=null&&fees!=null){text+=' · Netto '+eur(gross-fees);if(base(h)!=null)text+=' · '+signed(gross-fees-qty*base(h))+' gegenüber '+(h.buy!=null?'Kauf':'Einbuchung')}}logEvent(id,text);undo=()=>{h.qty+=qty;logEvent(id,'Gegenbuchung · '+qty+' zurück im Bestand')}}
else{if(!Number.isInteger(qty)||qty<1)return;id=addStock(id,qty,data.get('finish')||h.finish||'Normal',buy,String(data.get('location')||'').trim());undo=()=>{holding[id].qty-=qty;logEvent(id,'Einbuchung zurückgenommen')}}
detailTab='history';activeDetail=id;if(location.hash!==`#${view}/objekt/${id}`)location.hash=`${view}/objekt/${id}`;else details(id);renderHead();toast(kind==='cost'?'Kaufpreis aktualisiert.':kind==='dispose'?'Abgang gebucht.':'Bestand eingebucht.',()=>{undo();rerender()})});
$('#sheet').addEventListener('cancel',e=>{e.preventDefault();dismiss()});$('#sheet').addEventListener('click',e=>{if(e.target===$('#sheet')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!$('#sheet').open&&!e.target.matches('input,select,textarea')){e.preventDefault();$('#query')?.focus()}if(e.ctrlKey&&e.key==='z'&&!$('#facts-form')&&undoAction&&!e.target.closest?.('input,textarea')){e.preventDefault();const fn=undoAction;undoAction=null;fn();toast('Änderung zurückgenommen.')}});
function viewport(){const w=window.innerWidth;$('#breakpoint').textContent='· '+(w<631?'Mobil':w<1000?'Tablet':'Desktop')}
const people=new Map([
 ['sascha',{id:'sascha',name:'Sascha',email:'sascha@example.test',pass:'tresor-demo-2026',last:'privat',keys:[{id:'beispiel-1',name:'Claude · Inventur',scope:'Lesen und verwalten',created:'2026-11-18',until:'2027-03-01',used:'02.12.2026'}]}],
 ['mira',{id:'mira',name:'Mira',email:'mira@example.test',pass:'tresor-demo-2026',last:'miras',keys:[]}]
]);
function shelf(id,name,roles,seed,wish=[],queue=[]){
  const articles=[...dataset,...catalogTemplate].map(o=>({...o}));
  const shelf={id,name,roles,stock:{},log:{},images:{},queue:structuredClone(queue),wishes:new Set(wish),objects:new Map(articles.map(o=>[o.id,o])),catalog:articles.filter(o=>o.cat==='Lorcana'),invites:[]};
  Object.entries(seed).forEach(([key,[qty,buy,entry,price]],idx)=>{
    shelf.stock[key]={qty,buy,entry,price,finish:key==='lc-42'?'Foil':'Normal',location:'',order:30-idx,prices:seedPrices(id,key,price,shelf.objects.get(key).source)};
    const owner=people.get(Object.keys(roles)[0]).name;
    shelf.log[key]=[{text:'Bestand eingebucht',actor:(idx%2?'Claude':'ChatGPT')+' · für '+owner,date:'12.01.2026'}];
  });
  return shelf;
}
const collections=new Map();
const personal=shelf('privat','Saschas Sammlung',{sascha:'Inhaber'},initial,['lc-207','lc-288'],initialCases);
Object.assign(personal.stock['lego-10295'],{location:'Vitrine',build:'Aufgebaut'});
Object.assign(personal.stock['lego-75640'],{location:'Keller',build:'Originalverpackt'});
Object.assign(personal.stock['lego-6769'],{location:'Kiste 12',build:'Zerlegt'});
collections.set(personal.id,personal);
collections.set('miras',shelf('miras','Miras Sammlung',{mira:'Inhaber'},{'lc-2':[1,null,4.2,5.1],'pikachu':[1,9,10,11]}));
collections.set('gemeinsam',shelf('gemeinsam','Gemeinsames Regal',{sascha:'Inhaber',mira:'Leserecht'},{'lc-21':[1,7,9,12]}));
let sessionUser=null, space=null, byId, catalog, holding,historyLog,customImages,cases,wishes;
let accountPage='',pendingInvite='',inviteSeq=0;
const day='2026-12-03';
const currentRole=()=>space?.roles[sessionUser?.id];
const writable=()=>Boolean(sessionUser&&currentRole()&&currentRole()!=='Leserecht');
function useShelf(chosen){
  if(!sessionUser||!chosen?.roles[sessionUser.id])return;
  space=chosen;sessionUser.last=chosen.id;
  ({objects:byId,catalog,stock:holding,log:historyLog,images:customImages,queue:cases,wishes}=chosen);
  clearTimeout(toastTimer);undoAction=null;$('#toast').hidden=true;activeDetail='';actionId='';lastOpener=null;detailTab='info';reviewTab='offen';page=1;
  for(const key of Object.keys(navItems))filters[key]=baseFilter();filters.katalog.cat='Lorcana';
}
function sessionMark(v){try{if(v===undefined)return sessionStorage.getItem('tresor-entwurf-konto');sessionStorage.setItem('tresor-entwurf-konto',v)}catch{}}
function enter(user){sessionUser=user;useShelf(collections.get(user.last));sessionMark(user.id);document.documentElement.dataset.theme=pref('theme')||document.documentElement.dataset.theme}
function signOut(){
  closeAccountMenu();closeSheet();clearTimeout(toastTimer);$('#toast').hidden=true;$('#toast').textContent='';$('#sheet-content').textContent='';$('#dialog-title').textContent='';
  undoAction=null;activeDetail='';lastOpener=null;sessionUser=null;space=null;sessionMark('abgemeldet');
  for(const id of ['hero','list-head','controls','results','account-menu','nav'])$('#'+id).replaceChildren();
  location.hash='anmelden';drawAccount('anmelden');
}
function navigate(hash){if(location.hash==='#'+hash)route();else location.hash=hash}
function closeAccountMenu(focus=false){$('#account-menu').hidden=true;$('#account-button').setAttribute('aria-expanded','false');if(focus)$('#account-button').focus()}
function accountNav(){const button=$('#account-button'),menu=$('#account-menu');
  button.innerHTML=i('user');button.title=sessionUser?'Konto von '+sessionUser.name:'Anmelden';
  if(!sessionUser){closeAccountMenu();return}
  button.setAttribute('aria-label','Kontomenü von '+sessionUser.name);
  const links=[['profil','user','Einstellungen'],['schluessel','key','Meine MCP-Schlüssel'],['sammlungen','members','Sammlungen & Mitglieder']];
  menu.innerHTML=`<div class="menu-person"><strong>${esc(sessionUser.name)}</strong><small>${esc(sessionUser.email)}</small></div>${links.map(([k,img,label])=>`<a href="#konto/${k}">${i(img)}${label}</a>`).join('')}<button data-account="logout">${i('logout')}Abmelden</button>`;
}
function accountRoute(v,kind){closeAccountMenu();document.body.classList.remove('login-screen');
  if(v==='einladung'){pendingInvite=kind||'';drawAccount('einladung');return true}
  if(!sessionUser||v==='anmelden'){drawAccount('anmelden');return true}
  if(v==='konto'){drawAccount(['profil','schluessel','sammlungen'].includes(kind)?kind:'profil');return true}
  accountPage='';$('#account-panel').hidden=true;$('#account-panel').replaceChildren();$('#workspace').hidden=false;$('#hero').hidden=false;$('#scan').hidden=!writable();$('#nav').hidden=false;return false;
}
function accButton(action,label,cls='secondary',attrs=''){return `<button type="button" class="${cls}" data-account="${action}" ${attrs}>${label}</button>`}
function drawAccount(which){
  closeSheet();document.body.classList.toggle('login-screen',which==='anmelden');accountPage=which;nav();accountNav();$('#nav').hidden=!sessionUser;$('#scan').hidden=true;$('#workspace').hidden=true;$('#hero').hidden=true;$('#crumb').hidden=true;
  const panel=$('#account-panel');panel.hidden=false;
  const title=({profil:'Einstellungen',schluessel:'Meine MCP-Schlüssel',sammlungen:'Sammlungen & Mitglieder',anmelden:'Anmelden',einladung:'Einladung'})[which];$('#page-title').textContent=title;document.title='Tresor · '+title;
  const backlink=sessionUser?'<a class="back-to" href="#sammlung">← Zur Sammlung</a>':'';
  if(which==='anmelden'){panel.innerHTML=`<div class="account-card login-card"><h1>Bei Tresor anmelden</h1><p class="copy">Wähle zum Ausprobieren ein Demo-Konto.</p><div class="demo-identities">${[...people.values()].filter(p=>p.id==='sascha'||p.id==='mira').map(p=>accButton('fill-login',i('user')+esc(p.name),'secondary',`data-id="${p.id}"`)).join('')}</div><form id="login-form" class="account-form"><label class="field">E-Mail<input type="email" name="email" required autocomplete="off"></label><label class="field">Demo-Passwort<input type="password" name="password" required autocomplete="off"></label><p class="form-error" role="alert"></p><button class="primary">Anmelden</button></form></div>`;return}
  if(which==='einladung'){const pair=lookupInvite(pendingInvite);
    if(!pair||pair.inv.used||pair.inv.revoked){panel.innerHTML=`<p class="notice">Diese Demo-Einladung ist ungültig oder bereits verbraucht.</p>${backlink||'<a href="#anmelden">Zur Anmeldung</a>'}`;return}
    const {target,inv}=pair;panel.innerHTML=`<div class="account-card"><div class="eyebrow">Einladung zur Sammlung</div><h2>${esc(target.name)}</h2><p class="copy">Deine Rolle nach Annahme: ${esc(inv.role)}. Dieser Link gilt innerhalb dieser Vorschau.</p><form id="invite-accept" class="account-form"><label class="field">Anzeigename<input name="name" required maxlength="45"></label><label class="field">E-Mail<input name="email" type="email" required autocomplete="off"></label><label class="field">Demo-Passwort<input name="password" type="password" minlength="12" required autocomplete="off" placeholder="Mindestens 12 Zeichen"></label><p class="copy">Ein bestehendes Demo-Konto verwendet sein bisheriges Passwort.</p><p class="form-error" role="alert"></p><button class="primary">Einladung annehmen</button></form></div>${backlink}`;return}
  if(which==='profil'){panel.innerHTML=`${backlink}<div class="account-card"><h2>Persönliches Profil</h2><form id="profile-form" class="account-form"><label class="field">Anzeigename<input name="name" value="${esc(sessionUser.name)}" required maxlength="45"></label><label class="field">E-Mail<input type="email" name="email" required value="${esc(sessionUser.email)}"></label><p class="form-error" role="alert"></p><button class="primary">Profil speichern</button></form></div>${passwordSettings()}`;return}
  if(which==='schluessel'){const keys=sessionUser.keys;
    panel.innerHTML=`${backlink}<div class="account-card"><div class="section-row"><div><h2>Persönliche Zugänge</h2><p class="copy">Jeder Schlüssel gehört ${esc(sessionUser.name)}. Seine Rechte gelten innerhalb der jeweiligen Sammlungsrolle.</p></div>${accButton('key-new',i('dot')+'Schlüssel erstellen','primary')}</div>${keys.length?keys.map(k=>`<div class="key-row"><div>${i('key')} <strong>${esc(k.name)}</strong><p class="sub">${esc(k.scope)} · Erstellt ${formatDay(k.created)} · ${k.until?'Gültig bis '+formatDay(k.until):'Ohne Ablauf'}</p><p class="sub">Zuletzt verwendet: ${esc(k.used||'Noch nie')}</p></div>${accButton('key-revoke','Widerrufen','secondary',`data-id="${esc(k.id)}"`)}</div>`).join(''):'<p class="notice">Du hast noch keinen MCP-Schlüssel erstellt.</p>'}</div>`;return}
  const accessible=[...collections.values()].filter(c=>c.roles[sessionUser.id]);
  panel.innerHTML=`${backlink}<div class="account-card"><h2>Meine Sammlungen</h2>${accessible.map(c=>`<div class="key-row"><div><strong>${esc(c.name)}</strong><div class="sub">${esc(c.roles[sessionUser.id])}</div></div>${space===c?'<b class="compact-note">'+i('check')+' Aktiv</b>':accButton('shelf-select','Auswählen','secondary',`data-id="${c.id}"`)}</div>`).join('')}</div><div class="account-card"><div class="section-row"><div><h2>${esc(space.name)}</h2><p class="copy">Mitglieder und Rollen</p></div>${currentRole()==='Inhaber'?accButton('invite-new',i('members')+'Person einladen'):''}</div>${Object.entries(space.roles).map(([id,r])=>`<div class="key-row"><b>${esc(people.get(id).name)}</b><span>${esc(r)}</span></div>`).join('')}${currentRole()==='Inhaber'?space.invites.filter(inv=>!inv.used&&!inv.revoked).map(inv=>`<div class="key-row"><div><b>Offene Einladung</b><div class="sub">${esc(inv.role)}</div></div><a href="#einladung/${inv.id}">Öffnen</a>${accButton('invite-revoke','Zurückziehen','quiet',`data-id="${inv.id}"`)}</div>`).join(''):''}</div>`;
}
function lookupInvite(id){for(const target of collections.values()){const inv=target.invites.find(i=>i.id===id);if(inv)return {target,inv}}}
function formatDay(iso){if(!iso)return '–';return iso.slice(0,10).split('-').reverse().join('.')}
function updatePanel(){drawAccount(accountPage);closeAccountMenu()}
function formError(form,msg){const el=form.querySelector('.form-error');if(el)el.textContent=msg}
function openKeys(){openSheet('MCP-Schlüssel erstellen',`<form class="account-form" id="key-form"><label class="field">Bezeichnung<input name="name" maxlength="60" required placeholder="z. B. Claude am Laptop"></label><label class="field">Berechtigung<select name="scope"><option>Nur lesen</option><option>Lesen und verwalten</option></select></label><label class="field">Gültigkeit<select name="days"><option value="90">90 Tage</option><option value="30">30 Tage</option><option value="365">Ein Jahr</option><option value="">Ohne Ablauf</option></select></label><p class="form-error" role="alert"></p><div class="detail-actions">${accButton('panel-close','Abbrechen','quiet')}<button class="primary">Schlüssel erstellen</button></div></form>`)}
document.addEventListener('click',event=>{
  const trigger=event.target.closest('#account-button');if(trigger){if(!sessionUser){navigate('anmelden');return}const open=$('#account-menu').hidden;$('#account-menu').hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open)$('#account-menu a')?.focus();return}
  if(!event.target.closest('.account-anchor')||event.target.closest('#account-menu a'))closeAccountMenu();
  const el=event.target.closest('[data-account]');if(!el)return;const act=el.dataset.account,id=el.dataset.id;
  if(act==='logout'){signOut();return}
  if(act==='fill-login'){const p=people.get(id);const form=$('#login-form');form.elements.email.value=p.email;form.elements.password.value=p.pass==='tresor-demo-2026'?'tresor-demo-2026':'';(form.elements.password.value?form.querySelector('button'):form.elements.password).focus();return}
  if(!sessionUser)return;
  if(act==='shelf-select'){useShelf(collections.get(id));updatePanel();toast('Aktive Sammlung gewechselt.')}
  if(act==='key-new')openKeys();
  if(act==='panel-close')closeSheet();
  if(act==='key-revoke'){const key=sessionUser.keys.find(k=>k.id===id);if(key)openSheet('Schlüssel widerrufen',`<p>Der Zugang „${esc(key.name)}“ endet sofort.</p><div class="detail-actions">${accButton('panel-close','Abbrechen','quiet')}${accButton('key-confirm','Schlüssel widerrufen','primary',`data-id="${esc(id)}"`)}</div>`)}
  if(act==='key-confirm'){sessionUser.keys=sessionUser.keys.filter(k=>k.id!==id);updatePanel();toast('Persönlicher Schlüssel widerrufen.')}
  if(act==='key-copy'){const field=$('#once-key');field.select();navigator.clipboard?.writeText(field.value).then(()=>toast('Demo-Schlüssel kopiert.'),()=>toast('Schlüssel ist zum Kopieren markiert.'));if(!navigator.clipboard)toast('Schlüssel ist zum Kopieren markiert.')}
  if(act==='invite-new'&&currentRole()==='Inhaber')openSheet('Person einladen',`<form class="account-form" id="invite-create"><p class="copy">Einmaliger Demo-Link für ${esc(space.name)}.</p><label class="field">Rolle<select name="role"><option>Mitglied</option><option>Leserecht</option></select></label><div class="detail-actions">${accButton('panel-close','Abbrechen','quiet')}<button class="primary">Einladung erstellen</button></div></form>`);
  if(act==='invite-revoke'&&currentRole()==='Inhaber'){const inv=space.invites.find(i=>i.id===id);if(inv)inv.revoked=true;updatePanel()}
});
document.addEventListener('click',e=>{if(!e.target.closest('.sort-wrap')&&$('#sort-menu')){ $('#sort-menu').hidden=true;$('[data-action=sort-menu]')?.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sort-menu')&&!$('#sort-menu').hidden){$('#sort-menu').hidden=true;const b=$('[data-action=sort-menu]');b.setAttribute('aria-expanded','false');b.focus()}if(e.key==='Escape'&&!$('#account-menu').hidden){closeAccountMenu(true);e.preventDefault()}});
function passwordSettings(){
 return `<div class="account-card"><details class="pass-settings"><summary>Passwort ändern</summary><form id="password-form" class="account-form"><label class="field">Aktuelles Passwort<input type="password" name="current" required autocomplete="current-password"></label><label class="field">Neues Passwort<input type="password" name="next" required minlength="12" autocomplete="new-password" aria-describedby="pass-hint"></label><label class="field">Neues Passwort wiederholen<input type="password" name="repeat" required autocomplete="new-password"></label><small class="sub" id="pass-hint">Verwende ein Demo-Passwort mit mindestens 12 Zeichen. Es gilt bis zum Neuladen.</small><p class="form-error" role="alert"></p><button class="primary">Passwort speichern</button></form></details></div>`;
}
function submitAccount(form,data){
  const value=k=>String(data.get(k)||'').trim();
  if(form.id==='login-form'){const user=[...people.values()].find(p=>p.email.toLowerCase()===value('email').toLowerCase()&&p.pass===data.get('password'));if(!user){formError(form,'E-Mail und Demo-Passwort passen nicht zusammen.');return true}enter(user);navigate('sammlung');return true}
  if(form.id==='invite-accept'){const pair=lookupInvite(pendingInvite);if(!pair||pair.inv.used||pair.inv.revoked){drawAccount('einladung');return true}
    let user=[...people.values()].find(p=>p.email.toLowerCase()===value('email').toLowerCase());
    if(user&&user.pass!==data.get('password')){formError(form,'Bitte das Passwort des vorhandenen Demo-Kontos eingeben.');return true}
    if(user&&pair.target.roles[user.id]){formError(form,'Dieses Konto ist bereits Mitglied.');return true}
    if(!user){user={id:'gast-'+(++inviteSeq),name:value('name'),email:value('email'),pass:data.get('password'),keys:[]};people.set(user.id,user)}
    pair.inv.used=true;pair.target.roles[user.id]=pair.inv.role;user.last=pair.target.id;enter(user);pendingInvite='';navigate('sammlung');return true}
  if(!sessionUser)return true;
  if(form.id==='password-form'){
    const current=data.get('current'),next=data.get('next'),repeat=data.get('repeat');
    let message='',field;
    if(current!==sessionUser.pass){message='Das aktuelle Passwort stimmt nicht.';field='current'}
    else if([...next].length<12||new TextEncoder().encode(next).length>72){message='Wähle mindestens 12 Zeichen und höchstens 72 UTF-8-Bytes.';field='next'}
    else if(next===current){message='Wähle ein neues Passwort.';field='next'}
    else if(next!==repeat){message='Die neuen Passwörter stimmen nicht überein.';field='repeat'}
    if(message){formError(form,message);form.elements[field].focus();return true}
    sessionUser.pass=next;form.reset();updatePanel();toast('Passwort geändert. Es gilt für die nächste Demo-Anmeldung.');return true;
  }
  if(form.id==='profile-form'){if(!value('name')||[...people.values()].some(p=>p!==sessionUser&&p.email.toLowerCase()===value('email').toLowerCase())){formError(form,'Bitte Namen und eine freie E-Mail angeben.');return true}sessionUser.name=value('name');sessionUser.email=value('email');updatePanel();toast('Profil gespeichert.');return true}
  if(form.id==='key-form'){const name=value('name');if(!name||sessionUser.keys.some(k=>k.name.toLowerCase()===name.toLowerCase())){formError(form,'Bitte eine eindeutige Bezeichnung wählen.');return true}
    const bytes=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');const lifespan=value('days');const until=lifespan?new Date(Date.parse(day)+Number(lifespan)*86400000).toISOString().slice(0,10):null;
    sessionUser.keys.push({id:'k-'+(++inviteSeq),name,scope:value('scope'),created:day,until,used:''});drawAccount('schluessel');openSheet('Einmalig sichtbarer Demo-Schlüssel',`<p class="copy">Kopiere den Beispielschlüssel für „${esc(name)}“. Nach dem Schließen bleibt nur sein Listeneintrag sichtbar.</p><label class="field mt">Demo-Schlüssel<input readonly id="once-key" value="DEMO-TRESOR-${bytes}" spellcheck="false"></label><div class="detail-actions">${accButton('key-copy',i('copy')+'Kopieren')}${accButton('panel-close','Fertig','primary')}</div>`);return true}
  if(form.id==='invite-create'){if(currentRole()==='Inhaber'){space.invites.push({id:'demo-'+(++inviteSeq),role:value('role'),used:false,revoked:false});updatePanel();toast('Einmalige Einladung erstellt.')}return true}
  return false;
}
Object.assign(icons,{
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2',
 members:'M14 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0 M3 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M17 5a4 4 0 0 1 0 7 M19 14a5 5 0 0 1 3 5',
 key:'M14 5a5 5 0 1 1 0 8l-7 7H3v-4l7-7a5 5 0 0 1 4-4z M17 8h.1',
 logout:'M10 4H4v16h6 M9 12h12 M16 7l5 5-5 5',copy:'M8 8h13v13H8z M16 5V3H3v13h2',
 sword:'M4 20l5-5 M5 12l7 7 M8 14l9-10 4-1-1 5-10 9',shield:'M12 2l8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5z',
 ink:'M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13z M8 15a4 4 0 0 0 4 4',lore:'M12 2l2.2 6.7L21 11l-6.8 2.3L12 20l-2.2-6.7L3 11l6.8-2.3z',
 statcost:'M7 3h10l5 9-5 9H7l-5-9z',star:'M12 3l2.5 5.2 5.8.8-4.2 4.1 1 5.9-5.1-2.8-5.1 2.8 1-5.9L3.7 9l5.8-.8z',bolt:'M13 2 4 14h7l-1 8 10-13h-7z',hp:'M3 12h5l2-6 4 12 2-6h5',
 effect:'M4 20l9-9 M3 15l6 6 M16 2v5 M13.5 4.5h5 M19 10v4 M17 12h4',pin:'M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0z M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',diamond:'M12 3l8 9-8 9-8-9z',circle:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0',fist:'M5 10V7l3-1 2-2 2 1 3-2 2 2 3 1v7l-3 5H9l-5-5v-3z',foot:'M5 15l3-2V6l4-2v7l4 4 5 1v4H4z',flag:'M5 22V3h14l-2 4 2 4H5'
});
const iconsForType={Elektro:'bolt',Kampf:'fist',Farblos:'star',Wasser:'ink',Pflanze:'lore',Feuer:'effect',Psycho:'diamond'};
const inkColors={Amethyst:'#7855a2',Smaragd:'#317856',Rubin:'#a53d4a',Saphir:'#3465a2',Bernstein:'#977124',Stahl:'#66717a'};
function statIcon(icon){const file=({lcAttack:'strength',lcDefense:'defense',lcLore:'pip',lcCost:'cost',lcInk:'inkpot'})[icon];return file?`<img alt="" class="game-glyph" src="_tresor/zeichen/${file}.svg">`:i(icon)}

function rarityIcon(o){if(o.cat==='Pokémon')return o.rar==='Häufig'?'circle':o.rar==='Nicht so häufig'?'diamond':'star';return ({Gewöhnlich:'circle',Ungewöhnlich:'diamond',Selten:'star',Legendär:'statcost',Episch:'lore',Verzaubert:'effect'})[o.rar]||'diamond'}

function editField(name,label,value,opt={}){
  const {type='text',required=false,choices=null,min,step,wide=false,placeholder=''}=opt;let input;
  if(choices)input=`<select name="${name}">${options(choices.map(v=>[v,v||'Offen']),String(value??''))}</select>`;
  else if(type==='textarea')input=`<textarea name="${name}" rows="3" maxlength="4000">${esc(value)}</textarea>`;
  else input=`<input type="${type}" name="${name}" value="${esc(value)}" ${required?'required':''} ${min==null?'':`min="${min}"`} ${step?`step="${step}"`:''} maxlength="250" placeholder="${esc(placeholder)}">`;
  return `<label class="field ${wide?'wide':''}">${esc(label)}${input}</label>`;
}
const integer={type:'number',step:1,min:0},money={type:'number',step:'.01',min:0};
function attackInputs(a={}){return `<details class="attack-edit" name="attack-editor" ${a.name?'':'open'}><summary>${esc(a.name||'Neue Attacke')}${a.damage==null?'':' · '+esc(a.damage)+' Schaden'}</summary><div class="form-grid">${editField('attackName','Name',a.name,{required:true})}${editField('attackDamage','Schaden',a.damage??'')}${editField('attackCost','Energiekosten (mit Komma)',(a.cost||[]).join(', '),{wide:true})}${editField('attackEffect','Effekt',a.effect,{type:'textarea',wide:true})}</div>${btn('attack-drop','Attacke entfernen','quiet')}</details>`}
function seedPrices(collection,id,price,source){
  if(price==null)return [];
  const dates=['2026-06-03','2026-07-07','2026-08-14','2026-09-10','2026-10-12','2026-11-03','2026-11-18','2026-12-03'];
  const samples={
    'lc-42':[12.40,13.85,13.20,15.10,16.60,17.90,17.45],
    'lego-10295':[169.90,176.50,172.00,187.20,194.90,203.50,209.00],
    'silver-eagle':[25.0,26.8,29.4,28.6,30.2,32.1,31.9],
    'switch':[217.0,210.4,199.0,203.0,188.4,184.9,180.0],
    'pikachu':[9.80,9.40,11.50,10.20,12.40,12.00,13.10],
    'lc-21':[10.50,11.10,12.80,12.10,13.40,15.20,15.55],
    'lc-2':[5.2,5.1,6.1,5.8,6.6,7.3,7.1],
    'lego-75640':[259,264,248,255,262,258,263],
    'lego-6769':[185,182,193,195,188,205,209]
  };
  if(collection!=='privat'||!samples[id])return [{date:dates.at(-1),price,source}];
  return [...samples[id],price].map((p,j)=>({date:dates[j],price:p,source}));
}
function recordPrice(h,source){
  const values=h.prices??=[];const current={date:day,price:h.price,source};
  if(values.at(-1)?.date===day)values[values.length-1]=current;
  else values.push(current);
}
const chartRanges=[['1M','1 Monat',1],['3M','3 Monate',3],['Alle','Alle Daten',null]];
function plotPrices(h,range='Alle'){
  const history=h.prices||[];
  const cutoff=new Date(day+'T00:00:00Z'),months=chartRanges.find(r=>r[0]===range)?.[2];
  if(months)cutoff.setUTCMonth(cutoff.getUTCMonth()-months);
  const values=history.filter(p=>!months||p.date>=cutoff.toISOString().slice(0,10));
  const points=values.filter(p=>p.price!=null);
  const head=`<div class="price-heading"><div><h3>Preisverlauf</h3><span class="sub">Stückwert in Euro · Beispieldaten</span></div>${history.length>1?`<div class="price-period" aria-label="Zeitraum">${chartRanges.map(([key,name])=>btn('price-range',key,'',`data-value="${key}" aria-label="${name}" aria-pressed="${key===range}"`)).join('')}</div>`:''}</div>`;
  if(!points.length)return head+`<div class="price-empty">${i('trend')}<p>${history.length?'Keine Bewertung in diesem Zeitraum.':'Noch keine Preisbeobachtung für diese Position.'}</p></div>`;
  const firstTime=Date.parse(values[0].date),lastTime=Date.parse(values.at(-1).date);
  const lo=Math.min(...points.map(p=>p.price)),hi=Math.max(...points.map(p=>p.price));
  const pad=Math.max((hi-lo)*.15,hi*.015,.05);
  const min=Math.max(0,lo-pad),max=hi+pad;
  const x=p=>lastTime===firstTime?50:3+94*(Date.parse(p.date)-firstTime)/(lastTime-firstTime);
  const y=p=>7+86*(max-p.price)/(max-min);
  let lines=[],line=[];
  for(const p of values){if(p.price==null){if(line.length)lines.push(line);line=[]}else line.push(`${x(p).toFixed(3)},${y(p).toFixed(3)}`)}
  if(line.length)lines.push(line);
  const last=points.at(-1),shortDate=d=>formatDay(d).slice(0,5);
  const axis=[max,(min+max)/2,min].map(n=>`<span>${eur(n)}</span>`).join('');
  return head+`<div class="plot-reading" aria-live="polite"><strong>${eur(last.price)}</strong><span>${formatDay(last.date)} · ${esc(last.source||'Beobachtung')}</span></div><div class="history-graph"><div class="plot-scale">${axis}</div><div class="plot-canvas"><svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Stückpreis von ${eur(points[0].price)} am ${formatDay(points[0].date)} bis ${eur(last.price)} am ${formatDay(last.date)}">${[7,50,93].map(v=>`<path d="M0 ${v}h100" class="plot-grid"/>`).join('')}${lines.map(l=>`<polyline points="${l.join(' ')}" class="plot-trace"/>`).join('')}</svg>${points.map(p=>`<button class="plot-point" type="button" style="left:${x(p)}%;top:${y(p)}%" data-price="${p.price}" data-date="${p.date}" data-source="${esc(p.source||'Beobachtung')}" aria-label="${formatDay(p.date)}, ${eur(p.price)}"></button>`).join('')}</div></div><div class="plot-dates">${values.length===1?`<span>${formatDay(last.date)}</span>`:`<span>${shortDate(values[0].date)}</span><span>${formatDay(values.at(-1).date)}</span>`}</div>${points.length===1?'<p class="sub">Bisher eine Preisbeobachtung.</p>':''}`;
}
function readPlotPoint(target){
 const point=target.closest?.('.plot-point');if(!point)return;
 const output=point.closest('.record-prices').querySelector('.plot-reading');
 output.querySelector('strong').textContent=eur(Number(point.dataset.price));
 output.querySelector('span').textContent=formatDay(point.dataset.date)+' · '+point.dataset.source;
}
document.addEventListener('click',e=>readPlotPoint(e.target));document.addEventListener('focusin',e=>readPlotPoint(e.target));document.addEventListener('pointerover',e=>readPlotPoint(e.target));
const detailFields={
  n:['Bezeichnung',{required:true}],num:['Katalognummer'],set:['Set / Reihe'],lang:['Sprache'],finish:['Finish',{choices:['Normal','Foil']}],cond:['Zustand'],location:['Lagerort (optional)',{placeholder:'Vitrine, Keller, Kiste …'}],build:['Bauzustand',{choices:['','Aufgebaut','Originalverpackt','Zerlegt','Teilweise aufgebaut']}],qty:['Bestand',{...integer,min:1,required:true}],
  pieces:['Teilezahl',{...integer,min:1}],rrp:['UVP Deutschland (€)',money],released:['Release'],eol:['EOL-Status',{choices:['Unbekannt','Letzte Gelegenheit','Angekündigt','Eingestellt']}],endDate:['EOL-Datum',{type:'date'}],
  hp:['Kraftpunkte',integer],stage:['Entwicklungsstufe'],weak:['Schwäche'],resist:['Resistenz'],retreat:['Rückzugskosten',integer],col:['Tintenfarbe'],cost:['Tintenkosten',integer],strength:['Stärke · Angriff',integer],willpower:['Willenskraft · Verteidigung',integer],lore:['Legendenwert',integer],moveCost:['Bewegungskosten',integer],rar:['Seltenheit'],type:['Kartentyp'],inkwell:['Einfärbbar',{choices:['','Ja','Nein']}],text:['Karteneffekt',{type:'textarea'}],note:['Notiz',{type:'textarea'}],
  buy:['Kaufpreis je Stück (€)',money],entry:['Erster Einbuchpreis (€)',money],price:['Aktueller Stückwert (€)',money],source:['Bewertungsquelle']
};
const positionFields=['qty','finish','location','build','price','buy','entry'];
function fieldValue(key,o,h){return positionFields.includes(key)?h[key]:o[key]}
function slot(key,o,h,config={}){
  const [label]=detailFields[key];const value=fieldValue(key,o,h);const {display=value,icon,optional=false,wide=false,caption=label}=config;
  return `<div class="record-slot ${wide?'slot-wide':''} ${optional&&(value==null||value==='')?'slot-empty':''}" data-slot="${key}"><div class="slot-read">${icon?statIcon(icon):''}<div><small>${esc(caption)}</small><strong>${esc(display??'Offen')}</strong></div></div></div>`;
}
function metadata(o,h){
  const owns=h.qty>0,cards=formGroups.includes(o.cat);
  const fields=[owns?slot('qty',o,h,{display:h.qty+' Exemplare'}):'<div class="record-slot"><small>Bestand</small><strong>Fehlt im Bestand</strong></div>', owns?slot('cond',o,h):'',owns?slot('location',o,h,{display:h.location||'Nicht angegeben',caption:'Lagerort'}):'',owns&&o.cat==='LEGO'?slot('build',o,h,{display:h.build||'Nicht angegeben'}):'',slot('set',o,h),slot('num',o,h),cards?slot('lang',o,h):'',owns&&cards?slot('finish',o,h):''];
  const cardEffect=detailTab==='info'&&o.cat==='Pokémon'?slot('text',o,h,{optional:true,wide:true}):'';
  return `<aside class="record-meta"><h3>Bestandsangaben</h3><div class="meta-grid">${fields.join('')}</div>${cardEffect}${slot('note',o,h,{optional:true,wide:true})}</aside>`;
}
function gameSection(o,h){
  const st=(key,icon,value,optional=false)=>slot(key,o,h,{icon,display:value,optional});
  const lor=o.cat==='Lorcana';let cells;
  if(lor){cells=[st('strength','lcAttack',o.strength,true),st('willpower','lcDefense',o.willpower,true),st('lore','lcLore',o.lore,true),st('cost','lcCost',o.cost),st('col','ink',o.col),st('rar',rarityIcon(o),o.rar),st('type','cards',o.type),st('inkwell','lcInk',o.inkwell==null?'Offen':o.inkwell?'Ja':'Nein',true),st('moveCost','foot',o.moveCost,true)]}
  else{cells=[st('hp','hp',o.hp!=null?o.hp+' KP':'Offen'),st('type',iconsForType[o.type]||'diamond',o.type),st('rar',rarityIcon(o),o.rar),st('stage','layers',o.stage),st('weak','shield',o.weak),st('resist','shield',o.resist||'Keine'),st('retreat','foot',o.retreat)]}
  const attacks=lor?'':`<div class="attacks-inline"><div class="attack-read">${(o.attacks||[]).map(a=>`<div class="attack"><div><strong>${i('sword')} ${esc(a.name)}</strong><b>${esc(a.damage??'–')} Schaden</b></div><p class="sub">${(a.cost||[]).map(t=>`${i(iconsForType[t]||'diamond')} ${esc(t)}`).join(' + ')}</p>${a.effect?`<p class="copy">${esc(a.effect)}</p>`:''}</div>`).join('')}</div></div>`;
  return `<h3>Spielwerte</h3><div class="game-cells">${cells.join('')}</div>${attacks}${lor?slot('text',o,h,{optional:true,wide:true}):''}`;
}
function legoSection(o,h){const cents=o.pieces>0&&o.rrp!=null?amount(o.rrp*100/o.pieces)+' ct':'Offen';
  return `<h3>Setdaten</h3><div class="lego-cells">${slot('pieces',o,h,{icon:'lego',display:o.pieces?.toLocaleString('de-DE')})}${slot('rrp',o,h,{caption:'UVP Deutschland',icon:'coin',display:eur(o.rrp)})}<div class="record-slot"><div class="slot-read">${i('lego')}<div><small>Preis je Teil (UVP)</small><strong>${cents}</strong></div></div></div>${slot('released',o,h)}${slot('eol',o,h)}${slot('endDate',o,h,{display:o.endDate?formatDay(o.endDate):'Unbekannt'})}</div>`;
}
function photoControl(id,h){
 if(!h.qty||!writable())return '';
 return `<div class="record-photo-actions"><label class="quiet upload">${i('camera')} Foto auswählen<input type="file" id="own-photo" accept="image/png,image/jpeg,image/webp" data-id="${esc(id)}"></label>${customImages[id]?btn('remove-photo','Foto entfernen','quiet',`data-id="${esc(id)}"`):''}</div>`;
}
function valuemeta(o,h){
 const cost=base(h), rows=[
   slot('price',o,h,{caption:'Aktueller Stückwert',display:eur(h.price)}),
   `<div class="record-slot"><small>Bestandswert</small><strong>${h.qty&&h.price!=null?eur(h.qty*h.price):'–'}</strong></div>`,
   slot('buy',o,h,{caption:'Kaufpreis je Stück',display:h.buy==null?'Nicht angegeben':eur(h.buy)}),slot('entry',o,h,{caption:'Erster Einbuchpreis',display:eur(h.entry)}),
   `<div class="record-slot"><small>Vergleichsbasis</small><strong>${h.buy!=null?'Kaufpreis':h.entry!=null?'Einbuchpreis':'Offen'}</strong></div>`,
   `<div class="record-slot"><small>Änderung je Stück</small><strong>${cost!=null&&h.price!=null?signed(h.price-cost):'Offen'}</strong></div>`,
   slot('source',o,h,{display:h.price==null?'Vergleich ausstehend':o.source,wide:true})];
 return `<aside class="record-meta"><h3>Bewertungsangaben</h3><div class="meta-grid">${rows.join('')}</div></aside>`;
}
function recordHistory(id){const log=historyLog[id]||[];return `<h3>Buchungen und Korrekturen</h3>${log.length?log.map(l=>`<div class="history-row"><div><b>${esc(l.text)}</b><span>${esc(l.actor)}</span></div><span>${esc(l.date)}</span></div>`).join(''):'<p class="copy">Für diese Ausgabe gibt es noch keine Buchungen.</p>'}`}
function details(id){
 const o=obj(id),h=position(id),info=detailTab==='info',prices=detailTab==='price';
 const left=`<div class="record-image">${photo(o)}<span class="obj-label">${i(groups[o.cat])}${esc(o.cat)}</span>${photoControl(id,h)}${o.factSource?`<a class="source" href="${esc(o.factSource)}" target="_blank" rel="noopener">${esc(o.factLabel||'Katalogquelle')}</a>`:''}${showTools?`<code class="agentref">tresor://objekt/${esc(id)}</code>`:''}</div>`;
 const previousForm=$('#sheet .record-form');const chartRange=previousForm?.dataset.id===id?previousForm.querySelector('.price-period [aria-pressed=true]')?.dataset.value:undefined;
 const main=info?(formGroups.includes(o.cat)?gameSection(o,h):o.cat==='LEGO'?legoSection(o,h):''):prices?`<div class="record-prices">${plotPrices(h,chartRange)}</div>`:recordHistory(id);
 const facts=main?`<section class="record-main">${main}</section>`:'';
 const tabs=[['info','Übersicht'],['price','Bewertung'],['history','Verlauf']];
 const attr=`data-id="${esc(id)}"`;
 const toolbar=`<div class="record-bar"><div class="tabbar" aria-label="Objektansichten">${tabs.map(([k,t])=>btn('detail-tab',t,'',`${attr} data-value="${k}" aria-pressed="${k===detailTab}"`)).join('')}</div>${writable()&&(info||(prices&&h.qty))?btn('edit-facts',i('pen')+' Bearbeiten','quiet',attr+' data-tool="bestand.korrigieren"'):''}</div>`;
 openSheet(title(o),`${toolbar}<form class="record-form" data-id="${esc(id)}" data-mode="${detailTab}"><div class="record-layout">${left}${facts}${prices?valuemeta(o,h):metadata(o,h)}</div><div class="record-footer"><div class="normal-actions">${btn('wish',wishes.has(id)?'Wunsch entfernen':'Vormerken','quiet',attr+' data-tool="wunsch.setzen"')}${h.qty?btn('dispose','Abgang buchen','secondary',attr+' data-tool="bestand.abgang"'):''}${btn('receive','Einbuchen','primary',attr+' data-tool="bestand.einbuchen"')}</div><div class="edit-actions" hidden>${btn('edit-cancel','Abbrechen','secondary',attr)}<button type="submit" class="primary">Änderungen speichern</button></div></div></form>`);
 $('#sheet').classList.add('record-sheet');
}
function editFacts(id){
 const form=$('#sheet .record-form');if(!writable()||!form||form.dataset.id!==id||form.id==='facts-form')return;
 const o=obj(id),h=position(id);form.id='facts-form';const info=form.dataset.mode==='info';
 if(!info&&(!h.qty||form.dataset.mode!=='price'))return;
 const shell=$('#sheet');shell.classList.add('editing-record');
 for(const el of form.querySelectorAll('[data-slot]')){
   const key=el.dataset.slot,[label,opts]=detailFields[key];
   const raw=fieldValue(key,o,h);const val=key==='inkwell'?(raw==null?'':raw?'Ja':'Nein'):raw;
   el.insertAdjacentHTML('beforeend',editField(key,label,val,opts));
 }
 if(info){const heading=$('#dialog-title');heading.innerHTML=`<label class="field title-editor"><span>Bezeichnung</span><input aria-label="Bezeichnung" form="facts-form" name="n" required maxlength="250" value="${esc(o.n)}"></label>`}
 const attacks=form.querySelector('.attacks-inline');if(attacks)attacks.insertAdjacentHTML('beforeend',`<div id="attack-fields">${(o.attacks||[]).map(attackInputs).join('')}</div>${btn('attack-add','Attacke ergänzen','secondary')}`);
 shell.querySelector('[data-action=edit-facts]').hidden=true;
 shell.querySelectorAll('[data-action=detail-tab]').forEach(b=>b.disabled=true);
 form.querySelector('.edit-actions').hidden=false;
 form.querySelector('input:not([type=file]),select,textarea')?.focus({preventScroll:true});
}
function saveFacts(form,data){
  if(!writable())return;const id=form.dataset.id,o=obj(id),h=position(id),changed=[];
  const numeric=new Set(['qty','pieces','rrp','hp','retreat','strength','willpower','lore','cost','moveCost','price','buy','entry']);
  const stockKeys=new Set(['qty','finish','location','build','price','buy','entry']);const oldPrice=h.price,oldEntry=h.entry;
  const labels=Object.fromEntries([...form.querySelectorAll('label.field')].map(l=>[l.querySelector('input,select,textarea').name,l.firstChild.textContent.trim()]));
  labels.n='Bezeichnung';
  for(const [key,raw] of data){if(key.startsWith('attack'))continue;const val=raw.trim();const value=key==='inkwell'?(val?val==='Ja':null):numeric.has(key)?num(val):val;const target=stockKeys.has(key)?h:o;
    if((target[key]??'')!==(value??'')){changed.push(`${labels[key]}: ${target[key]??'offen'} → ${value??'offen'}`);target[key]=value}}
  if(form.querySelector('#attack-fields')){const attacks=[...form.querySelectorAll('.attack-edit')].map(a=>({name:a.querySelector('[name=attackName]').value.trim(),damage:a.querySelector('[name=attackDamage]').value.trim(),cost:a.querySelector('[name=attackCost]').value.split(',').map(s=>s.trim()).filter(Boolean),effect:a.querySelector('[name=attackEffect]').value.trim()}));const prior=(o.attacks||[]).map(a=>({...a,damage:String(a.damage??''),effect:a.effect||''}));if(JSON.stringify(prior)!==JSON.stringify(attacks)){o.attacks=attacks;changed.push('Attacken aktualisiert')}}
  if(form.dataset.mode==='price'&&h.price!=null&&h.buy==null&&oldEntry==null&&h.entry==null)h.entry=h.price;
  if(form.dataset.mode==='price'&&oldPrice!==h.price&&!changed.some(s=>s.startsWith('Bewertungsquelle:')))o.source='Manuelle Schätzung';
  if(form.dataset.mode==='price'&&(oldPrice!==h.price||changed.some(s=>s.startsWith('Bewertungsquelle:'))))recordPrice(h,o.source);
  if(changed.length)logEvent(id,'Manuelle Korrektur · '+changed.join(' · '));
  detailTab=form.dataset.mode;renderHead();details(id);toast(changed.length?'Korrektur im Verlauf gespeichert.':'Keine Änderung.');
}
const changesSelector=['wish','dispose','receive','scan','scan-queue','edit-facts','remove-photo','cost','reopen','undo'].map(a=>'[data-action="'+a+'"]').join(',');
function showRights(){if(sessionUser&&space)$('#scan').disabled=!writable();if(sessionUser&&!writable()){document.querySelectorAll(changesSelector+',#resolve button[type="submit"],#resolve button.primary').forEach(el=>{el.disabled=true;el.title='Deine Rolle erlaubt Lesen'});}}
document.addEventListener('click',e=>{if(!writable()&&e.target.closest(changesSelector)){e.preventDefault();e.stopImmediatePropagation()}},true);
new MutationObserver(showRights).observe(document.querySelector('main'),{subtree:true,childList:true});
new MutationObserver(showRights).observe($('#sheet-content'),{subtree:true,childList:true});
const savedUser=sessionMark();if(savedUser!=='abgemeldet'&&(!savedUser||people.has(savedUser)))enter(people.get(savedUser||'sascha'));
document.documentElement.dataset.theme=new URLSearchParams(location.search).get('theme')||pref('theme')||'light';window.addEventListener('hashchange',route);window.addEventListener('resize',viewport);viewport();route();

})();
