document.querySelectorAll('.year').forEach(e=>e.textContent=new Date().getFullYear());
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
if(toggle&&nav)toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});
const current=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active');});
const filterButtons=document.querySelectorAll('.filter-btn'),products=document.querySelectorAll('.product-card');
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');products.forEach(p=>p.hidden=btn.dataset.filter!=='all'&&p.dataset.category!==btn.dataset.filter);}));
const form=document.getElementById('contact-form');
if(form){const params=new URLSearchParams(location.search),item=params.get('item');if(item)document.getElementById('message').value='I would like to know more about: '+item;
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent('Toy Shop enquiry from '+d.get('name'));const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nEnquiry: '+d.get('interest')+'\n\nMessage:\n'+d.get('message'));document.getElementById('form-note').textContent='Your email app should open with your message ready. Update the recipient address in script.js before publishing.';location.href='mailto:hello@toyshop.example?subject='+subject+'&body='+body;});}