
const $=s=>document.querySelector(s)||document.createElement('i'),$$=s=>[...document.querySelectorAll(s)];
/* navigation: текущая страница */
const cur=location.pathname.split('/').pop()||'index.html';
$$('nav a').forEach(a=>{if(a.getAttribute('href')===cur||(cur===''&&a.getAttribute('href')==='index.html'))a.setAttribute('aria-current','page')});
/* animated headline */
const h1=$('#h1');if(h1.textContent)h1.innerHTML=h1.textContent.split(' ').map((w,i)=>`<span style="animation-delay:${i*90}ms">${w}</span>`).join(' ');
/* theme */
try{const sv=localStorage.getItem('tq-theme');if(sv)document.documentElement.dataset.theme=sv}catch(e){}
$('#theme').onclick=()=>{const d=document.documentElement,dark=getComputedStyle(d).getPropertyValue('--bg').trim()==='#0d1526';d.dataset.theme=dark?'light':'dark';try{localStorage.setItem('tq-theme',d.dataset.theme)}catch(e){}};
/* scroll reveal + counters */
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('vis');
e.target.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n;let c=0;const t=setInterval(()=>{c+=Math.ceil(n/30);if(c>=n){c=n;clearInterval(t)}b.textContent=c},40)});io.unobserve(e.target)}),{threshold:.2});
$$('.rv').forEach(el=>{el.classList.remove('vis');io.observe(el)})}
/* 3D tilt */
$$('.tilt').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`};c.onmouseleave=()=>c.style.transform=''});
/* filter */
$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('#uc .card').forEach(c=>c.style.display=b.dataset.f==='all'||c.dataset.c===b.dataset.f?'':'none')});
/* calculator */
function calc(){const m=+$('#min').value,k=+$('#plan').value;$('#minv').textContent=m.toLocaleString('ru-RU');$('#price').textContent=Math.round(m*0.9*k).toLocaleString('ru-RU')+' ₸'}
$('#min').oninput=$('#plan').onchange=calc;calc();
/* modal */
$$('[data-t]').forEach(b=>b.onclick=()=>{$('#dav').textContent=b.dataset.n[0];$('#dn').textContent=b.dataset.n;$('#dr').textContent=b.dataset.r;$('#dt').textContent=b.dataset.t;$('#dlg').showModal()});
/* waveform that reacts to typing and pointer */
let energy=0;const cv=$('#wave'),mini=$('#mini');
function draw(c,amp,t,lw){const x=c.getContext('2d'),w=c.width=c.clientWidth*devicePixelRatio,h=c.height=c.clientHeight*devicePixelRatio;
x.clearRect(0,0,w,h);const col=getComputedStyle(document.documentElement).getPropertyValue('--acc').trim();
for(let k=0;k<4;k++){x.beginPath();x.strokeStyle=col;x.globalAlpha=.15+k*.2;x.lineWidth=lw*devicePixelRatio;
for(let i=0;i<=w;i+=6){const y=h/2+Math.sin(i/(90+k*40)+t*(1+k*.4))*(h*.12+amp*h*.25)*(1-k*.18);i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}}
let t=0;(function loop(){t+=.02;energy*=.95;if(document.getElementById('wave'))draw(cv,energy,t,2);if(document.getElementById('mini'))draw(mini,energy,t,2);requestAnimationFrame(loop)})();
addEventListener('pointermove',e=>energy=Math.min(1,energy+Math.abs(e.movementX)/400));
/* demo analysis */
const ach={n:0};
$('#txt').oninput=()=>{energy=Math.min(1,energy+.5);const s=$('#txt').value,kz=(s.match(/[әіңғүұқөһ]/gi)||[]).length,ru=(s.match(/[а-яё]/gi)||[]).length,la=(s.match(/[a-z]/gi)||[]).length,tot=kz+ru+la;
const p=tot?Math.round(kz/tot*100):0;$('#kzp').textContent=p+'%';$('#kzbar').style.width=p+'%';
$('#lang').textContent=!tot?'—':la>ru+kz?'English':kz>0?(ru>kz*2?'Смешанный (kk + ru)':'Қазақша'):'Русский';
const pos=/спасибо|рахмет|отлично|супер|жақсы/i.test(s),neg=/плохо|ужас|жаман|не работает|проблем/i.test(s);
$('#mood').textContent=!s?'—':pos&&!neg?'Позитивное':neg&&!pos?'Негативное':'Нейтральное'};
$('#score').onclick=()=>{ach.n++;$('#ach').textContent=ach.n<3?`Баллы: ${ach.n*10}. Нужно ещё ${3-ach.n}`:'Достижение «Полиглот» открыто'};
/* form validation */
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim(),m=$('#em').value.trim(),s=$('#ms').value.trim();
$('#e1').textContent=n.length<2?'Введите имя, минимум 2 символа.':'';
$('#e2').textContent=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)?'':'Укажите email в формате name@mail.kz.';
$('#e3').textContent=s.length<10?'Опишите задачу, минимум 10 символов.':'';
$('#done').textContent=($$('.err').every(x=>!x.textContent))?'Заявка отправлена. Ответим в течение дня.':''};
reveal();
