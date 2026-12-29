const btn=document.getElementById('lang');
function set(f){document.body.classList.toggle('isfa',f);btn.textContent=f?'English':'فارسی';try{localStorage.setItem('fa',f?'1':'')}catch(e){}}
btn.addEventListener('click',()=>set(!document.body.classList.contains('isfa')));
try{set(localStorage.getItem('fa')==='1')}catch(e){}
