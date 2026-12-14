'use strict';
// Each pair contains the Croatian and English wording for the same object.
const catalog = [
  {
    id: 'blagovaonice', title: ['Blagovaonice', 'Dining rooms'], photos: [21, 1, 3, 2],
    text: ['Visinu stola, oblik ploče i razmak između nogu prilagođavamo broju mjesta za stolom. U istom drvu izrađujemo stolice, klupe i komode.',
      'We size the tabletop, leg spacing and height to suit the people around the table. Chairs, benches and sideboards can be made in the same wood.'],
    terms: 'stol stolovi stolica stolice blagovaonica stolice namjestaj trpezarija hrast komoda klupe chairs tables sideboards oak benches'
  },
  {
    id: 'spavace-sobe', title: ['Spavaće sobe', 'Bedrooms'], photos: [0, 20, 19, 18],
    text: ['Krevet radimo prema mjeri madraca. U okvir možemo ugraditi ladice, a uz uzglavlje dodati noćne ormariće. Ormare prilagođavamo širini zida.',
      'The bed frame is made to fit your mattress. We can add drawers beneath it, fit bedside tables to the headboard and make wardrobes to span the wall.'],
    terms: 'spavaca soba krevet kreveti ladice nocni ormar ormari orah garderobe bed storage nightstand wardrobes walnut'
  },
  {
    id: 'ugostiteljstvo', title: ['Ugostiteljstvo', 'Hospitality'], photos: [24, 22, 23, 7],
    text: ['Šankove, visoke stolove i separee izrađujemo prema tlocrtu lokala. Položaj sjedenja planiramo tako da između stolova ostane prostora za posluživanje.',
      'We build bar counters, tall tables and booths to match your floor plan. Seating is arranged to leave clear paths for service.'],
    terms: 'ugostiteljski separei restorani kafic sank sankovi barski bar tables restaurants cafes seating'
  },
  {
    id: 'epoxy', title: ['Epoxy radovi', 'Epoxy pieces'], photos: [16, 5, 4, 14, 17, 13, 12, 6, 10, 11, 15],
    text: ['Prirodni rub drva određuje gdje će poteći smola. Zajedno biramo boju, prozirnost i širinu ispune za stol, stolić ili ukrasnu ploču.',
      'The natural edge of the timber guides the resin. Together we choose the colour, transparency and width of the inlay for a table or a decorative panel.'],
    terms: 'smola epoksidna epoksi epoxy smole stolic ploca sahovske ploce pepeljare stolovi resin wood table coffee tables chessboard'
  },
  {
    id: 'posebni-projekti', title: ['Posebni projekti', 'Special projects'], photos: [27, 26, 25, 9, 8],
    text: ['Od stubišta i drvenih rukohvata do kupaonskih elemenata i crkvenih klupa. Pošaljite nam skicu ili nacrt s mjerama prostora.',
      'From staircases and handrails to bathroom furniture and church pews. Send us a sketch or drawing with the measurements of your space.'],
    terms: 'kupaonica kupatilo stubiste stepenice ograda klupe crkveni namjestaj arhitektura drveni natpis stairway stairs bathroom cabinet pews sign'
  }
];
const materials = [
  {id:'hrast', title:['Hrast','Oak'], text:['Svjetliji tonovi i izraženi godovi hrasta posebno dolaze do izražaja na širokim plohama stolova i na naslonima stolica.', 'Oak’s lighter tones and distinct grain stand out on wide tabletops and the backs of chairs.']},
  {id:'orah', title:['Orah','Walnut'], text:['Tamnosmeđe pruge i svjetlije linije oraha stvaraju kontrast. Prije spajanja dasaka biramo kako će se uzorak nastaviti preko cijele plohe.', 'Walnut balances dark brown streaks with lighter lines. Before joining the boards we arrange them to carry the grain across the whole surface.']},
  {id:'smola', title:['Epoksidna smola','Epoxy resin'], text:['Prozirna smola otkriva prirodni rub daske. Obojenu koristimo kad želite naglasiti oblik ispune ili povezati tonove drva s ostatkom interijera.', 'Clear resin reveals the natural edges of the board. Coloured resin can emphasise the inlay or pick up colours from the room.']}
];
const works = [
  ['Krevet s ugrađenim ladicama','Bed with built-in drawers'],
  ['Stol s prirodnim rubom','Live-edge dining table'],
  ['Blagovaonski stol s klupom','Dining table and bench'],
  ['Dugi stol od punog drva','Long solid wood table'],
  ['Kvadratni stol sa smolom','Square resin table'],
  ['Šank s prirodnim rubom','Live-edge bar counter'],
  ['Par okruglih stolića','Pair of round coffee tables'],
  ['Visoki stol i barske stolice','High table and bar stools'],
  ['Klupe u izradi','Pews in production'],
  ['Znak u presjeku debla','Sign in a tree cross section'],
  ['Stolić s umetnutim detaljima','Coffee table with inlaid objects'],
  ['Pepeljara s umetkom','Ashtray with an inlay'],
  ['Stolić s ljubičastom smolom','Table with violet resin'],
  ['Stol s dvobojnom ispunom','Table with a two-tone inlay'],
  ['Dekorativna ploča u plavim tonovima','Blue resin decorative panel'],
  ['Detalj lijevane smole','Cast resin detail'],
  ['Okrugli stolić s crnom smolom','Round table with black resin'],
  ['Drvo u plavoj smoli','Wood set in blue resin'],
  ['Ormar po mjeri zida','Fitted wardrobe'],
  ['Tapecirano uzglavlje','Upholstered headboard'],
  ['Krevet i noćni ormarići','Bed and bedside tables'],
  ['Stol i stolice s rukonaslonima','Dining table and armchairs'],
  ['Stolovi u kamenoj konobi','Tables in a stone tavern'],
  ['Stol za veće društvo','Communal table'],
  ['Polukružni separe','Curved booth'],
  ['Stolić od presjeka debla','Tree-slice side table'],
  ['Drveno stubište i ograda','Wooden stairs and railing'],
  ['Kupaonski element s letvicama','Slatted bathroom vanity']
];
const featured = [1, 24, 27, 16, 0, 22, 21, 26, 5, 20, 25, 3, 2, 4, 23, 18, 9, 17, 7, 19, 14, 8, 6, 13, 12, 10, 11, 15];
const slides = [
  {category:0, x:70, y:47, alt:['Vizualizacija blagovaonskog stola i stolica od punog drva','Visualisation of a solid wood dining set']},
  {category:1, x:68, y:72, alt:['Vizualizacija kreveta s ladicama','Visualisation of a bed with built-in drawers']},
  {category:3, x:67, y:43, alt:['Vizualizacija stolića od drva i smole','Visualisation of a wood and resin table']}
];

