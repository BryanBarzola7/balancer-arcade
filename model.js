// A reproducible workload. Server speed is work units per millisecond.
// All arrivals at a tick are dispatched before service; failures drop outstanding work.
function simulate({policy='round-robin',load=6,failure=true,seconds=180}={}) {
  const servers=[{speed:8,q:[],done:0},{speed:4,q:[],done:0},{speed:2,q:[],done:0}];
  const samples=[],latencies=[];
  let dropped=0,created=0,cursor=0;
  const online=(i,t)=>!(failure&&i===0&&t>=45&&t<95);
  for(let t=0;t<seconds;t++){
    if(t===45&&failure){dropped+=servers[0].q.length;servers[0].q=[];}
    const active=servers.map((s,i)=>i).filter(i=>online(i,t));
    const arrivals=t<120?load:0;
    for(let k=0;k<arrivals;k++){
      let i;
      if(policy==='round-robin'){i=active[cursor%active.length];cursor++;}
      else if(policy==='least-connections'){
        i=active.reduce((a,b)=>servers[b].q.length<servers[a].q.length?b:a);
      }else{
        const work=i=>servers[i].q.reduce((sum,j)=>sum+j.remaining,0)/servers[i].speed;
        i=active.reduce((a,b)=>work(b)<work(a)?b:a);
      }
      const demand=1+(created*7%5);
      created++;
      if(servers[i].q.length>=30){dropped++;continue;}
      servers[i].q.push({born:t,remaining:demand});
    }
    servers.forEach((s,i)=>{
      if(!online(i,t))return;
      let budget=s.speed;
      while(budget&&s.q.length){
        let job=s.q[0],used=Math.min(budget,job.remaining);
        budget-=used;job.remaining-=used;
        if(!job.remaining){s.q.shift();s.done++;latencies.push(t-job.born+1);}
      }
    });
    samples.push({t,depth:servers.map(s=>s.q.length),done:servers.map(s=>s.done),dropped});
  }
  latencies.sort((a,b)=>a-b);
  const remaining=servers.reduce((n,s)=>n+s.q.length,0);
  const p95=latencies.length?latencies[Math.ceil(latencies.length*.95)-1]:null;
  return {samples,created,dropped,completed:latencies.length,remaining,p95,doneByServer:servers.map(s=>s.done)};
}
if(typeof module!=='undefined')module.exports={simulate};
