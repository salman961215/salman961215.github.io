"use strict";
const grid=document.querySelector('#project-grid');
const projectCards=Array.from(grid.querySelectorAll('.project-card'));
const projects=projectCards.map(node=>({node,id:node.dataset.projectId,category:node.dataset.category,title:node.querySelector('h3').textContent,relatedPublicationIds:(node.dataset.relatedPublications||'').split(',').filter(Boolean)}));
const publicationEntries=Array.from(document.querySelectorAll('#publication-list .publication')).map(node=>({node,id:node.dataset.publicationId,status:node.dataset.status,searchText:(node.textContent+' '+node.dataset.status).toLocaleLowerCase()}));
const search=document.querySelector('#publication-search');
const projectUrl=id=>`projects/${encodeURIComponent(id)}.html`;
let category='all';
let relatedProject=projects.find(project=>project.id===new URLSearchParams(location.search).get('project')&&project.relatedPublicationIds.length);
let publicationStatus=relatedProject?'all':'published';
function renderProjects(){
  let count=0;
  projects.forEach(project=>{const visible=category==='all'||project.category===category;project.node.hidden=!visible;if(visible)count++;});
  document.querySelector('#project-count').textContent=projects.length;
  document.querySelector('#project-announcement').textContent=`Showing ${count} projects`;
}
function syncPublicationTabs(){
  document.querySelectorAll('.pub-tab').forEach(button=>{const active=button.dataset.status===publicationStatus;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
}
function renderPublicationContext(){
  document.querySelector('#publication-context').hidden=!relatedProject;
  document.querySelector('#publication-context-label').textContent=relatedProject?'Papers related to '+relatedProject.title:'';
  const scope=publicationEntries.filter(publication=>!relatedProject||relatedProject.relatedPublicationIds.includes(publication.id));
  document.querySelector('[data-status=published] span').textContent=scope.filter(publication=>publication.status==='published').length;
  document.querySelector('[data-status=ongoing] span').textContent=scope.filter(publication=>publication.status!=='published').length;
}
function renderPublications(){
  const query=search.value.trim().toLocaleLowerCase();
  let count=0;
  publicationEntries.forEach(publication=>{
    const related=!relatedProject||relatedProject.relatedPublicationIds.includes(publication.id);
    const status=publicationStatus==='all'||(publicationStatus==='published'?publication.status==='published':publication.status!=='published');
    const visible=related&&status&&publication.searchText.includes(query);
    publication.node.hidden=!visible;
    if(visible)count++;
  });
  document.querySelector('#publications-empty').hidden=count>0;
  document.querySelector('#publication-count').textContent=`${count} publications shown`;
}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  category=button.dataset.filter;
  document.querySelectorAll('.filter').forEach(candidate=>{const active=candidate===button;candidate.classList.toggle('active',active);candidate.setAttribute('aria-pressed',String(active));});
  renderProjects();
}));
document.querySelectorAll('.pub-tab').forEach(button=>button.addEventListener('click',()=>{publicationStatus=button.dataset.status;syncPublicationTabs();renderPublications();}));
search.addEventListener('input',renderPublications);
document.querySelector('#clear-project-filter').addEventListener('click',()=>{
  relatedProject=null;publicationStatus='all';search.value='';
  const url=new URL(location.href);url.searchParams.delete('project');history.replaceState(null,'',url);
  renderPublicationContext();syncPublicationTabs();renderPublications();
});
function redirectLegacyProject(){
  if(!location.hash.startsWith('#project/'))return;
  let id;try{id=decodeURIComponent(location.hash.slice(9));}catch{return;}
  if(projects.some(project=>project.id===id))location.replace(new URL(projectUrl(id),document.baseURI).href);
}
addEventListener('hashchange',redirectLegacyProject);
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));navigation.classList.toggle('open',open);});
navigation.addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');navigation.classList.remove('open');}});
document.addEventListener('contextmenu',event=>{if(event.target.closest('img,video'))event.preventDefault();});
renderProjects();renderPublicationContext();syncPublicationTabs();renderPublications();
document.documentElement.classList.add('js-enabled');
document.querySelector('.filter-row').hidden=false;
document.querySelector('.publication-tools').hidden=false;
menuButton.hidden=false;
redirectLegacyProject();
