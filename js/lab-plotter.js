'use strict';

window.LabPlotter=(()=>{
  const transforms={
    raw:['x',x=>x,()=>1],
    square:['x²',x=>x*x,x=>2*x],
    inverse:['1/x',x=>1/x,x=>-1/(x*x)],
    root:['√x',Math.sqrt,x=>.5/Math.sqrt(x)],
    log:['ln x',Math.log,x=>1/x]
  };
  const fmt=n=>Number.isFinite(n)?String(+n.toPrecision(6)):'—';
  function transform(x,dx,key) {
    const [,fn,d]=transforms[key];
    const v=fn(x),err=dx?Math.abs(d(x))*dx:0;
    if (dx<0 || !Number.isFinite(v+err)) throw Error('Check the transform domain and use nonnegative errors.');
    return [v,err];
  }
  // For a fixed sign of m, a line intersects every error rectangle iff
  // max(y−dy−m(x+s·dx)) <= min(y+dy−m(x−s·dx)). Intersect all pairwise bounds.
  function limits(points) {
    const lines=[];
    for (const sign of [-1,1]) {
      let lo=sign===1?0:-Infinity,hi=sign===1?Infinity:0,ok=true;
      for (const a of points) for (const b of points) {
        const d=a.x-b.x+sign*(a.dx+b.dx), v=a.y-b.y-a.dy-b.dy;
        if (d>0) lo=Math.max(lo,v/d);
        else if (d<0) hi=Math.min(hi,v/d);
        else if (v>0) ok=false;
      }
      if (!ok || lo>hi+1e-12*Math.max(1,Math.abs(lo),Math.abs(hi))) continue;
      for (const m of [lo,hi]) {
        if (!Number.isFinite(m)) return null;
        const lower=Math.max(...points.map(p=>p.y-p.dy-m*(p.x+sign*p.dx)));
        const upper=Math.min(...points.map(p=>p.y+p.dy-m*(p.x-sign*p.dx)));
        lines.push({m,c:(lower+upper)/2});
      }
    }
    return lines.length?[lines[0],lines.at(-1)]:[];
  }
  function fit(rows,tx='raw',ty='raw') {
    if (rows.length<2) throw Error('Enter at least two complete pairs.');
    const points=rows.map(([a,b,u=0,v=0])=>{
      const [x,dx]=transform(a,u,tx),[y,dy]=transform(b,v,ty);
      return {x,y,dx,dy};
    });
    const weighted=points.every(p=>p.dy>0);
    const sum=fn=>points.reduce((s,p)=>s+fn(p)*(weighted?1/p.dy**2:1),0);
    const w=sum(()=>1),x=sum(p=>p.x)/w,y=sum(p=>p.y)/w;
    const xx=sum(p=>(p.x-x)**2),yy=sum(p=>(p.y-y)**2);
    if (!(xx>0) || points.every(p=>p.x===points[0].x)) throw Error('Use at least two distinct transformed x values.');
    const m=sum(p=>(p.x-x)*(p.y-y))/xx,c=y-m*x;
    const residual=sum(p=>(p.y-m*p.x-c)**2);
    const variance=weighted?1:points.length>2?residual/(points.length-2):null;
    const dm=variance===null?null:Math.sqrt(variance/xx);
    const dc=variance===null?null:Math.sqrt(variance*(1/w+x*x/xx));
    const r2=yy && !points.every(p=>p.y===points[0].y)?1-residual/yy:null;
    if (![m,c,dm,dc,r2].every(v=>v===null || Number.isFinite(v))) throw Error('Rescale the measurements to smaller units.');
    const bounded=points.some(p=>p.dx || p.dy);
    return {points,weighted,m,c,dm,dc,r2,bounded,extremes:bounded?limits(points):[]};
  }

  function graph(result,xLabel,yLabel) {
    const {points,m,c,extremes}=result;
    const range=key=>{
      const a=Math.min(...points.map(p=>p[key]-p['d'+key]));
      const b=Math.max(...points.map(p=>p[key]+p['d'+key]));
      const pad=(b-a || Math.abs(a) || 1)*.09;
      return [a-pad,b+pad];
    };
    const [x0,x1]=range('x'),[y0,y1]=range('y');
    const X=x=>105+615*(x-x0)/(x1-x0), Y=y=>396-324*(y-y0)/(y1-y0);
    const line=(a,b,c,d,color,width=1,extra='')=>`<path d="M${a} ${b} L${c} ${d}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
    const text=(x,y,label,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${esc(label)}</text>`;
    const tick=n=>String(+n.toPrecision(3));
    let grid='';
    for (let i=0;i<=4;i++) {
      const x=x0+(x1-x0)*i/4,y=y0+(y1-y0)*i/4;
      grid+=line(X(x),72,X(x),396,'#d6dfed')+line(105,Y(y),720,Y(y),'#d6dfed')+
        text(X(x),422,tick(x))+text(94,Y(y)+6,tick(y),'end');
    }
    const best=line(105,Y(m*x0+c),720,Y(m*x1+c),'#195dc9',3);
    const bounds=(extremes||[]).map(({m,c},i)=>line(105,Y(m*x0+c),720,Y(m*x1+c),
      i?'#ac481a':'#087962',2.6,'stroke-dasharray="9 6"')).join('');
    const dots=points.map(({x,y,dx,dy},i)=>{
      const a=X(x),b=Y(y),color='#152944';
      let bars='';
      for (const sign of [-1,1]) {
        const u=X(x+sign*dx),v=Y(y+sign*dy);
        if (dx) bars+=line(a,b,u,b,color,2)+line(u,b-6,u,b+6,color,2);
        if (dy) bars+=line(a,b,a,v,color,2)+line(a-6,v,a+6,v,color,2);
      }
      return `<g data-point="${i}" tabindex="0"><title>${fmt(x)} ± ${fmt(dx)}, ${fmt(y)} ± ${fmt(dy)}</title>
        ${bars}<circle cx="${a}" cy="${b}" r="6" fill="#162d4b" stroke="white" stroke-width="1.5"/></g>`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="780" height="510" viewBox="0 0 780 510" role="img"
      aria-label="Experimental graph with linear fit" font-family="Arial,sans-serif" font-size="18" fill="#20364f">
      <rect width="780" height="510" fill="#fff"/>
      <defs><clipPath id="plot-area"><rect x="105" y="72" width="615" height="324"/></clipPath></defs>
      <g font-weight="bold">${text(26,36,yLabel,'start')}${text(414,457,xLabel)}</g>
      ${grid}<g clip-path="url(#plot-area)">${bounds}${best}</g>${dots}
      <g font-size="16" font-weight="bold">
      <text x="30" y="492" fill="#195dc9">Best fit</text>
      ${bounds?'<text x="145" y="492" fill="#087962">Min slope</text><text x="276" y="492" fill="#ac481a">Max slope</text>':''}
      <text x="750" y="492" text-anchor="end">THEABZBRAND</text></g></svg>`;
  }

  async function exportPNG(svg) {
    const img=new Image();
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
    try {
      img.src=url;
      await img.decode();
      const canvas=document.createElement('canvas');
      canvas.width=3120;canvas.height=2040;
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve));
      if (!blob) throw Error();
      download(blob,'THEABZBRAND-graph.png','image/png');
    } catch { announce('Graph export failed. Try the printable lab summary.'); }
    finally { URL.revokeObjectURL(url); }
  }

  function show(pane) {
    const options=axis=>Object.entries(transforms).map(([key,[label]])=>
      `<option value="${key}">${label.replace('x',axis)}</option>`).join('');
    pane.innerHTML=toolHeading('PHS 123 · PHS 216 · PHS 315','Lab Graph &amp; Error Plotter',
      'Try the sample readings or clear them to enter your measurements. All calculations stay on this device.')+
      `<div class="plot-layout">
      <article class="sheet plot-input"><div class="lab-bar"><h3>Measurements</h3>
      <button class="text-button" data-clear>Clear table</button></div>
      <div class="axes">${['x','y'].map(axis=>`<label>${axis} label &amp; unit
        <input maxlength="24" id="label-${axis}" value="${axis}" />
        <select aria-label="Transform ${axis}" id="transform-${axis}">${options(axis)}</select></label>`).join('')}</div>
      <table><thead><tr><th>x</th><th>y</th><th>Δx</th><th>Δy</th><th></th></tr></thead><tbody></tbody></table>
      <div class="lab-bar"><button class="button" data-add>+ Add row</button>
      <button class="text-button" data-example>Load example</button></div>
      <small>Errors are optional. For a weighted fit, enter a positive Δy on every row.</small></article>
      <article class="sheet plot-output"></article></div>`;
    const find=s=>pane.querySelector(s),body=find('tbody'),out=find('.plot-output');
    function add(row=[]) {
      body.insertAdjacentHTML('beforeend',`<tr>${['x','y','Δx','Δy'].map((name,i)=>`<td><input type="number" step="any" aria-label="${name}" value="${row[i]??''}"></td>`).join('')}
        <td><button aria-label="Remove row" class="text-button">×</button></td></tr>`);
    }
    function refresh() {
      try {
        const rows=[];
        for (const tr of body.rows) {
          const inputs=[...tr.querySelectorAll('input')];
          if (inputs.some(i=>i.validity.badInput)) throw Error('Finish entering the number.');
          if (!inputs.some(i=>i.value)) continue;
          if (!inputs[0].value || !inputs[1].value) throw Error('Each reading needs both x and y.');
          rows.push(inputs.map(i=>+i.value));
        }
        const tx=find('#transform-x').value,ty=find('#transform-y').value;
        const label=(key,axis)=>transforms[key][0].replace('x',()=>key==='raw'?find('#label-'+axis).value||axis:'('+(find('#label-'+axis).value||axis)+')');
        const result=fit(rows,tx,ty);
        const {points,weighted,m,dm,c,dc,r2,bounded,extremes}=result;
        const svg=graph(result,label(tx,'x'),label(ty,'y'));
        const summary=`<div class="plot-stats"><div>Slope <strong>m = ${fmt(m)} ± ${fmt(dm)}</strong></div>
          <div>Intercept <strong>c = ${fmt(c)} ± ${fmt(dc)}</strong></div>
          <div>R² <strong>${fmt(r2)}</strong></div></div>
          <p>${weighted?'Weighted by 1/Δy². Standard errors use the supplied uncertainties.':'Ordinary least squares. Residual standard errors need three or more points.'}
          Δx affects the error bounds. Transforms use first-order error propagation.</p>
          <p>${!bounded?'Add errors to see limiting lines.':!extremes?'The slope range is unbounded.':!extremes.length?
            'No straight line intersects every error box.':extremes.map((e,i)=>`${i?'Max':'Min'} slope ${fmt(e.m)} (c = ${fmt(e.c)})`).join(' · ')}</p>`;
        out.innerHTML=`<div class="lab-bar"><h3>Linear fit · y = mx + c</h3>
          <button class="text-button" data-zoom aria-pressed="false">Enlarge graph</button></div>
          <div class="plot-frame" tabindex="0">${svg}</div>
          <div class="probe" aria-live="polite">Tap a point to inspect the transformed reading.</div>${summary}
          <div class="actions"><button class="button primary" data-png>Export Graph as High-Res PNG</button>
          <button class="button" data-summary>Export Lab Summary Sheet</button></div>`;
        find('[data-zoom]').onclick=e=>{
          const enlarged=find('.plot-frame').classList.toggle('enlarged');
          e.currentTarget.setAttribute('aria-pressed',enlarged);
          e.currentTarget.textContent=enlarged?'Fit graph':'Enlarge graph';
        };
        function probe(e) {
          const g=e.target.closest('[data-point]');
          if(g) find('.probe').textContent='Point '+(+g.dataset.point+1)+' · '+g.querySelector('title').textContent;
        }
        find('.plot-output svg').onclick=probe;
        find('.plot-output svg').onfocusin=probe;
        find('[data-png]').onclick=()=>exportPNG(svg);
        find('[data-summary]').onclick=()=>download(`<!doctype html><html lang="en"><meta charset="utf-8">
          <meta name="viewport" content="width=device-width"><title>THEABZBRAND · Lab report</title>
          <style>body{max-width:760px;margin:auto;padding:1em;font:14px/1.45 Arial;color:#152944}svg,table{width:100%;height:auto}
          .plot-stats{display:flex;gap:1rem;flex-wrap:wrap}th,td{text-align:left;border-bottom:1px solid #cad3de}
          @media print{button{display:none}svg{max-height:42vh}}</style>
          <button onclick="print()">Print / Save PDF</button><h2>THEABZBRAND · Lab summary</h2>
          ${svg}${summary}<table><thead><tr><th>x</th><th>y</th><th>Δx</th><th>Δy</th><th>Plot x ± Δx</th><th>Plot y ± Δy</th></tr></thead>
          <tbody>${points.map((p,i)=>`<tr>${rows[i].map(n=>'<td>'+n+'</td>').join('')}<td>${fmt(p.x)} ± ${fmt(p.dx)}</td>
          <td>${fmt(p.y)} ± ${fmt(p.dy)}</td></tr>`).join('')}</tbody></table></html>`,
          'THEABZBRAND-lab.html','text/html;charset=utf-8');
      } catch(error) { out.textContent=error.message; }
    }
    function reset(sample) {
      body.replaceChildren();
      for (const axis of ['x','y']) {
        find('#label-'+axis).value=axis;
        find('#transform-'+axis).value='raw';
      }
      for (const [i,y] of [2.1,3.8,6.2,7.9,10.1].entries()) add(sample?[i+1,y,.1,.3]:[]);
      refresh();
    }
    find('[data-clear]').onclick=()=>reset(false);
    find('[data-example]').onclick=()=>reset(true);
    find('[data-add]').onclick=()=>{add();body.lastElementChild.querySelector('input').focus();};
    body.onclick=e=>{
      if (!e.target.closest('button')) return;
      e.target.closest('tr').remove();
      if (!body.rows.length) add();
      refresh();
    };
    find('.plot-input').oninput=refresh;
    reset(true);
  }
  return {show,fit};
})();