;
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const id = name => document.getElementById(name);
const icon = key => `<svg aria-hidden="true"><use href="#i-${key}"/></svg>`;
const pad = n => String(n).padStart(2, '0');
const imagePath = n => `assets/radovi/${pad(n)}.webp`;
const categoryOf = n => catalog.findIndex(c => c.photos.includes(n));
const langParam = new URL(location.href).searchParams.get('lang');
let language = langParam === 'en' ? 1 : 0;
const t = pair => pair[language];
let activeSlide = 0, activeCategory = 0, activeFilter = -1, expanded = false;
let galleryIds = [], currentPhoto = 0, sourcePhoto = null;
const hero = id('hero'), spot = id('hotspot');
const scenes = $$('.scene'), segments = $$('#segments button');
const photoDialog = id('photoDialog'), searchDialog = id('searchDialog'), quoteDialog = id('quoteDialog');
const browseMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

// Header and dialogs
const panels = { productsToggle: 'productMenu', languageToggle: 'languageMenu', menuToggle: 'mobileMenu' };
function openPanel(key) {
  Object.entries(panels).forEach(([toggle,panel]) => {
    id(toggle).setAttribute('aria-expanded', String(toggle === key));
    id(panel).hidden = key !== toggle;
  });
  $('#menuToggle use').setAttribute('href',key==='menuToggle'?'#i-close':'#i-menu');
  id('veil').hidden = !key || key === 'languageToggle';
  document.body.classList.toggle('mobile-open',key==='menuToggle');
}
Object.keys(panels).forEach(key => id(key).addEventListener('click', () => {
  openPanel(id(panels[key]).hidden ? key : null);
}));
document.addEventListener('click', e => {
  if (!e.target.closest('#header') || e.target.closest('a')) openPanel(null);
});
document.addEventListener('focusin', e => {
  if(!e.target.closest('#header')) openPanel(null);
});
window.matchMedia('(max-width: 940px)').addEventListener('change', () => openPanel(null));
function showModal(dialog) {
  openPanel(null);
  for (const other of $$('dialog[open]')) if (dialog !== other) other.close();
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
$$('dialog').forEach(dialog => {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click',e => {if (e.target === dialog) dialog.close()});
});

// A manual carousel with a link from each styled shot to the actual project.
function showSlide(number) {
  activeSlide = (number + slides.length) % slides.length;
  const {category,x,y} = slides[activeSlide];
  const product = catalog[category];
  scenes.forEach((scene,i) => {
    scene.classList.toggle('current',activeSlide===i);
    scene.setAttribute('aria-hidden',String(i !== activeSlide));
    scene.alt = t(slides[i].alt);
    segments[i].classList.toggle('active',i === activeSlide);
    segments[i].setAttribute('aria-label', t(catalog[slides[i].category].title));
    segments[i].setAttribute('aria-pressed',String(i === activeSlide));
  });
  id('slideNum').textContent = pad(activeSlide+1);
  id('slideLabel').textContent = t(product.title);
  id('slideLabel').href = '#proizvodi/'+product.id;
  spot.setAttribute('aria-label', t(['Pogledaj izvedeni rad. ','View the original piece. '])+ t(works[product.photos[0]]));
  spot.style.left = x+'%';
  spot.style.top = y+'%';
  hero.dataset.slide = activeSlide;
}
segments.forEach((button,i)=>button.addEventListener('click',()=>showSlide(i)));
id('prev').onclick = () => showSlide(activeSlide-1);
id('next').onclick = () => showSlide(activeSlide+1);
spot.onclick = () => {
  const c = catalog[slides[activeSlide].category];
  viewPhoto(c.photos[0],c.photos);
};
function swipe(area, onChange) {
  let start = null;
  area.addEventListener('touchstart', event => {
    start = event.touches.length===1 ? event.touches[0] : null;
  },{passive:true});
  area.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6) onChange(dx>0?-1:1);
    start=null;
  },{passive:true});
  area.addEventListener('touchcancel',()=>start=null);
}
swipe(hero, d => showSlide(activeSlide+d));

