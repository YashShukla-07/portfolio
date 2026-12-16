const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menu');menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'×':'☰'});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.textContent='☰'}));
const theme=$('#theme');theme.addEventListener('click',()=>{document.body.classList.toggle('light');theme.textContent=document.body.classList.contains('light')?'☀':'◐';localStorage.setItem('ys-theme',document.body.classList.contains('light')?'light':'dark')});
if(localStorage.getItem('ys-theme')==='light'){document.body.classList.add('light');theme.textContent='☀'}
addEventListener('scroll',()=>{let max=document.documentElement.scrollHeight-innerHeight;$('#progressBar').style.width=(max?scrollY/max*100:0)+'%'},{passive:true});
const rev=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');rev.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(e=>rev.observe(e));
const activeObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});$$('main section[id]').forEach(s=>activeObs.observe(s));
const ideas={understand:'Understand the problem before reaching for a solution.',design:'Design around the real need, clear boundaries and intended outcome.',optimize:'Respect resources. Aim for the best result without unnecessary complexity.',verify:'Test assumptions and validate results instead of trusting appearances.',evolve:'Improve continuously, but keep changes controlled, explainable and reversible.'};
$$('.orbit-node').forEach(n=>n.addEventListener('click',()=>{$$('.orbit-node').forEach(x=>x.classList.remove('selected'));n.classList.add('selected');$('#orbitText').textContent=ideas[n.dataset.idea]}));
const principles=[
['Understand the whole system.','Before changing a component, understand the system around it — its purpose, dependencies, constraints and behaviour. Context matters more than quick assumptions.','◎',['Context','Connections','Clarity']],
['Design with purpose.','A solution should exist for a reason. Define the problem, intended outcome and boundaries first, then choose the simplest design that genuinely solves it.','⌘',['Purpose','Architecture','Action']],
['Respect resources.','Performance is part of good design. Memory, compute, time and complexity are limited resources. I am interested in systems that make intelligent trade-offs instead of wasting capacity.','◌',['Measure','Prioritize','Allocate']],
['Verify, don’t assume.','A system should earn trust through evidence. Test behaviour, inspect failure cases and measure outcomes. A confident answer or attractive interface is not proof that something works.','✓',['Hypothesis','Test','Evidence']],
['Evolve responsibly.','Improvement should be continuous but controlled. Changes need clear reasons, evaluation, permission where appropriate, and a way to recover when something goes wrong.','↻',['Improve','Evaluate','Recover']]
];
function setPrinciple(i){let p=principles[i];$$('.principle').forEach((b,j)=>b.classList.toggle('active',i===j));$('#principleNum').textContent='PRINCIPLE / 0'+(i+1);$('#principleTitle').textContent=p[0];$('#principleBody').textContent=p[1];$('#principleIcon').textContent=p[2];$('#flowSteps').innerHTML=p[3].map((s,j)=>(j?'<i>→</i>':'')+'<b>'+s+'</b>').join('')}
$$('.principle').forEach(b=>b.addEventListener('click',()=>setPrinciple(+b.dataset.index)));
$$('.filter').forEach(f=>f.addEventListener('click',()=>{$$('.filter').forEach(x=>x.classList.remove('active'));f.classList.add('active');$$('.work-card').forEach(c=>c.classList.toggle('hidden',f.dataset.filter!=='all'&&c.dataset.category!==f.dataset.filter))}));
const data={
vyom:['VYOM AIOS & VYOM BRAIN','AI SYSTEMS · ARCHITECTURE PROJECT',[
'PROJECT OBJECTIVE',
'Explore a mostly offline, voice-driven AI system for macOS that can turn a plain-language goal into a reviewed plan and carry out supported tasks on lower-spec hardware.',
'TECHNOLOGIES USED',
'Java 21, JavaFX, Ollama for local model inference, SQLite for persistent knowledge, and Python voice sidecars. Optional cloud model providers can be configured.',
'YOUR ROLE',
'I originated the VYOM concept and designed its product direction, interface, and layered system architecture. AI tools generated much of the implementation code; I guided and iterated on the design and behavior.',
'IMPLEMENTATION PROCESS',
'A user enters a goal → the planner proposes tool steps → the plan is validated → the approval Gate pauses on actions that need consent → tools execute → the plan and step outcomes are saved in a run journal → Vyom returns the result.',
'FEATURES',
'JavaFX orb interface; typed and voice-driven requests; local-first model routing with optional cloud providers; modular tools; inline approval for gated actions; persistent knowledge stores; and inspectable run plans and logs.',
'FINAL OUTPUT',
'A macOS AI-agent application prototype exploring the broader VYOM AIOS idea. It is not a standalone replacement operating system; the wider AIOS and Vyom Brain vision remains in development.'
].join('\n\n'),'The GitHub repository is private, and no public live demo is available yet.'],
vdrive:['V-Drive','HARDWARE + SOFTWARE · PRODUCT CONCEPT','V-Drive is a universal dual-mode USB concept. One physical storage device is intended to operate in one user-selected mode at a time: storage-backed virtual-memory extension, or persistent storage. A management layer would coordinate operating-system configuration and safe mode transitions.','Status: Concept / research. USB-backed swap is not physical RAM; performance depends on the device, interface, workload and operating system.'],
phishguard:['PhishGuard','CYBERSECURITY · SOLO ACADEMIC PROJECT',[
'PROJECT OBJECTIVE',
'Help users recognize common phishing and social-engineering warning signs by checking suspicious URLs, messages, images, and QR codes, then explain the signals and suggest safer next steps.',
'TECHNOLOGIES USED',
'Java 25, JavaFX, Maven, SQLite, JavaScript, HTML, CSS, Chrome Extension Manifest V3, ZXing, and on-device logistic-regression and Naive Bayes classifiers.',
'YOUR ROLE',
'This is my solo project. I developed the concept, interface, architecture, feature decisions, and integration. I used AI coding tools to generate and refine implementation code; no human teammates contributed.',
'IMPLEMENTATION PROCESS',
'I built the desktop interface and local SQLite storage, then connected URL, message, and image/QR analyzers to a local API. I added a Chrome companion that sends scan requests to the desktop app on the same device, followed by history, scam reports, and awareness learning features.',
'FEATURES',
'URL structure and local threat-list checks; message scam-signal analysis; QR/barcode and image checks; a Chrome companion for page, link, text, and image scans; risk explanations; local scan history and reports; awareness modules and quiz.',
'FINAL OUTPUT',
'A JavaFX desktop cybersecurity-awareness prototype and companion Chrome extension. It performs analysis locally and does not use cloud analysis. The local SQLite database is not encrypted at rest. This is an educational prototype, not a guarantee that a site or message is safe.'
].join('\n\n'),'Source code is available in the repository. There is no hosted web demo; run the desktop app and load the companion extension locally.'],
portal:['College Placement Support Portal (AiAD)','WEB APPLICATION · SOLO ACADEMIC PROJECT','Objective: make college placement information and key workflows accessible in one portal. My role: built the multi-page academic project with AI-assisted visual design. Technologies: HTML and CSS. Features: company information, recruitment schedules, student registration and college information. Final output: a multi-page placement-support portal.','No public project repository or live demo link has been provided yet.']
};
const modal=$('#modal');$$('[data-project]').forEach(b=>b.addEventListener('click',()=>{let p=data[b.dataset.project];$('#modalLabel').textContent=p[1];$('#modalTitle').textContent=p[0];$('#modalBody').textContent=p[2];$('#modalNote').textContent=p[3];$('#modalLink').hidden=b.dataset.project!=='phishguard';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}$$('[data-close]').forEach(x=>x.addEventListener('click',closeModal));addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const orbit=$('#orbit');if(matchMedia('(pointer:fine)').matches){orbit.addEventListener('pointermove',e=>{let r=orbit.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;orbit.style.transform=`rotateY(${x*5}deg) rotateX(${-y*5}deg)`});orbit.addEventListener('pointerleave',()=>orbit.style.transform='')}
const canvas=$('#network'),ctx=canvas.getContext('2d');let pts=[],raf;function resize(){let d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(d,0,0,d,0,0);pts=Array.from({length:Math.min(60,Math.floor(innerWidth/22))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2}))}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>innerWidth)p.vx*=-1;if(p.y<0||p.y>innerHeight)p.vy*=-1;ctx.fillStyle='rgba(150,170,220,.5)';ctx.fillRect(p.x,p.y,1.5,1.5)});for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){let a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){ctx.strokeStyle=`rgba(125,150,215,${(1-d/120)*.12})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(draw)}
resize();draw();addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();draw()});
