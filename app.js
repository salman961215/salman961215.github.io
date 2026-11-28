'use strict';

const data = window.RESEARCH_DATA;
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const colors = {language:['#e0e9df','#406a62','#a3b48a'],perception:['#e6e8dd','#6d7d55','#b8a874'],haptics:['#e4e9ef','#516e88','#a3b9c4'],control:['#e8e6e1','#6f737e','#a6a19a']};
const labels = {language:'LANGUAGE / PLANNING',perception:'VISION / TOUCH',haptics:'HAPTICS / LEARNING',control:'CONTROL / SYSTEMS'};

function art(project,index,extraClass='') {
  if(project.image && typeof project.image==='string') {
    const fit=project.imageFit==='contain'?'contain':'cover';
    return `<div class="project-art project-art-photo image-fit-${fit} ${extraClass}"><img class="project-image" draggable="false" src="${esc(project.image)}" alt="${esc(project.imageAlt||project.title+' research project')}" loading="lazy"></div>`;
  }
  const [bg,ink,accent] = colors[project.category] || colors.control;
  const text = (x,y,s,size=10) => `<text x="${x}" y="${y}" font-size="${size}" font-family="monospace" letter-spacing="1" fill="${ink}">${s}</text>`;
  const line = (d,extras='') => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="1.7" ${extras}/>`;
  let content='';
  if(project.category==='language') {
    content=`<rect x="50" y="81" width="126" height="70" rx="10" fill="${bg}" stroke="${ink}"/>${text(67,109,'HUMAN INTENT',9)}${text(67,130,'&quot;Inspect the crop&quot;',8)}${line('M176 116h53 M221 109l8 7-8 7')}<rect x="229" y="79" width="106" height="74" rx="10" fill="${ink}"/>${text(249,109,'AGRI-BT',12).replaceAll(`fill="${ink}"`,'fill="#eef4e5"')}${text(244,131,'LANGUAGE → PLAN',7).replaceAll(`fill="${ink}"`,'fill="#eef4e5"')}${line('M335 116h56 M282 153v25 M282 178h-56v22 M282 178h58v22 M391 116v-31h57v31 M391 116v33h57v-33')}<circle cx="226" cy="204" r="9" fill="${accent}"/><circle cx="340" cy="204" r="9" fill="${accent}"/><rect x="402" y="72" width="37" height="28" rx="5" fill="${accent}"/><rect x="402" y="135" width="37" height="28" rx="5" fill="${accent}"/>${text(202,232,'BEHAVIOUR TREE',8)}${text(387,189,'ROBOT CAPABILITIES',8)}`;
  } else if(project.category==='perception') {
    content=`<circle cx="278" cy="147" r="57" fill="${accent}" fill-opacity=".28"/><circle cx="278" cy="147" r="40" fill="${accent}"/>${line('M278 107c-15-18-27-11-27-11m27 11c3-21 21-20 21-20')}<path d="M255 131c-9 10-11 23-5 33" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>${line('M93 108h53v76H93 M111 125h17v41h-17 M410 108h53v76h-53 M427 125h17v41h-17 M146 147h70 M341 147h69','stroke-dasharray="4 5"')}<path d="M227 96v-12h18m65 0h18v12m0 96v14h-18m-65 0h-18v-14" fill="none" stroke="${ink}" stroke-width="2"/>${text(83,212,'VISUAL SCREEN',8)}${text(378,212,'TACTILE SENSING',8)}${text(247,239,'SENSE → ASSESS',8)}<circle cx="461" cy="69" r="20" fill="none" stroke="${ink}" stroke-opacity=".2"/>`;
  } else if(project.category==='haptics') {
    content=`<circle cx="118" cy="143" r="48" fill="none" stroke="${ink}" stroke-opacity=".2"/><circle cx="118" cy="143" r="32" fill="none" stroke="${ink}" stroke-opacity=".35"/>${line('M88 154l28-21 24 7 M116 133v-27 M116 106l11-7 M115 167v-24','stroke-linecap="round" stroke-width="5"')}<rect x="102" y="167" width="35" height="10" rx="4" fill="${ink}"/>${line('M182 143h26l8-13 12 27 13-42 12 52 13-28 10 4h39','stroke-linejoin="round"')}<rect x="371" y="168" width="78" height="17" rx="5" fill="${ink}"/>${line('M410 168v-33l-30-23 30-35 31 22','stroke-width="10" stroke-linecap="round" stroke-linejoin="round"')}<circle cx="380" cy="112" r="8" fill="${accent}"/><circle cx="410" cy="77" r="8" fill="${accent}"/>${line('M440 98l9-12m-9 12 12 7','stroke-width="3"')}<path d="M189 100c30-34 97-34 128 0 M309 92l8 8-12 2 M317 191c-30 34-97 34-128 0 M197 189l-8 2 5 10" fill="none" stroke="${ink}" stroke-opacity=".4"/>${text(69,223,'HUMAN GUIDANCE',8)}${text(374,223,'ROBOT ACTION',8)}${text(209,246,'FEEDBACK LOOP',8)}`;
  } else {
    content=`${line('M85 210h389M110 210V70','stroke-opacity=".3"')}<path d="M112 178c32-95 43 55 77-18s56 33 79-8 40 9 58-9 45-2 67-5h57" fill="none" stroke="${accent}" stroke-width="2"/><path d="M112 178c34-59 49 10 77-22s59-5 79-12 55-6 96-6h86" fill="none" stroke="${ink}" stroke-width="2"/><path d="M112 137h339" fill="none" stroke="${ink}" stroke-opacity=".35" stroke-dasharray="5 5"/>${text(122,89,'REFERENCE / RESPONSE',8)}<rect x="339" y="64" width="117" height="32" rx="6" fill="${bg}" stroke="${ink}" stroke-opacity=".3"/>${text(352,84,'ROBUST CONTROL',8)}${text(120,236,'DYNAMICS · OBSERVERS · INTERACTION',8)}`;
  }
  return `<div class="project-art ${extraClass}" style="background:${bg};color:${ink}" aria-hidden="true"><span class="art-label">${esc(labels[project.category])}</span><svg viewBox="0 0 560 280" preserveAspectRatio="xMidYMid meet">${content}</svg><span class="art-index">${String(index+1).padStart(2,'0')} / CONCEPT DIAGRAM</span></div>`;
}

let filter='all', expanded=false;
function projectVideos(project) {
  const videos=[project.video,...(Array.isArray(project.videos)?project.videos:[])].filter(video=>video&&(
    (video.type==='file'&&mediaUrl(video.src))||
    (video.type==='youtube'&&/^[\w-]{11}$/.test(video.id))||
    (video.type==='vimeo'&&/^\d+$/.test(video.id))
  ));
  return videos.filter((video,index)=>videos.findIndex(other=>other.type===video.type&&(other.src||other.id)===(video.src||video.id))===index);
}
function videoStatus(project) {
  const count=projectVideos(project).length;
  return count?`${count} video${count===1?'':'s'}`:'No video';
}
const projectGrid=document.querySelector('#project-grid');
const allProjectsButton=document.querySelector('#show-projects');
function renderProjects() {
  const matches=data.projects.filter(p=>filter==='all'||p.category===filter);
  const visible=filter==='all'&&!expanded?matches.slice(0,6):matches;
  projectGrid.innerHTML=visible.map(project=>`<article class="project-card">${art(project,data.projects.indexOf(project))}<div class="project-body"><div class="project-meta"><span>${esc(project.eyebrow)}</span><span>${esc(project.status)}</span></div><h3>${esc(project.title)}</h3><p>${esc(project.summary)}</p><div class="tags">${project.tags.slice(0,4).map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><div class="project-bottom"><button class="project-open" data-project="${esc(project.id)}" aria-label="Explore ${esc(project.title)}">Explore project <span aria-hidden="true">↗</span></button><span class="video-status"><i aria-hidden="true">▷</i>${videoStatus(project)}</span></div></div></article>`).join('');
  document.querySelector('#project-count').textContent=data.projects.length;
  document.querySelector('#project-announcement').textContent=`Showing ${visible.length} of ${matches.length} projects`;
  allProjectsButton.hidden=filter!=='all';
  allProjectsButton.innerHTML=expanded?'Show selected projects <span>↑</span>':`View all ${data.projects.length} projects <span>↓</span>`;
}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  filter=button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  renderProjects();
}));
allProjectsButton.addEventListener('click',()=>{expanded=!expanded;renderProjects();if(!expanded) document.querySelector('#research').scrollIntoView();});

let pubStatus='published';
const search=document.querySelector('#publication-search');
function renderPublications() {
  const query=search.value.trim().toLocaleLowerCase();
  const pubs=data.publications.filter(p=>(pubStatus==='all'||(pubStatus==='published'?p.status==='published':p.status!=='published'))&&`${p.title} ${p.authors} ${p.venue} ${p.status} ${p.year||''}`.toLocaleLowerCase().includes(query)).sort((a,b)=>(b.year||0)-(a.year||0));
  document.querySelector('#publication-list').innerHTML=pubs.length?pubs.map(p=>`<article class="publication" id="publication-${esc(p.id)}"><span class="pub-year">${p.year||'—'}</span><div><h3 class="pub-title">${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors).replaceAll('Salman, M.','<strong>Salman, M.</strong>')}</p><p class="pub-venue">${esc(p.venue)}${p.status!=='published'?` <span class="pub-status">${esc(p.status)}</span>`:''}</p></div>${p.doi?`<a class="pub-doi" href="https://doi.org/${encodeURI(p.doi)}" target="_blank" rel="noopener" aria-label="Read ${esc(p.title)} via DOI">DOI ↗</a>`:''}</article>`).join(''):'<p class="empty">No publications match this search. Try another title, author, or venue.</p>';
  document.querySelector('#publication-count').textContent=`${pubs.length} publications shown`;
}
document.querySelectorAll('.pub-tab').forEach(button=>button.addEventListener('click',()=>{
  pubStatus=button.dataset.status;
  document.querySelectorAll('.pub-tab').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  renderPublications();
}));
search.addEventListener('input',renderPublications);

const dialog=document.querySelector('#project-dialog');
let returnFocus=null, previousHash='#research';
function mediaUrl(src) {
  if(typeof src!=='string'||!src.trim())return '';
  try {return ['http:','https:','file:','data:'].includes(new URL(src,location.href).protocol)?src:'';}catch{return '';}
}
function videoMarkup(video,index=0) {
  const title=video.title||`Project demonstration ${index+1}`;
  let player='';
  if(video.type==='youtube'&&/^[\w-]{11}$/.test(video.id))player=`<iframe src="https://www.youtube-nocookie.com/embed/${esc(video.id)}" title="${esc(title)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  if(video.type==='vimeo'&&/^\d+$/.test(video.id))player=`<iframe src="https://player.vimeo.com/video/${esc(video.id)}" title="${esc(title)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  if(video.type==='file'&&mediaUrl(video.src)) {
    const poster=mediaUrl(video.poster);
    player=`<video controls controlsList="nodownload" playsinline preload="metadata" aria-label="${esc(title)}" src="${esc(video.src)}"${poster?` poster="${esc(poster)}"`:''}>Your browser does not support embedded video.</video>`;
  }
  if(!player)return '';
  return `<figure class="media-item video-item">${player}<figcaption><strong>${esc(title)}</strong>${video.caption?`<p>${esc(video.caption)}</p>`:''}</figcaption></figure>`;
}
function projectMediaMarkup(project) {
  const images=(Array.isArray(project.images)?project.images:[]).filter(image=>image&&mediaUrl(image.src)&&image.src!==project.image);
  const videos=projectVideos(project);
  const imageGallery=images.length?`<section class="project-media" aria-label="Project images and diagrams"><h3>Images & diagrams</h3><div class="image-gallery">${images.map(image=>`<figure class="media-item image-item"><img src="${esc(image.src)}" alt="${esc(image.alt||project.title+' research image')}" loading="lazy" draggable="false">${image.caption?`<figcaption>${esc(image.caption)}</figcaption>`:''}</figure>`).join('')}</div></section>`:'';
  const videoGallery=videos.length?`<section class="project-media" aria-label="Project demonstration videos"><h3>Project video${videos.length===1?'':'s'}</h3><div class="video-gallery">${videos.map(videoMarkup).join('')}</div></section>`:'';
  if(!project.image&&!images.length&&!videos.length)return '<div class="dialog-video"><span class="video-placeholder-icon" aria-hidden="true">▷</span><strong>See the research in action</strong><p>A project demonstration video will be added here.</p></div>';
  return imageGallery+videoGallery;
}
function showProject(id,changeHistory=true) {
  const project=data.projects.find(p=>p.id===id);if(!project)return;
  returnFocus=document.activeElement;
  if(!dialog.open)previousHash=location.hash.startsWith('#project/')?'#research':location.hash||'#research';
  const pubs=project.relatedPublicationIds.map(id=>data.publications.find(p=>p.id===id)).filter(Boolean);
  document.querySelector('#dialog-content').innerHTML=`${art(project,data.projects.indexOf(project),'dialog-art')}<div class="dialog-body"><p class="eyebrow">${esc(project.eyebrow)} · ${esc(project.status)}</p><h2 id="dialog-title">${esc(project.title)}</h2><p class="lead">${esc(project.summary)}</p><div class="tags">${project.tags.map(tag=>`<span>${esc(tag)}</span>`).join('')}</div>${projectMediaMarkup(project)}<h3>Research overview</h3>${project.details.map(p=>`<p>${esc(p)}</p>`).join('')}<h3>At a glance</h3><ul>${project.keyPoints.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${pubs.length?`<h3>Related publications</h3>${pubs.map(p=>p.doi?`<a class="related-link" href="https://doi.org/${encodeURI(p.doi)}" target="_blank" rel="noopener">${esc(p.title)} ↗</a>`:`<p class="related-link">${esc(p.title)} <span class="pub-status">${esc(p.status)}</span></p>`).join('')}`:''}<div class="dialog-footer"><a href="mailto:m.salman600qureshi@gmail.com?subject=${encodeURIComponent('Research enquiry: '+project.title)}">Discuss this project ↗</a><a href="Muhammad_Salman_CV.pdf" target="_blank" rel="noopener">Full research CV ↗</a></div></div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;document.body.classList.add('modal-open');document.querySelector('#close-dialog').focus();
  if(changeHistory)history.pushState(null,'',`#project/${id}`);
}
function closeProject(updateHistory=true) {
  if(dialog.open)dialog.close();
  document.body.classList.remove('modal-open');document.querySelector('#dialog-content').innerHTML='';
  if(updateHistory&&location.hash.startsWith('#project/'))history.replaceState(null,'',previousHash);
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
}
projectGrid.addEventListener('click',event=>{const button=event.target.closest('[data-project]');if(button)showProject(button.dataset.project);});
document.querySelector('#close-dialog').addEventListener('click',()=>closeProject());
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeProject();}});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#project/'))showProject(decodeURIComponent(location.hash.slice(9)),false);else if(dialog.open)closeProject(false);});

const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
document.querySelector('#skill-groups').innerHTML=data.skills.filter(g=>['Robot software','Platforms and sensing','Foundation models','Programming'].includes(g.label)).map(g=>`<div class="skill-group"><h4>${esc(g.label)}</h4><p>${g.items.map(esc).join(' · ')}</p></div>`).join('');
renderProjects();renderPublications();
if(location.hash.startsWith('#project/'))showProject(decodeURIComponent(location.hash.slice(9)),false);

// Suppress media save menus while retaining normal page navigation menus.
document.addEventListener('contextmenu',event=>{if(event.target.closest('img,video'))event.preventDefault();});