// Product categories
function renderProducts() {
  id('menuList').innerHTML = catalog.map(c=>`<a href="#proizvodi/${c.id}"><div><img src="${imagePath(c.photos[0])}" alt="" loading="lazy"></div>${t(c.title)}</a>`).join('');
  id('categories').innerHTML = catalog.map((c,i)=>`<div class="cat">
     <h3><button type="button" aria-controls="cat-${i}" data-index="${i}">${t(c.title)}${icon('plus')}</button></h3>
     <div class="cat-info" id="cat-${i}"><div>
       <p>${t(c.text)}</p>
       <a href="#projekti/${c.id}" class="line-link">${t(['Pogledaj radove','View projects'])}</a>
     </div></div>
  </div>`).join('');
  $$('.cat button').forEach((button,i) => button.onclick=()=>{
    if (i===activeCategory && button.getAttribute('aria-expanded')==='true') setCategory(-1);
    else {
      setCategory(i);
      history.replaceState(null,'','#proizvodi/'+catalog[i].id);
    }
  });
  setCategory(activeCategory);
}
function setCategory(index){
  $$('.cat button').forEach((b,i)=>{
    b.setAttribute('aria-expanded',String(i===index));
    b.closest('.cat').classList.toggle('opened',i===index);
    id('cat-'+i).inert = i!==index;
  });
  if (index<0) return;
  activeCategory=index;
  const photo = catalog[index].photos[0];
  const img = id('categoryPhoto');
  if (img.getAttribute('src')!==imagePath(photo)) {
    img.src = imagePath(photo);
    if(browseMotion()!=='instant') img.animate([{opacity:.2},{opacity:1}],{duration:480});
  }
  img.alt = t(works[photo]);
  id('featuredPhoto').setAttribute('aria-label',t(['Povećaj fotografiju. ','Enlarge image. '])+img.alt);
}
id('featuredPhoto').onclick=() => {
  const list = catalog[activeCategory].photos;
  viewPhoto(list[0],list);
};

