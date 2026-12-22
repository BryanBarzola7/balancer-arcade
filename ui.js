const $=id=>document.getElementById(id);
const ctx=document.querySelector('canvas').getContext('2d');
const names={'round-robin':'Round robin','least-connections':'Least outstanding','least-work':'Least work'};
function draw(){
 const load=+$('load').value,policy=$('policy').value,failure=$('failure').checked;
 $('load-val').textContent=load;
 const r=simulate({load,policy,failure});
 const x=t=>45+890*t/179,y=n=>260-220*n/30;
 ctx.clearRect(0,0,960,300);ctx.font='16px monospace';
 if(failure){ctx.fillStyle='#3a2b34';ctx.fillRect(x(45),34,x(95)-x(45),226);}
 for(let t=0;t<=150;t+=30){ctx.fillStyle='#b5c6de';ctx.fillText(t+'ms',x(t),286);ctx.strokeStyle='#334860';ctx.beginPath();ctx.moveTo(x(t),35);ctx.lineTo(x(t),260);ctx.stroke();}
 for(let n=0;n<=30;n+=10){ctx.fillStyle='#b5c6de';ctx.fillText(n,6,y(n));}
 ['#ffbe77','#86e8bc','#83b5ff'].forEach((color,i)=>{
  ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();r.samples.forEach((s,j)=>j?ctx.lineTo(x(s.t),y(s.depth[i])):ctx.moveTo(x(s.t),y(s.depth[i])));ctx.stroke();
 });
 $('stats').innerHTML=[['Completed',r.completed+'/'+r.created],['Dropped',r.dropped],['P95 latency',r.p95===null?'—':r.p95+' ms'],['Still queued',r.remaining]].map(([k,v])=>'<div><small>'+k+'</small><br><b>'+v+'</b></div>').join('');
 $('goal').textContent=load===5&&failure?(r.completed>=480&&r.p95<=20?'Challenge cleared!':'Challenge: complete at least 480 of 600 with P95 at or below 20 ms.'):'Practice mode. Start the incident challenge to restore fixed conditions.';
 $('compare').innerHTML=Object.entries(names).map(([key,label])=>{const s=simulate({load,policy:key,failure});return '<div class="card"><strong>'+label+'</strong><span>'+s.completed+' complete · '+s.dropped+' drops</span><span>P95 '+s.p95+' ms</span></div>';}).join('');
}
document.querySelectorAll('input,select').forEach(e=>e.oninput=draw);
$('challenge').onclick=()=>{$('load').value=5;$('failure').checked=true;$('policy').value='round-robin';draw();};draw();
