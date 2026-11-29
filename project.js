"use strict";
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
menuButton.addEventListener('click',()=>{
  const open=menuButton.getAttribute('aria-expanded')!=='true';
  menuButton.setAttribute('aria-expanded',String(open));
  navigation.classList.toggle('open',open);
});
navigation.addEventListener('click',event=>{
  if(event.target.closest('a')){
    menuButton.setAttribute('aria-expanded','false');
    navigation.classList.remove('open');
  }
});
document.addEventListener('contextmenu',event=>{
  if(event.target.closest('img,video'))event.preventDefault();
});

document.documentElement.classList.add('js-enabled');
menuButton.hidden=false;
