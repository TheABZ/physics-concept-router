'use strict';

// KaTeX's MathML output keeps the download self-contained on another device.
function courseSheet(course) {
  const rows=[...caseIndex.values()].filter(({topic,section})=>UnilagVault.matches(course,topic,section));
  const cards=rows.map(({topic,section:s})=>{
    const units=PhysicsTutor.answer(topic,s,'SI units').steps[1];
    return `<article><h2>${esc(s.short)}</h2>${PhysicsMath.display(s.equation,true)}
      <p><b>SI</b> ${esc(units)}</p><p><b>Use</b> ${esc(s.condition)}</p>
      <p><b>Trap</b> ${esc(s.trap)}</p></article>`;
  }).join('');
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
    <title>${esc(course.code)} · THEABZBRAND</title><style>
    *{box-sizing:border-box}body{font:14px/1.34 system-ui;color:#13243b;margin:1rem auto;max-width:960px;padding:0 1rem}
    header{border-bottom:2px solid #154f9a;padding-bottom:.5em;margin-bottom:.6em}
    strong,b{color:#154f9a}strong{letter-spacing:.12em}h1{font-size:1.4em;margin:.2em 0}
    section{columns:2;column-gap:2em}article{break-inside:avoid;border-top:1px solid #b9cad9;padding:.48em 0}
    h2{font-size:1.07em;margin:0}p{margin:.12em 0}p:last-child b{color:#a33513}
    .math-block{display:block;overflow:auto;padding:.25em 0;color:#123e80}
    math{font-size:1.15em;margin:0}button{float:right;padding:.6em 1em}
    @media screen and (max-width:680px){main:not(.measure) section{columns:1}button{float:none;display:block;margin-bottom:1rem}}
    @page{size:A4 portrait;margin:8mm}
    main.measure{position:absolute;visibility:hidden;width:193mm;font:10pt/1.16 Arial,sans-serif}
    main.measure article{padding:.32em 0}main.measure math{font-size:1.08em}
    @media print{body{margin:0;padding:0;font:10pt/1.16 Arial,sans-serif}button{display:none}
    main{width:193mm;font-size:var(--size,7pt)}article{padding:.32em 0}.math-block{overflow:visible}math{font-size:1.08em}}
    </style><button onclick="print()">Print / Save PDF</button>
    <main><header><strong>THEABZBRAND</strong> · FORMULAS &amp; EXAM TRAPS · ${rows.length} CASES
    <h1>${esc(course.code)} · ${esc(course.title)}</h1></header><section>${cards}</section></main>
    <script>
    // Measure with print styles, including tall fractions and the installed math font.
    function fit(){
      const main=document.querySelector('main');
      main.classList.add('measure');
      for(let pt=10;pt>=4;pt-=.15){
        main.style.fontSize=pt+'pt';
        if(main.offsetHeight<279*96/25.4 && [...document.querySelectorAll('.math-block')].every(e=>e.scrollWidth<=e.clientWidth+1)) break;
      }
      main.style.setProperty('--size',main.style.fontSize);
      main.style.fontSize='';
      main.classList.remove('measure');
    }
    fit();
    document.fonts.ready.then(fit);
    addEventListener('beforeprint',fit);
    </script></html>`;
}
function downloadCourseSheet(course) {
  download(courseSheet(course),course.id+'-THEABZBRAND.html','text/html;charset=utf-8');
}