// Project filters and gallery
const filtered = () => activeFilter===-1 ? featured : catalog[activeFilter].photos;
function renderFilters(){
  const labels=[t(['Sve','All']),...catalog.map(c=>t(c.title))];
  id('filters').innerHTML=labels.map((label,i)=>`<button aria-pressed="${i-1===activeFilter}">${label}</button>`).join('');
  $$('#filters button').forEach((button,i)=>button.onclick=()=>{
    activeFilter=i-1;
    expanded=false;
    renderProjects();
    history.replaceState(null,'',activeFilter<0?'#projekti':'#projekti/'+catalog[activeFilter].id);
  });
}
function renderProjects(){
  $$('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',String(activeFilter===i-1)));
  const items = filtered();
  id('projects').innerHTML=(expanded?items:items.slice(0,6)).map(n=>`<button type="button" class="work" aria-haspopup="dialog" data-photo="${n}">
    <span class="zoom-photo"><img src="${imagePath(n)}" loading="lazy" alt=""><span class="photo-action">${icon('expand')}</span></span>
    <span class="work-title">${t(works[n])}</span>
  </button>`).join('');
  const more=id('showMore');
  more.parentElement.hidden=items.length<=6;
  more.textContent=expanded?t(['Prikaži manje','Show less']):t(['Prikaži sve radove','View all projects'])+' ('+items.length+')';
}
id('projects').addEventListener('click',e=>{
  const card=e.target.closest('[data-photo]');
  if(card) viewPhoto(+card.dataset.photo,filtered());
});
id('showMore').onclick = () => {
  expanded=!expanded;
  renderProjects();
  if (!expanded) {
    id('projekti').scrollIntoView({behavior:browseMotion()});
    $('#filters [aria-pressed=true]').focus({preventScroll:true});
  }
  else $$('.work')[6]?.focus({preventScroll:true});
};
function viewPhoto(n, list){
  galleryIds=list;
  currentPhoto=list.indexOf(n);
  drawPhoto();
  showModal(photoDialog);
}
function drawPhoto(){
  const n=galleryIds[currentPhoto];
  const img=id('lightboxImg');
  img.src=imagePath(n);
  img.alt=t(works[n]);
  id('photoTitle').textContent=img.alt;
  id('photoDesc').textContent=t(catalog[categoryOf(n)].title)+'   ·   '+(currentPhoto+1)+' / '+galleryIds.length;
  if (browseMotion()!=='instant') img.animate([{opacity:.25},{opacity:1}],{duration:320});
  [id('photoPrev'),id('photoNext')].forEach(el=>el.hidden=galleryIds.length<2);
}
function stepPhoto(d) {
  currentPhoto=(currentPhoto+d+galleryIds.length)%galleryIds.length;
  drawPhoto();
}
id('photoPrev').onclick=()=>stepPhoto(-1);
id('photoNext').onclick=()=>stepPhoto(1);
swipe($('.photo-stage'),stepPhoto);
$('.photo-stage').addEventListener('click',e=>{if(e.target===$('.photo-stage')) photoDialog.close()});
document.addEventListener('keydown',e=>{
  const opened = Object.keys(panels).find(k=>!id(panels[k]).hidden);
  if(e.key==='Escape'&&opened){openPanel(null);id(opened).focus();return}
  if(!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
  const d=e.key==='ArrowLeft'?-1:1;
  if (photoDialog.open) {stepPhoto(d); e.preventDefault()}
  else if(!opened && !$('dialog[open]') && hero.getBoundingClientRect().bottom>innerHeight*0.5) {
    showSlide(activeSlide+d);e.preventDefault();
  }
});
function renderMaterials(){
  const selected = $('#woods details[open]')?.id || 'hrast';
  id('woods').innerHTML=materials.map(m=>`<details id="${m.id}" name="wood" ${m.id===selected?'open':''}>
    <summary>${t(m.title)}${icon('plus')}</summary><p>${t(m.text)}</p>
  </details>`).join('');
}

// Full-text search, including common spellings without diacritics.
const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
function search(){
  const terms=normalize(id('searchInput').value).split(/\s+/).filter(Boolean);
  const entries = [
    ...catalog.map(c=>({title:t(c.title),words:c.title.join(' ')+' '+c.terms, href:'#proizvodi/'+c.id, img:imagePath(c.photos[0]), label:t(['Proizvodi','Products'])})),
    ...materials.map(m=>({title:t(m.title), words:m.title.join(' '),href:'#materijali/'+m.id,img:'assets/materijali.webp',label:t(['Materijali','Materials'])})),
    {title:t(['Kontakt','Contact']),words:'kontakt contact adresa broj telefon mail radno vrijeme ponuda lokacija opening hours quote livno',href:'#kontakt'},
    {title:t(['O nama','About us']),words:'radionica madžar about us livno',href:'#o-nama'},
    {title:t(['Svi projekti','All projects']),words:'galerija radovi primjeri reference photos portfolio photos gallery',href:'#projekti'},
    ...featured.map(n=>({title:t(works[n]),words:works[n].join(' ')+' '+catalog[categoryOf(n)].title.join(' '),photo:n,img:imagePath(n),label:t(['Projekt','Project'])}))
  ];
  const results=terms.length?entries.filter(entry=>{
    const val=normalize(entry.words+' '+entry.title+' '+(entry.label||''));
    return terms.every(q=>val.includes(q));
  }):entries.slice(0,5);
  id('searchStatus').textContent=terms.length?(results.length?t(['Rezultati','Results'])+' ('+results.length+')':t(['Nema rezultata. Pokušajte s drugim pojmom.','No matches. Try another search.'])):t(['Kategorije','Categories']);
  id('searchResults').innerHTML=results.map(r=>{
    const tag = r.href?'a':'button';
    return `<${tag} ${r.href?'href="'+r.href+'"':'data-num="'+r.photo+'"'}>
    ${r.img?'<img src="'+r.img+'" loading="lazy" alt="">':''}
    <span>${r.title}</span><small>${r.label||''}</small></${tag}>`
  }).join('');
  id('searchResults').querySelectorAll('button').forEach(b=>b.onclick=()=>{
    const n=+b.dataset.num;
    viewPhoto(n,catalog[categoryOf(n)].photos);
  });
}
id('searchToggle').onclick=()=>{
  id('searchInput').value='';
  search();
  showModal(searchDialog);
  id('searchInput').focus();
};
id('searchInput').oninput=search;
id('searchInput').addEventListener('keydown',e=>{
  if(e.key==='ArrowDown') {e.preventDefault();id('searchResults').firstElementChild?.focus()}
  if(e.key==='Enter') id('searchResults').firstElementChild?.click();
});

// The user completes the send in their chosen app. Nothing is submitted to this site.
const details = id('details');
$$('[data-quote]').forEach(button => {
  button.onclick=()=>{
    const n=button.dataset.quote==='photo'?galleryIds[currentPhoto]:null;
    if (n!==sourcePhoto) details.value='';
    sourcePhoto=n;
    id('quoteCategory').value=n===null?'other':String(categoryOf(n));
    if (n!==null && !details.value.trim()) details.value = t(['Zanima me izrada po uzoru na projekt „','I am interested in a piece based on your project “'])+t(works[n])+t(['“. ','”. ']);
    details.setCustomValidity('');
    showModal(quoteDialog);
  };
});
details.addEventListener('input',()=>details.setCustomValidity(''));
id('quoteForm').addEventListener('submit',e=>{
  e.preventDefault();
  if (!details.value.trim()) {
    details.setCustomValidity(t(['Dodajte kratak opis projekta.','Please add a short project description.']));
    details.reportValidity();
    return;
  }
  const category=id('quoteCategory').value;
  const subject=t(['Upit za ponudu','Quote request'])+(category==='other'?'':' – '+t(catalog[+category].title));
  const text = t(['Poštovani,','Hello,'])+'\n\n'+subject+'\n'+details.value.trim()+'\n\n'+t(['Hvala!','Thank you!']);
  const body=encodeURIComponent(text);
  if(e.submitter?.value==='email') location.href='mailto:stolarijamadzar@gmail.com?subject='+encodeURIComponent(subject)+'&body='+body;
  else window.open('https://wa.me/38763472132?text='+body,'_blank','noopener,noreferrer');
});

// Section and category links work on direct visits and history navigation.
function navigate(hash, immediate=false) {
  const [name,slug]=(hash || '#pocetna').slice(1).split('/');
  if (!['sadrzaj','pocetna','proizvodi','projekti','materijali','o-nama','kontakt'].includes(name)) return;
  const i=catalog.findIndex(c=>c.id===slug);
  openPanel(null);
  if(searchDialog.open) searchDialog.close();
  if(name==='proizvodi') setCategory(i<0?0:i);
  if(name==='projekti'){activeFilter=i; expanded=false;renderProjects()}
  if(name==='materijali'&&materials.some(m=>m.id===slug)) id(slug).open=true;
  let destination = id(name);
  if (name==='proizvodi' && i>=0 && matchMedia('(max-width: 740px)').matches) destination=$('.catalog-copy');
  if (name==='materijali' && slug && matchMedia('(max-width: 740px)').matches) destination=$('.material-content');
  const where = name==='pocetna'?0:destination.getBoundingClientRect().top+scrollY-id('header').offsetHeight;
  window.scrollTo({top:Math.round(where),behavior:immediate?'instant':browseMotion()});
  if(!immediate && name!=='pocetna'){
    destination.setAttribute('tabindex','-1');
    destination.focus({preventScroll:true});
  }
}
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
  e.preventDefault();
  const hash=link.getAttribute('href');
  if(location.hash!==hash) history.pushState(null,'',hash);
  navigate(hash);
});
window.addEventListener('popstate',()=>{
  $$('dialog[open]').forEach(d=>d.close());
  navigate(location.hash,true);
});
if ('scrollRestoration' in history) history.scrollRestoration='manual';

