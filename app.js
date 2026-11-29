"use strict";
const data=window.RESEARCH_DATA;
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function mediaUrl(src){if(typeof src!=='string'||!src.trim())return '';try{return ['http:','https:','file:'].includes(new URL(src,location.href).protocol)?src:'';}catch{return '';}}
function videosFor(project){const videos=[project.video,...(Array.isArray(project.videos)?project.videos:[])].filter(v=>v&&((v.type==='file'&&mediaUrl(v.src))||(v.type==='youtube'&&/^[\w-]{11}$/.test(v.id))||(v.type==='vimeo'&&/^\d+$/.test(v.id))));return videos.filter((v,i)=>videos.findIndex(other=>other.type===v.type&&(other.src||other.id)===(v.src||v.id))===i);}
function imageMarkup(project){return project.image?`<div class="project-art image-fit-${project.imageFit==='cover'?'cover':'contain'}"><img class="project-image" src="${esc(project.image)}" alt="${esc(project.imageAlt||project.title)}" loading="lazy" draggable="false"></div>`:'';}
const grid=document.querySelector('#project-grid');
let category='all';
function renderProjects(){
 const projects=data.projects.filter(p=>category==='all'||p.category===category);
 grid.innerHTML=projects.map(p=>{const count=videosFor(p).length;return `<article class="project-card ${p.image?'':'text-only'}">${imageMarkup(p)}<div class="project-body"><div class="project-meta"><span>${esc(p.eyebrow)}</span><span class="project-status">${esc(p.status)}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="project-bottom"><a class="project-open" href="#project/${esc(p.id)}" data-project="${esc(p.id)}" aria-label="View ${esc(p.title)} project">View project <span aria-hidden="true">→</span></a><span class="video-status">${count?`${count} video${count===1?'':'s'}`:''}</span></div></div></article>`;}).join('');
 document.querySelector('#project-count').textContent=data.projects.length;
 document.querySelector('#project-announcement').textContent=`Showing ${projects.length} projects`;
}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderProjects();}));
let publicationStatus='published';
const search=document.querySelector('#publication-search');
function renderPublications(){
 const query=search.value.trim().toLocaleLowerCase();
 const pubs=data.publications.filter(p=>(publicationStatus==='all'||(publicationStatus==='published'?p.status==='published':p.status!=='published'))&&`${p.title} ${p.authors} ${p.venue} ${p.status} ${p.year||''}`.toLocaleLowerCase().includes(query)).sort((a,b)=>(b.year||0)-(a.year||0));
 document.querySelector('#publication-list').innerHTML=pubs.length?pubs.map(p=>`<article class="publication" id="publication-${esc(p.id)}"><span class="pub-year">${p.year||'—'}</span><div><h3 class="pub-title">${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors).replaceAll('Salman, M.','<strong>Salman, M.</strong>')}</p><p class="pub-venue">${esc(p.venue)}${p.status!=='published'?` <span class="pub-status">${esc(p.status)}</span>`:''}</p></div>${p.doi?`<a class="pub-doi" href="https://doi.org/${encodeURI(p.doi)}" target="_blank" rel="noopener" aria-label="Read ${esc(p.title)} via DOI">DOI ↗</a>`:''}</article>`).join(''):'<p class="empty">No publications match this search.</p>';
 document.querySelector('#publication-count').textContent=`${pubs.length} publications shown`;
}
document.querySelectorAll('.pub-tab').forEach(button=>button.addEventListener('click',()=>{publicationStatus=button.dataset.status;document.querySelectorAll('.pub-tab').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});renderPublications();}));
search.addEventListener('input',renderPublications);
function videoMarkup(video,index){
 const title=video.title||`Project demonstration ${index+1}`;
 let player='';
 if(video.type==='file'&&mediaUrl(video.src))player=`<video controls controlsList="nodownload" playsinline preload="metadata" aria-label="${esc(title)}" src="${esc(video.src)}"${mediaUrl(video.poster)?` poster="${esc(video.poster)}"`:''}>Your browser does not support embedded video.</video>`;
 if(video.type==='youtube'&&/^[\w-]{11}$/.test(video.id))player=`<iframe src="https://www.youtube-nocookie.com/embed/${esc(video.id)}" title="${esc(title)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 if(video.type==='vimeo'&&/^\d+$/.test(video.id))player=`<iframe src="https://player.vimeo.com/video/${esc(video.id)}" title="${esc(title)}" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
 return player?`<figure class="media-item video-item">${player}<figcaption><strong>${esc(title)}</strong>${video.caption?`<p>${esc(video.caption)}</p>`:''}</figcaption></figure>`:'';
}
function projectMedia(project){
 const videos=videosFor(project);
 const images=(Array.isArray(project.images)?project.images:[]).filter(i=>i&&mediaUrl(i.src)&&i.src!==project.image);
 return `${videos.length?`<section class="project-media" aria-label="Project demonstration videos"><h3>Demonstrations</h3><div class="video-gallery">${videos.map(videoMarkup).join('')}</div></section>`:''}${images.length?`<section class="project-media" aria-label="Project images and diagrams"><h3>Figures</h3><div class="image-gallery">${images.map(i=>`<figure class="media-item image-item"><img src="${esc(i.src)}" alt="${esc(i.alt||project.title)}" loading="lazy" draggable="false">${i.caption?`<figcaption>${esc(i.caption)}</figcaption>`:''}</figure>`).join('')}</div></section>`:''}`;
}
const dialog=document.querySelector('#project-dialog');
let returnFocus=null,previousHash='#research';
function showProject(id,changeHistory=true){
 const p=data.projects.find(p=>p.id===id);if(!p)return;
 if(!dialog.open){returnFocus=document.activeElement;previousHash=location.hash.startsWith('#project/')?'#research':location.hash||'#research';}
 const pubs=p.relatedPublicationIds.map(id=>data.publications.find(p=>p.id===id)).filter(Boolean);
 const mainImage=(p.images||[]).find(i=>i.src===p.image);
 document.querySelector('#dialog-content').innerHTML=`<div class="dialog-body"><button class="dialog-back" data-close-project>← Back to research</button><p class="eyebrow">${esc(p.eyebrow)} · ${esc(p.status)}</p><h2 id="dialog-title">${esc(p.title)}</h2><p class="lead">${esc(p.summary)}</p>${p.image?`<figure class="project-detail-figure"><img src="${esc(p.image)}" alt="${esc(p.imageAlt||p.title)}" draggable="false">${mainImage?.caption?`<figcaption>${esc(mainImage.caption)}</figcaption>`:''}</figure>`:''}<h3>Overview</h3>${p.details.map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}${projectMedia(p)}${pubs.length?`<h3>Related publications</h3>${pubs.map(pub=>pub.doi?`<a class="related-link" href="https://doi.org/${encodeURI(pub.doi)}" target="_blank" rel="noopener">${esc(pub.title)} ↗</a>`:`<p class="related-link">${esc(pub.title)} <span class="pub-status">${esc(pub.status)}</span></p>`).join('')}`:''}<div class="dialog-footer"><a href="mailto:m.salman600qureshi@gmail.com?subject=${encodeURIComponent('Research enquiry: '+p.title)}">Get in touch ↗</a><a href="Muhammad_Salman_CV.pdf" target="_blank" rel="noopener">Curriculum Vitae ↗</a></div></div>`;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');document.querySelector('#close-dialog').focus();if(changeHistory)history.pushState(null,'',`#project/${id}`);
}
function closeProject(updateHistory=true){if(dialog.open)dialog.close();document.body.classList.remove('modal-open');document.querySelector('#dialog-content').innerHTML='';if(updateHistory&&location.hash.startsWith('#project/'))history.replaceState(null,'',previousHash);if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});}
grid.addEventListener('click',event=>{const link=event.target.closest('[data-project]');if(link){event.preventDefault();showProject(link.dataset.project);}});
document.querySelector('#close-dialog').addEventListener('click',()=>closeProject());
dialog.addEventListener('click',event=>{if(event.target.closest('[data-close-project]'))closeProject();else if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeProject();}});
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#project/'))showProject(decodeURIComponent(location.hash.slice(9)),false);else if(dialog.open)closeProject(false);});
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
document.querySelector('#skill-groups').innerHTML=data.skills.filter(g=>g.label!=='Languages').map(g=>`<div class="skill-group"><h4>${esc(g.label)}</h4><p>${g.items.map(esc).join(' · ')}</p></div>`).join('');
document.addEventListener('contextmenu',event=>{if(event.target.closest('img,video'))event.preventDefault();});
renderProjects();renderPublications();if(location.hash.startsWith('#project/'))showProject(decodeURIComponent(location.hash.slice(9)),false);
