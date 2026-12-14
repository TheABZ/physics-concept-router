'use strict';

window.PhysicsDiagrams=(()=>{
  const {sin,cos,PI,exp,sqrt,abs}=Math;
  const ink='currentColor',blue='var(--trace)',mint='var(--flow)',gold='var(--signal)';
  const line=(x,y,u,v,c=ink,dash='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-dasharray="${dash||'none'}"/>`;
  const path=(d,c=ink,attrs='')=>`<path d="${d}" stroke="${c}" ${attrs}/>`;
  const dot=(x,y,r=4,c=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const text=(x,y,s,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}">${s}</text>`;
  function arrow(x,y,u,v,c) {
    const a=Math.atan2(v-y,u-x),l=Math.min(10,Math.hypot(v-y,u-x)/3);
    return line(x,y,u,v,c)+[-.45,.45].map(b=>line(u,v,u-l*cos(a+b),v-l*sin(a+b),c)).join('');
  }
  const curve=fn=>Array.from({length:161},(_,i)=>(i?'L':'M')+fn(i/160).map(x=>x.toFixed(2)).join(' ')).join('');
  const fmt=x=>Number(x.toPrecision(3));
  const title={circuit:'Circuit bench',incline:'Forces on an incline',waves:'Standing waves',
    lens:'Thin-lens rays',well:'Quantum well',field:'Electric & magnetic fields',derive:'Derivation map'};
  function suggested(topic,section) {
    if (section.id==='electrical-resonance' || ['kirchhoff','capacitance','pn-junction','faraday','hall-effect'].includes(topic.id)) return 'circuit';
    if (['magnetism','maxwell','electrostatics'].includes(topic.id)) return 'field';
    if (['newton','work-energy'].includes(topic.id)) return 'incline';
    if (topic.id==='refraction') return 'lens';
    if (['standing-waves','resonance','interference'].includes(topic.id)) return 'waves';
    if (['schrodinger','uncertainty','quantum-tunneling'].includes(topic.id)) return 'well';
    return 'derive';
  }

  // Step response of an ideal series loop. Switching off replaces the
  // source with a short and starts from the previous DC equilibrium.
  function response({V,R,C,L,mode,on}) {
    const c=C*1e-6,l=L*1e-3,delta=on?V:-V,base=on?0:V;
    let duration,value;
    if (mode==='DC') {
      duration=1;
      value=()=>[on?V:0,on?V/R:0];
    } else if (mode==='RC') {
      duration=5*R*c;
      value=t=>[base+delta*(1-exp(-t/(R*c))),delta/R*exp(-t/(R*c))];
    } else if (mode==='RL') {
      duration=5*l/R;
      value=t=>[delta*exp(-t*R/l),(base+delta*(1-exp(-t*R/l)))/R];
    } else {
      const a=R/(2*l),w2=1/(l*c),d=a*a-w2,w=sqrt(abs(d));
      duration=6/(d>0?w2/(a+w):a);
      value=t=>{
        let f,g;
        if (abs(d)<1e-8*w2) {
          f=exp(-a*t);g=t*f;
        } else if (d>0) {
          const slow=exp((-a+w)*t),fast=exp((-a-w)*t);
          f=(slow+fast)/2;g=(slow-fast)/(2*w);
        } else {
          f=exp(-a*t)*cos(w*t);g=exp(-a*t)*sin(w*t)/w;
        }
        return [base+delta*(1-f-a*g),delta*g/l];
      };
    }
    return {duration,value};
  }

  function circuit(p,step) {
    const {mode,on,R,V,C}=p,cap=mode.includes('C') && mode!=='DC',coil=mode.includes('L');
    const {duration,value}=response(p);
    const voltage=cap?'V꜀':coil?'Vʟ':'Vᵣ';
    const graph=(x,y)=>[38+x*416,265-y*43];
    const samples=Array.from({length:161},(_,i)=>value(i/160*duration));
    const peak=[0,1].map(k=>Math.max(.000001,...samples.map(r=>abs(r[k]))));
    const traces=[blue,mint].map((color,k)=>path(curve(x=>graph(x,samples[Math.round(x*160)][k]/peak[k])),color)).join('');
    const wire='M49 92V42H108M154 42H194l7 -10 14 20 14 -20 14 20 14 -20 7 10H299M345 42H430V92M430 108V151H'+(coil?'280M184 151H':'')+'49V108';
    const bulb='M299 42H345';
    const diagram=path(wire)+path(bulb,ink,'opacity=".25"')+
      line(31,92,67,92)+line(39,108,59,108)+text(23,81,'+',blue)+
      dot(108,42)+dot(154,42)+line(108,42,154,on?42:17,step===0?gold:ink)+
      (on?'':path('M154 42V65H86V151',mint))+text(115,87,on?'ON':'OFF',step===0?gold:ink)+
      text(228,21,'R',step===1?gold:ink)+
      (coil?path('M280 151'+('a12 12 0 0 1 -24 0').repeat(4),step===2?gold:blue,'stroke-width="3"')+text(232,123,'L',blue):'')+
      (cap?line(405,92,455,92,blue)+line(405,108,455,108,blue)+text(389,104,'C',blue):line(430,92,430,108))+
      text(38,201,voltage+' (V)',blue,'start')+text(240,201,'I (mA)',mint)+text(456,201,'t (ms)',ink,'end')+
      line(38,214,38,314)+line(38,265,454,265,ink,'5 6')+traces+
      text(38,335,'0',ink)+text(455,335,fmt(duration*1000),ink,'end')+
      text(245,335,'±'+fmt(peak[0])+' V  ·  ±'+fmt(peak[1]*1000)+' mA');
    return {diagram,height:348,frame:x=>{
      const [v,i]=value(x*duration);
      const charge=cap?Math.min(8,Math.round(6*abs(v)/V)):0;
      const light=Math.min(1,i*i*R/4);
      const route=(on?'M49 92V42H':'M86 151V65H154V42H')+'194l7 -10 14 20 14 -20 14 20 14 -20 7 10H299M345 42H430V92M430 108V151H'+(coil?'280M184 151H':'')+(on?'49V108':'86');
      const dots=abs(i)<.00001?'':path(route,mint,`stroke-width="5" stroke-dasharray="1 19" stroke-dashoffset="${-Math.sign(i)*x*300}" opacity="${Math.min(1,abs(i)*80)}"`);
      const cursor=38+x*416;
      return [dots+dot(322,42,21,gold).replace('/>',` opacity="${light}"/>`)+
        path('M301 42a21 21 0 1 0 42 0a21 21 0 1 0 -42 0M307 27l30 30M307 57l30 -30',step===1?gold:ink)+
        Array.from({length:charge},(_,j)=>dot(409+j*6,86,2.5,v>=0?gold:mint)+dot(409+j*6,114,2.5,v>=0?mint:gold)).join('')+
        line(cursor,214,cursor,316,gold,'4 4')+dot(cursor,265-v/peak[0]*43,5,blue)+dot(cursor,265-i/peak[1]*43,5,mint),
        [voltage+' = '+fmt(v)+' V','I = '+fmt(i*1000)+' mA','t = '+fmt(x*duration*1000)+' ms']];
    },steps:[
      'Toggle the supply. Each run begins at the opposite steady state. Off keeps a return path for discharge.',
      'Dots follow conventional current. The lamp indicates power I²R in the resistor. Raise R and compare the peak current.',
      {RC:'The plates accumulate equal and opposite charge. At t = RC, a charging capacitor reaches 63.2% of the supply.',
       RL:'Inductance resists changes in current. At t = L/R, current reaches 63.2% of its final value after switch-on.',
       RLC:'Energy moves between the inductor and capacitor. Lower R to see overshoot and possible current reversal.',
       DC:'With no energy storage, the current immediately follows I = V/R.'}[mode],
      'Read the voltage and current at the cursor using the two separate vertical scales. Sweep time to inspect the transient.'
    ]};
  }

  function incline({angle,mass},step) {
    const a=angle*PI/180,s=sin(a),c=cos(a),g=mass*9.81,len=64+mass*6;
    const x=232,y=163,vector=(u,v,col,label)=>{
      const end=[x+u*len,y+v*len];
      return arrow(x,y,...end,col)+text(end[0]+(u>0?22:-23),end[1]+(v>0?17:-6),label,col);
    };
    const diagram=path(`M${x-175*c+19*s} ${y+175*s+19*c}l${350*c} ${-350*s}v${350*s}Z`,blue)+
      `<rect x="202" y="144" width="60" height="38" rx="4" transform="rotate(-${angle} 232 163)" fill="var(--plate)" stroke="${ink}"/>`+
      vector(0,1,step===0?gold:ink,'mg')+vector(-s*c,s*s,step===1?gold:blue,'F∥')+
      vector(c*s,c*c,step===2?gold:mint,'F⊥')+vector(-c*s,-c*c,step===3?gold:mint,'N')+
      dot(x,y)+text(24,34,angle+'°',blue,'start');
    return {diagram,height:350,values:['mg = '+fmt(g)+' N','F∥ = '+fmt(g*s)+' N','N = '+fmt(g*c)+' N'],
      steps:['Weight mg points down, regardless of the angle. This plane is frictionless.',
        'Project weight down the slope. F∥ = mg sin θ accelerates the block.',
        'The component into the surface is F⊥ = mg cos θ. These components replace weight in the force balance.',
        'The plane pushes back with N = mg cos θ. Only the parallel component accelerates the block.']};
  }

  function vibration({n,length},step,quantum) {
    const y=quantum?174:155,scale=82;
    const mode=u=>sin(n*PI*u);
    const graph=a=>curve(u=>[40+400*u,y-a*scale*mode(u)]);
    const nodes=Array.from({length:n+1},(_,i)=>dot(40+400*i/n,y,5,step===1?gold:ink)).join('');
    const diagram=line(40,y,440,y,ink,'4 5')+path('M40 55V278M440 55V278',step===0?gold:ink,'stroke-width="5"')+
      text(40,310,'0')+text(440,310,'L')+text(36,32,quantum?'ψₙ':'y',blue)+text(240,32,'n = '+n)+
      (quantum?text(424,32,'|ψₙ|²',mint)+path(curve(u=>[40+400*u,y-111*mode(u)**2]),step===3?gold:mint):
        [1,-1].map(a=>path(graph(a),mint,'stroke-dasharray="5 6"')).join(''))+nodes;
    const values=quantum?['Width '+length+' nm','Eₙ = '+fmt(.37603*n*n/(length*length))+' eV',n-1+' inner nodes']:
      ['λ = '+fmt(2*length/n)+' m','f = '+fmt(n*20/(2*length))+' Hz','v = 20 m/s'];
    return {diagram,height:330,frame:x=>[path(graph(quantum?1:cos(2*PI*x)),step===2?gold:blue,'stroke-width="4"'),values],
      animate:!quantum,steps:quantum?['For an electron in an infinite well the wavefunction vanishes at both walls.',
        'Count the internal nodes. The nth stationary state has n − 1 of them.',
        'The signed wavefunction follows sin(nπx/L). Curves use separate peak scales.',
        'Probability density is the squared magnitude. Doubling the width quarters the energy at fixed n.']:
        ['Both ends are fixed. Their displacement stays zero throughout a cycle.',
         'The string fits n half wavelengths. Neighbouring nodes are λ/2 apart.',
         'Compare both extremes. Adjacent loops oscillate in opposite directions. Playback shows one slowed cycle.',
         'With wave speed fixed, f = nv/(2L). Double the length and the frequency halves.']};
  }

  function lens({u,f},step) {
    const v=u===f?Infinity:f*u/(u-f),m=-v/u;
    const scale=198/Math.max(u,2*f,Number.isFinite(v)?abs(v):0),h=Math.min(62,107/Math.max(1,Number.isFinite(m)?abs(m):1));
    const x=240-u*scale,y=165-h,end=Number.isFinite(v)?240+v*scale:440;
    const image=Number.isFinite(v)?165-m*h:165;
    const ray=(slope,b,col)=>line(240,b,450,b+210*slope,col)+(v<0?line(240,b,end,image,col,'5 5'):'');
    const diagram=line(12,165,468,165,ink,'6 6')+path('M240 20Q205 165 240 310Q275 165 240 20Z',blue,'fill="var(--plate)"')+
      [1,-1].map(k=>dot(240+k*f*scale,165)+text(240+k*f*scale,189,'F')).join('')+
      arrow(x,165,x,y,step===0?gold:ink)+text(x,211,'O')+
      line(x,y,240,y,step===1?gold:blue)+ray(h/(f*scale),y,step===1?gold:blue)+
      line(x,y,240,165,step===2?gold:mint)+ray(h/(u*scale),165,step===2?gold:mint)+
      (Number.isFinite(v)?arrow(end,165,end,image,step===3?gold:ink)+text(end,image+(m<0?24:-14),'I'):text(345,40,'∞'));
    return {diagram,height:330,values:['u = '+u+' cm','v = '+(Number.isFinite(v)?fmt(v)+' cm':'∞'),v<0?'Virtual · upright':u===f?'Parallel rays':'Real · inverted'],
      steps:['Place the object O to the left of a converging lens. F marks each focal point.',
        'A parallel ray bends through the far focus. The scale adapts to the image distance.',
        'A ray through the optical centre travels straight. Dashed extensions trace a virtual image.',
        'The rays locate I using 1/f = 1/u + 1/v. At u = f they emerge parallel.']};
  }

  function field({charge,current,radius},step) {
    let diagram=text(122,38,'Electric field',blue)+text(356,38,'Magnetic field',mint);
    for (let j=0;j<12;j++) {
      const a=j*PI/6,point=r=>[122+r*cos(a),165+r*sin(a)];
      if (charge) diagram+=line(...point(23),...point(100),blue)+arrow(...point(60),...point(charge>0?79:41),step===1?gold:blue);
    }
    if (current) for (let r=34;r<=100;r+=22) {
      diagram+=`<circle cx="356" cy="165" r="${r}" stroke="${mint}"/>`+arrow(366,165-r,current>0?345:387,165-r,step===2?gold:mint);
    }
    diagram+=dot(122,165,18,blue)+text(122,171,charge>0?'+':charge<0?'−':'0','var(--plate)')+
      dot(356,165,18,mint)+text(356,171,current>0?'•':current<0?'×':'0','var(--plate)')+
      [122,356].map(x=>dot(x+radius*5,165,6,gold)).join('')+text(240,295,'Probe radius · '+radius+' cm',gold);
    return {diagram,height:320,values:['|E| = '+fmt(8.988*abs(charge)/(radius/100)**2)+' N/C','|B| = '+fmt(.2*abs(current)/(radius/100))+' μT'],
      steps:['Compare a point charge and a separate long straight wire in vacuum. Gold dots mark equal distances.',
        'Positive charge produces an outward radial field. Reverse the charge and watch the arrows.',
        'Point your right thumb along the current. A dot means out of the page, a cross into it. Your fingers curl along the field.',
        'Double the probe radius. The electric field falls by four, while the magnetic field halves.']};
  }

  const controls={
    circuit:[['V','Supply',1,18,9,'V'],['R','Resistance',5,100,15,'Ω'],['C','Capacitance',25,400,100,'μF',5],['L','Inductance',5,100,40,'mH']],
    incline:[['angle','Slope',0,55,27,'°'],['mass','Mass',1,6,3,'kg']],
    waves:[['n','Harmonic',1,5,2,''],['length','Length',1,10,4,'m']],
    well:[['n','State',1,5,1,''],['length','Width',1,10,2,'nm']],
    field:[['charge','Charge',-5,5,2,'nC'],['current','Current',-10,10,4,'A'],['radius','Probe radius',5,20,13,'cm']],
    lens:[['u','Object distance',5,60,30,'cm'],['f','Focal length',5,20,12,'cm']],
    derive:[]
  };
  function mount(host,topic,section) {
    const initial=suggested(topic,section);
    host.innerHTML=`<div class="lab-bar"><h3>Physics Sandbox</h3><button class="button" data-blueprint aria-pressed="false">Blueprint</button></div>
      <label class="lab-select">Visual Animation Walkthrough<select aria-label="Physics sandbox model">
      ${Object.entries(title).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label>
      <div class="lab-grid"><div class="lab-display"><div class="lab-scene"></div><div class="lab-values"></div>
      <div class="lab-play"><button class="button">Play</button><input type="range" aria-label="Playback position" min="0" max="1000" value="0"></div></div>
      <div class="lab-control"></div></div>
      <div class="lab-guide"><div class="lab-bar"><button class="button" data-step="-1">← Back</button>
      <b></b><button class="button" data-step="1">Next →</button></div><p aria-live="polite"></p></div>`;
    const find=s=>host.querySelector(s),select=find('select'),inputs=find('.lab-control'),screen=find('.lab-scene');
    const play=find('.lab-play button'),time=find('.lab-play input'),theme=find('[data-blueprint]');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let model,params,step,scene,frame,position=0,previous=0;
    select.value=initial;
    theme.onclick=()=>theme.setAttribute('aria-pressed',host.classList.toggle('blueprint'));
    function pause() {
      cancelAnimationFrame(frame);
      frame=0;
      play.textContent=position===1?'Replay':'Play';
    }
    function paint(t) {
      position=t;
      time.value=Math.round(t*1000);
      const [drawing,values]=scene.frame?scene.frame(t):['',scene.values];
      if (scene.frame) screen.querySelector('g').innerHTML=drawing;
      find('.lab-values').innerHTML=values.map(v=>'<b>'+esc(v)+'</b>').join('');
    }
    function tick(now) {
      if (!host.isConnected || host.closest('[hidden]') || document.hidden) return pause();
      if (now-previous>=32) {
        paint(Math.min(1,position+Math.min(80,now-previous)/(model==='waves'?3200:8000)));
        previous=now;
      }
      if (position>=1 && model!=='waves') return pause();
      if (position>=1) position=0;
      frame=requestAnimationFrame(tick);
    }
    function run() {
      pause();
      if (position>=1) paint(0);
      previous=performance.now();
      play.textContent='Pause';
      frame=requestAnimationFrame(tick);
    }
    play.onclick=()=>frame?pause():run();
    time.oninput=()=>{paint(+time.value/1000);pause();};
    function derive() {
      const {steps}=PhysicsTutor.answer(topic,section,'derive');
      const labels=['Regime','Mechanism','Derive','Check units'];
      const diagram=labels.map((label,i)=>{
        const x=i%2?350:130,y=i<2?62:160,c=i===step?gold:ink;
        return `<rect x="${x-93}" y="${y-30}" width="186" height="60" rx="12" stroke="${c}" fill="var(--plate)"/>`+
          text(x,y+6,(i+1)+' · '+label,c);
      }).join('')+arrow(225,62,255,62,blue)+path('M350 94V110H130',blue)+arrow(130,110,130,128,blue)+arrow(225,160,255,160,blue);
      return {diagram,height:220,steps:[steps[0],steps[1],steps[2],steps[3]+'  '+steps[4]],values:[]};
    }
    function update() {
      scene=({circuit,field,lens,incline,derive,waves:()=>vibration(params,step,false),well:()=>vibration(params,step,true)})[model](params,step);
      screen.innerHTML=`<svg role="img" aria-label="${title[model]}" viewBox="0 0 480 ${scene.height}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6">${scene.diagram}<g></g></svg>`;
      find('.lab-play').hidden=!scene.frame || scene.animate===false;
      find('.lab-guide b').textContent='Step '+(step+1)+' / 4';
      find('[data-step="-1"]').disabled=step===0;
      find('[data-step="1"]').disabled=step===3;
      find('.lab-guide p').innerHTML=PhysicsMath.inline(scene.steps[step]);
      paint(position);
    }
    for (const b of host.querySelectorAll('[data-step]')) b.onclick=()=>{
      step+=Number(b.dataset.step);
      if (model==='waves' || model==='circuit') {
        position=[0,.08,.25,1][step];
        pause();
      }
      update();
    };
    function restart() {
      position=reduced ? .18 : 0;
      update();
      if (!find('.lab-play').hidden && !reduced) run();
    }
    function setup() {
      pause();
      model=select.value;
      step=0;
      params={mode:section.id==='electrical-resonance'?'RLC':'RC',on:true};
      inputs.innerHTML=(model==='circuit'?`<div class="lab-bar"><select aria-label="Circuit type">
        ${['DC','RC','RL','RLC'].map(m=>'<option>'+m+'</option>').join('')}</select>
        <button class="button" data-power aria-pressed="true">Supply on</button></div>`:'')+
        controls[model].map(([id,name,min,max,value,unit,increment=1])=>{
          params[id]=value;
          return `<label><span>${name} <b>${value} ${unit}</b></span><input data-param="${id}" aria-label="${name}" type="range"
            min="${min}" max="${max}" step="${increment}" value="${value}"></label>`;
        }).join('')+(model==='derive'?'<div><small>ACTIVE SUB-CASE</small><h4>'+esc(section.short)+'</h4>'+PhysicsMath.display(section.equation)+'</div>':'');
      if (model==='circuit') {
        const mode=inputs.querySelector('select'),power=find('[data-power]');
        mode.value=params.mode;
        mode.onchange=()=>{
          params.mode=mode.value;
          find('[data-param=C]').closest('label').hidden=!['RC','RLC'].includes(params.mode);
          find('[data-param=L]').closest('label').hidden=!params.mode.includes('L');
          step=0;
          restart();
        };
        power.onclick=()=>{
          params.on=!params.on;
          power.setAttribute('aria-pressed',params.on);
          power.textContent=params.on?'Supply on':'Supply off';
          restart();
        };
        mode.onchange();
      } else restart();
      inputs.oninput=e=>{
        const key=e.target.dataset.param;
        if (!key) return;
        const unit=controls[model].find(row=>row[0]===key)[5];
        params[key]=+e.target.value;
        e.target.previousElementSibling.querySelector('b').textContent=params[key]+' '+unit;
        if (model==='circuit' && position===1) restart();
        else update();
      };
    }
    select.onchange=setup;
    setup();
  }
  return {mount,response};
})();
