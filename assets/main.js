(function(){
var d=document,root=d.documentElement;
var burger=d.querySelector('.burger'),drawer=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay'),closeBtn=d.querySelector('.mob-close');
function setOpen(o){
  if(!drawer)return;
  drawer.classList.toggle('on',o);ov.classList.toggle('on',o);
  burger.setAttribute('aria-expanded',o?'true':'false');
  root.style.overflow=o?'hidden':'';
  if(o&&closeBtn)closeBtn.focus();else if(burger)burger.focus();
}
if(burger){burger.addEventListener('click',function(){setOpen(true)});}
if(closeBtn){closeBtn.addEventListener('click',function(){setOpen(false)});}
if(ov){ov.addEventListener('click',function(){setOpen(false)});}
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer&&drawer.classList.contains('on'))setOpen(false);});
if(window.matchMedia){var mq=window.matchMedia('(min-width:901px)');var h=function(){if(mq.matches&&drawer&&drawer.classList.contains('on')){drawer.classList.remove('on');ov.classList.remove('on');root.style.overflow='';}};if(mq.addEventListener)mq.addEventListener('change',h);}
})();
