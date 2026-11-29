"use strict";
const data=window.RESEARCH_DATA;
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function mediaUrl(src){if(typeof src!=='string'||!src.trim())return '';try{return ['http:','https:','file:'].includes(new URL(src,location.href).protocol)?src:'';}catch{return '';}}
function videosFor(project){const videos=[project.video,...(Array.isArray(project.videos)?project.videos:[])].filter(v=>v&&((v.type==='file'&&mediaUrl(v.src))||(v.type==='youtube'&&/^[\w-]{11}$/.test(v.id))||(v.type==='vimeo'&&/^\d+$/.test(v.id))));return videos.filter((v,i)=>videos.findIndex(other=>other.type===v.type&&(other.src||other.id)===(v.src||v.id))===i);}
function imageMarkup(project){return project.image?`<div class="project-art image-fit-${project.imageFit==='cover'?'cover':'contain'}"><img class="project-image" src="${esc(project.image)}" alt="${esc(project.imageAlt||project.title)}" loading="lazy" draggable="false"></div>`:'';}
const grid=document.querySelector('#project-grid');
const projectUrl=id=>`projects/${encodeURIComponent(id)}.html`;
let category='all';
function renderProjects(){
 const projects=data.projects.filter(p=>category==='all'||p.category===category);
 grid.innerHTML=projects.map(p=>{const count=videosFor(p).length;return `<article class="project-card ${p.image?'':'text-only'}">${imageMarkup(p)}<div class="project-body"><div class="project-meta"><span>${esc(p.eyebrow)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="project-bottom"><a class="project-open" href="${projectUrl(p.id)}" data-project="${esc(p.id)}" aria-label="View ${esc(p.title)} project">View project <span aria-hidden="true">→</span></a><span class="video-status">${count?`${count} video${count===1?'':'s'}`:''}</span></div></div></article>`;}).join('');
 document.querySelector('#project-count').textContent=data.projects.length;
 document.querySelector('#project-announcement').textContent=`Showing ${projects.length} projects`;
}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderProjects();}));
let relatedProject=data.projects.find(p=>p.id===new URLSearchParams(location.search).get('project')&&p.relatedPublicationIds.length);
let publicationStatus=relatedProject?'all':'published';
function syncPublicationTabs(){document.querySelectorAll('.pub-tab').forEach(button=>{const active=button.dataset.status===publicationStatus;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});}
function renderPublicationContext(){const context=document.querySelector('#publication-context');context.hidden=!relatedProject;document.querySelector('#publication-context-label').textContent=relatedProject?'Papers related to '+relatedProject.title:'';const scope=data.publications.filter(p=>!relatedProject||relatedProject.relatedPublicationIds.includes(p.id));document.querySelector('[data-status=published] span').textContent=scope.filter(p=>p.status==='published').length;document.querySelector('[data-status=ongoing] span').textContent=scope.filter(p=>p.status!=='published').length;}

const search=document.querySelector('#publication-search');
function renderPublications(){
 const query=search.value.trim().toLocaleLowerCase();
 const pubs=data.publications.filter(p=>(!relatedProject||relatedProject.relatedPublicationIds.includes(p.id))&&(publicationStatus==='all'||(publicationStatus==='published'?p.status==='published':p.status!=='published'))&&`${p.title} ${p.authors} ${p.venue} ${p.status} ${p.year||''}`.toLocaleLowerCase().includes(query)).sort((a,b)=>(b.year||0)-(a.year||0));
 document.querySelector('#publication-list').innerHTML=pubs.length?pubs.map(p=>`<article class="publication" id="publication-${esc(p.id)}"><span class="pub-year">${p.year||'—'}</span><div><h3 class="pub-title">${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors).replaceAll('Salman, M.','<strong>Salman, M.</strong>')}</p><p class="pub-venue">${esc(p.venue)}${p.status!=='published'?` <span class="pub-status">${esc(p.status)}</span>`:''}</p></div>${p.doi?`<a class="pub-doi" href="https://doi.org/${encodeURI(p.doi)}" target="_blank" rel="noopener" aria-label="Read ${esc(p.title)} via DOI">DOI ↗</a>`:''}</article>`).join(''):'<p class="empty">No publications match this search.</p>';
 document.querySelector('#publication-count').textContent=`${pubs.length} publications shown`;
}
document.querySelectorAll('.pub-tab').forEach(button=>button.addEventListener('click',()=>{publicationStatus=button.dataset.status;document.querySelectorAll('.pub-tab').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderPublications();}));
search.addEventListener('input',renderPublications);
document.querySelector('#clear-project-filter').addEventListener('click',()=>{relatedProject=null;publicationStatus='all';search.value='';const url=new URL(location.href);url.searchParams.delete('project');history.replaceState(null,'',url);renderPublicationContext();syncPublicationTabs();renderPublications();});
function redirectLegacyProject(){if(!location.hash.startsWith('#project/'))return;let id;try{id=decodeURIComponent(location.hash.slice(9));}catch{return;}if(data.projects.some(p=>p.id===id))location.replace(new URL(projectUrl(id),document.baseURI).href);}
addEventListener('hashchange',redirectLegacyProject);
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
document.querySelector('#skill-groups').innerHTML=data.skills.filter(g=>g.label!=='Languages').map(g=>`<div class="skill-group"><h4>${esc(g.label)}</h4><p>${g.items.map(esc).join(' · ')}</p></div>`).join('');
document.addEventListener('contextmenu',event=>{if(event.target.closest('img,video'))event.preventDefault();});
renderProjects();renderPublicationContext();syncPublicationTabs();renderPublications();redirectLegacyProject();