function translatedAttributes() {
  for (const el of $$('[data-en]')) {
    el.dataset.hr ??= el.textContent;
    el.textContent=language?el.dataset.en:el.dataset.hr;
  }
  for(const [type,attr] of [['label','aria-label'],['alt','alt']]){
    for(const el of $$('[data-'+type+'-en]')){
      el.dataset[type+'Hr']??=el.getAttribute(attr);
      el.setAttribute(attr,el.dataset[type+(language?'En':'Hr')]);
    }
  }
}
function render() {
  document.querySelector('meta[name="description"]').content = t(['Stolarija Madžar iz Livna. Blagovaonski namještaj, spavaće sobe, ugostiteljski interijeri i epoxy radovi po mjeri za BiH i Hrvatsku.', 'Bespoke solid wood furniture, bedrooms, hospitality interiors and epoxy pieces made in Livno for Bosnia and Herzegovina and Croatia.']);
  document.documentElement.lang=language?'en':'hr';
  document.title=t(['Stolarija Madžar — Namještaj po mjeri iz Livna','Stolarija Madžar — Bespoke furniture from Livno']);
  id('langLabel').textContent=language?'EN':'HR';
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===document.documentElement.lang)));
  translatedAttributes();
  id('searchInput').placeholder=t(['Što tražite?','What are you looking for?']);
  details.placeholder=t(['Okvirne mjere, materijal i mjesto ugradnje…','Approximate dimensions, materials and location…']);
  id('quoteCategory').innerHTML=`<option value="other">${t(['Opći upit','General enquiry'])}</option>`+catalog.map((c,i)=>`<option value="${i}">${t(c.title)}</option>`).join('');
  showSlide(activeSlide);
  renderProducts();renderMaterials();renderFilters();renderProjects();
}
$$('[data-lang]').forEach(button=>{
  button.onclick=()=>{
    language=button.dataset.lang==='en'?1:0;
    const url=new URL(location.href);
    if(language) url.searchParams.set('lang','en');else url.searchParams.delete('lang');
    history.replaceState(null,'',url);
    render();openPanel(null);id('languageToggle').focus({preventScroll:true});
  };
});
render();
if (location.hash) document.fonts.ready.then(()=>requestAnimationFrame(()=>navigate(location.hash,true)));

