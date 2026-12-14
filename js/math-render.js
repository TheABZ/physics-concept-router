'use strict';

// Use the exact catalog notation first. Only infer math inside designated
// physics fields, never in search input, personal details or copied prompts.
window.PhysicsMath=(()=>{
  const known=new Map(PhysicsCatalog.catalog.flatMap(t=>t.cases.map(c=>[c.equation,c.latex])));
  const cache=new Map();
  const symbols={
    '−':'-','×':'times','·':'cdot','≤':'le','≥':'ge','±':'pm','≈':'approx','≠':'ne','∝':'propto',
    '→':'to','∇':'nabla','∂':'partial','∫':'int','∮':'oint','ℏ':'hbar','ℓ':'ell','∞':'infty',
    'Σ':'sum','Ω':'Omega','Φ':'Phi','Δ':'Delta','Ψ':'Psi','θ':'theta','π':'pi','α':'alpha',
    'β':'beta','γ':'gamma','δ':'delta','ε':'varepsilon','η':'eta','κ':'kappa','λ':'lambda',
    'μ':'mu','ν':'nu','ξ':'xi','ρ':'rho','σ':'sigma','τ':'tau','φ':'phi','χ':'chi','ψ':'psi',
    'ω':'omega','ζ':'zeta','∣':'|','′':"'",'½':'tfrac12','ℰ':'mathcal{E}','%':'%'
  };
  // Parentheses delimit quotients and radicals in the calculator and bank.
  // Preserve the original grouping, including nested square roots.
  function expression(s) {
    const groups=[];
    function group(tex) { return String.fromCharCode(0xe000+groups.push(tex)-1); }
    // Keep signs inside powers separate from addition and subtraction.
    s=s.replace(/\^\{[+-]?\d+(?:\.\d+)?\}/g,group);
    while (/\([^()]*\)/.test(s)) {
      s=s.replace(/(√|\^)?\(([^()]*)\)/g,(_,op,inside)=>{
        const arg=convert(inside);
        return group(op==='√'?'\\sqrt{'+arg+'}':op==='^'?'^{'+arg+'}':'('+arg+')');
      });
    }
    function convert(value) {
      const plain=part=>part.replace(/[\ue000-\uf8ff]/g,c=>groups[c.charCodeAt(0)-0xe000] || c);
      const term=part=>{
        const absolute=part.trim().match(/^∣([^∣]+)∣$/);
        if (absolute) return '|'+term(absolute[1])+'|';
        const sides=part.split('/');
        if (sides.length!==2 || sides.some(t=>!t.trim())) return plain(part);
        const strip=t=>plain(t.trim()).replace(/^\(([^()]*)\)$/,'$1');
        // In "n²/L² eV" the unit applies to the whole quotient.
        const [,den,tail]=sides[1].match(/^(.*?)(\s+(?:eV|pm|m|s|V|J|Hz|N)\s*|\s+×\s+.*)?$/s);
        if (!den.trim()) return plain(part);
        const quotient='\\frac{'+strip(sides[0])+'}{'+strip(den)+'}';
        return quotient+(tail?plain(tail):'');
      };
      return value.split(/([=≈≤≥<>+−±,;]|(?<!\^)-)/).map(term).join('');
    }
    return convert(s);
  }
  function normalize(input) {
    let s=input.trim();
    if (known.has(s)) return known.get(s);
    if (s.includes('\\')) return s;
    s=s.replace(/\bvec\(([A-Za-z])\)/g,'\\vec{$1}').replace(/\bepsilon(?=_|\b)/g,'varepsilon')
      .replace(/λᵣₑₐd/g,'λ_{read}').replace(/ₒᵦₛ/g,'_{obs}').replace(/Fᵦ/g,'F_b').replace(/ᴴ/g,'_{H}').replace(/ᴸ/g,'_{L}').replace(/ᴅ/g,'_{D}')
      .replace(/ᴺ/g,'^{N}').replace(/ṁ/g,'\\dot{m}').replace(/∥/g,'\\Vert ')
      .replace(/([mx])\*(?=[/ ]|$)/g,'$1^{\\ast}')
      .replace(/\b(div|curl)\b/g,'\\operatorname{$1}')
      .replace(/(\d(?:\.\d+)?)e([+-]?\d+)/gi,'$1 × 10^($2)')
      .replace(/\bVc\b/g,'V_C').replace(/\bV0\b/g,'V_0').replace(/([A-Za-z])∞/g,'$1_{∞}')
      .replace(/([a-zA-Z])⃗/g,'\\vec{$1}').replace(/([a-zA-Z])̂/g,'\\hat{$1}')
      .replace(/\b(?:omega|theta|epsilon|varepsilon|mu|lambda|psi|pi|sigma|rho|alpha|beta|gamma|delta|sin|cos|tan|exp|ln|int|sqrt)(?=\b|_)/gi,
        word=>word.toLowerCase()==='sqrt'?'√':'\\'+word.toLowerCase()+' ')
      .replace(/√\s+(?=\()/g,'√').replace(/√([a-zA-Z])/g,'\\sqrt{$1}')
      .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+)/g,v=>'^{'+v.normalize('NFKC').replaceAll('−','-')+'}')
      .replace(/([₀₁₂₃₄₅₆₇₈₉₊₋ₐₑₒₓₕₖₗₘₙₚₛₜᵢᵣᵤᵥᵦᵧ꜀ᴮᴰ]+)/g,
        v=>'_{'+v.replaceAll('꜀','C').normalize('NFKC')+'}')
      .replace(/\^([+-]?\d+(?:\.\d+)?)/g,'^{$1}').replace(/\*/g,'×')
      .replace(/(New|original|final|initial|constant)/g,'\\text{$1}');
    return Array.from(expression(s),ch=>{
      const command=symbols[ch];
      return !command?ch:command.length===1 && command!=='%'?command:'\\'+command+' ';
    }).join('');
  }
  function math(source,display=false,portable=false) {
    if (!window.katex) return esc(source);
    const key=Number(display)+':'+Number(portable)+':'+source;
    if (cache.has(key)) return cache.get(key);
    try {
      const rendered=katex.renderToString(normalize(source),{displayMode:display,strict:'ignore',
        output:portable?'mathml':'htmlAndMathml',trust:false,throwOnError:true,maxExpand:300,maxSize:12});
      const result='<span class="math-'+(display?'block':'inline')+'">'+rendered+'</span>';
      if (cache.size>=800) cache.clear();
      cache.set(key,result);
      return result;
    } catch { return esc(source); }
  }
  const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const exact=[...known.keys()].sort((a,b)=>b.length-a.length).map(escapeRegex).join('|');
  const delimiters=new RegExp('\\$\\$[\\s\\S]+?\\$\\$|\\$[^$\\n]+\\$|'+exact,'gu');
  // Long words separate prose from contiguous symbols, numbers and units.
  const fragments=/(?:(?<![A-Za-z])(?:sin|cos|tan|exp|log|ln|div|curl|New|original|final|initial|[A-Z]{1,4}|Vc|Hz|Pa|Re|Ga|THz|pm|mc|pc|Av|gh|ax|ck|nx|Ak|ka|Dt|hp|du|Mpc|mol|kp|kq|cz|hu|hfN|Nf|pN|Gm|Bv|dP|dr|MeV|GeV|kHz|MHz|GHz|[a-z][A-Z]|kg|cm|mm|km|nm|ms|rad|dt|dx|dy|dz|ma|mv|[a-z])(?![A-Za-z])|[0-9\u0370-\u03ff\u2070-\u209fᵢᵣᵤᵥᵦᵧ꜀ᴮᴰᴅᴺᴴᴸṁ∥²³¹½∮∫∣ℏℓ√∇∂∞′→−±≈≠≤≥∝=+×·%*/^_() \t-]|\.(?=\d))+/gu;
  function prose(s,portable) {
    let out='',i=0;
    for (const match of s.matchAll(fragments)) {
      const raw=match[0];
      const value=raw.trim().replace(/^(?:A|a) (?=\d)/,'');
      if (!/[=≈≤≥∝≠×±∫∇∂√⁰-₉²³¹α-ωΔΣℏ]|[A-Za-z0-9] *[*/] *\S|\d+ [A-Z]\b/u.test(value)) continue;
      const start=match.index+raw.indexOf(value);
      out+=esc(s.slice(i,start))+math(value,false,portable);
      i=start+value.length;
    }
    return out+esc(s.slice(i));
  }
  function inline(s,portable=false) {
    let out='',i=0;
    for (const match of s.matchAll(delimiters)) {
      const text=match[0],n=text.startsWith('$$')?2:text.startsWith('$')?1:0;
      out+=prose(s.slice(i,match.index),portable)+math(n?text.slice(n,-n):text,n===2,portable);
      i=match.index+text.length;
    }
    return out+prose(s.slice(i),portable);
  }
  return {normalize,math,inline,display:(s,portable=false)=>math(s,true,portable)};
})();
