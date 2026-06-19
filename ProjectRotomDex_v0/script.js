const tabs=document.querySelectorAll('.tab');
const panels=document.querySelectorAll('.panel');
tabs.forEach(b=>b.onclick=()=>{
tabs.forEach(x=>x.classList.remove('active'));
panels.forEach(p=>p.classList.remove('active'));
b.classList.add('active');
document.getElementById(b.dataset.tab).classList.add('active');
});