const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.navlinks');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');nav.classList.add('open');}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const filters=document.querySelectorAll('.filter'),projects=document.querySelectorAll('.project');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});projects.forEach(p=>{p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter;});}));
const dialog=document.getElementById('project-dialog');document.getElementById('mips-detail').addEventListener('click',()=>dialog.showModal());dialog.querySelectorAll('.close-dialog,.close-dialog-bottom').forEach(b=>b.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.getElementById('contact-form').addEventListener('submit',e=>{
  e.preventDefault();
  const form=new FormData(e.target);
  const body=['Hello Abdul Hanan! I have a website project enquiry.','','Name: '+form.get('name'),'Email: '+form.get('email'),'','Project details:',form.get('message')].join('\n');
  window.location.href='https://wa.me/923495840835?text='+encodeURIComponent(body);
});
const cvDialog=document.getElementById('cv-dialog');
document.getElementById('preview-cv').addEventListener('click',()=>cvDialog.showModal());
cvDialog.querySelector('.cv-close').addEventListener('click',()=>cvDialog.close());
document.getElementById('cv-modal-download').addEventListener('click',()=>document.getElementById('download-cv').click());
cvDialog.addEventListener('click',e=>{if(e.target===cvDialog){const r=cvDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cvDialog.close();}});
