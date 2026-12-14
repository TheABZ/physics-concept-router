'use strict';

const PhysicsCalculator=(()=>{
  const c=299792458,h=6.62607015e-34,eV=1.602176634e-19;
  const scales={
    m:{cm:.01,mm:.001,km:1000,μm:1e-6,nm:1e-9},kg:{g:.001,mg:1e-6},s:{ms:.001,min:60,h:3600},
    J:{kJ:1e3,MJ:1e6,eV,keV:eV*1e3,MeV:eV*1e6},Hz:{kHz:1e3,MHz:1e6,GHz:1e9},
    'm/s':{'km/h':1/3.6},'m²':{'cm²':1e-4,'mm²':1e-6},'m³':{L:.001,mL:1e-6},
    N:{kN:1000},Pa:{kPa:1000,MPa:1e6,atm:101325},W:{kW:1e3,mW:.001},C:{μC:1e-6,nC:1e-9},
    A:{mA:.001,μA:1e-6},V:{mV:.001,kV:1e3},Ω:{kΩ:1000},F:{μF:1e-6,nF:1e-9},T:{mT:.001}
  };
  // Each product relation is factor × ∏(quantity ^ exponent) = 1.
  // The first variable is the output of the displayed relation.
  const equations=[];
  let group;
  function add(name,law,variables,factor=1) {
    const fields=variables.split(' ').map((token,i)=>{
      const [symbol,unit,exp]=token.split(':');
      return {symbol,unit,power:i?Number(exp || 1):-1};
    });
    equations.push({group,name,law,fields,factor});
  }
  group='Mechanics';
  add('Newton’s second law','F = ma','F:N m:kg a:m/s²');
  add('Momentum','p = mv','p:kg·m/s m:kg v:m/s');
  add('Kinetic energy','K = mv²/2','K:J m:kg v:m/s:2',.5);
  add('Gravitational energy','U = mgh','U:J m:kg g:m/s² h:m');
  add('Work along motion','W = Fd','W:J F:N d:m');
  add('Average power','P = W/t','P:W W:J t:s:-1');
  add('Spring force','F = kx','F:N k:N/m x:m');
  add('Elastic energy','U = kx²/2','U:J k:N/m x:m:2',.5);
  add('Centripetal force','F = mv²/r','F:N m:kg v:m/s:2 r:m:-1');
  add('Gravitation','F = GmM/r²','F:N m:kg M:kg r:m:-2',6.67430e-11);
  add('Simple pendulum · small angle','T = 2π√(L/g)','T:s L:m:0.5 g:m/s²:-0.5',2*Math.PI);
  add('Uniform speed','v = d/t','v:m/s d:m t:s:-1');
  group='Fluids';
  add('Density','ρ = m/V','ρ:kg/m³ m:kg V:m³:-1');
  add('Pressure','P = F/A','P:Pa F:N A:m²:-1');
  add('Hydrostatic pressure','ΔP = ρgh','ΔP:Pa ρ:kg/m³ g:m/s² h:m');
  add('Buoyancy','F = ρgV','F:N ρ:kg/m³ g:m/s² V:m³');
  add('Volume flow','Q = Av','Q:m³/s A:m² v:m/s');
  add('Reynolds number','Re = ρvD/μ','Re:1 ρ:kg/m³ v:m/s D:m μ:Pa·s:-1');
  add('Stokes drag','F = 6πηrv','F:N η:Pa·s r:m v:m/s',6*Math.PI);
  add('Poiseuille flow','Q = πr⁴ΔP/(8ηL)','Q:m³/s r:m:4 ΔP:Pa η:Pa·s:-1 L:m:-1',Math.PI/8);
  group='Thermodynamics';
  add('Sensible heat','Q = mcΔT','Q:J m:kg c:J/(kg·K) ΔT:K');
  add('Latent heat','Q = mL','Q:J m:kg L:J/kg');
  add('Ideal gas','P = nRT/V','P:Pa n:mol T:K V:m³:-1',8.314462618);
  add('Monatomic ideal gas','U = 3nRT/2','U:J n:mol T:K',1.5*8.314462618);
  add('Blackbody emission','P = σAT⁴','P:W A:m² T:K:4',5.670374419e-8);
  add('Wien displacement','λ = b/T','λ:m T:K:-1',.002897771955);
  group='Waves & Optics';
  add('Wave speed','v = fλ','v:m/s f:Hz λ:m');
  add('Period','T = 1/f','T:s f:Hz:-1');
  add('Angular frequency','ω = 2πf','ω:rad/s f:Hz',2*Math.PI);
  add('Double-slit fringe spacing','x = λL/d','x:m λ:m L:m d:m:-1');
  add('String speed','v = √(F/μ)','v:m/s F:N:0.5 μ:kg/m:-0.5');
  add('Refractive index','n = c/v','n:1 v:m/s:-1',c);
  add('Intensity','I = P/A','I:W/m² P:W A:m²:-1');
  group='Electromagnetism';
  add('Ohm’s law','V = IR','V:V I:A R:Ω');
  add('Electric power','P = VI','P:W V:V I:A');
  add('Charge transfer','Q = It','Q:C I:A t:s');
  add('Capacitance','C = Q/V','C:F Q:C V:V:-1');
  add('Stored electric energy','U = CV²/2','U:J C:F V:V:2',.5);
  add('Coulomb force','F = kq₁q₂/r²','F:N q₁:C q₂:C r:m:-2',8.9875517923e9);
  add('Electric field','E = F/q','E:N/C F:N q:C:-1');
  add('Perpendicular magnetic force','F = qvB','F:N q:C v:m/s B:T');
  add('RC time constant','τ = RC','τ:s R:Ω C:F');
  add('Resistance','R = ρL/A','R:Ω ρ:Ω·m L:m A:m²:-1');
  group='Relativity';
  add('Rest energy','E = mc²','E:J m:kg',c*c);
  add('Lorentz factor','γ = 1/√(1 − v²/c²)','γ:1 v:m/s');
  add('Time dilation','t = γτ','t:s γ:1 τ:s');
  add('Length contraction','L = L₀/γ','L:m L₀:m γ:1:-1');
  group='Quantum mechanics';
  add('Photon energy','E = hf','E:J f:Hz',h);
  add('de Broglie wavelength','λ = h/p','λ:m p:kg·m/s:-1',h);
  add('Photon wavelength','λ = hc/E','λ:m E:J:-1',h*c);
  add('Hydrogen Bohr levels','E = −13.6 eV/n²','E:J n:1:-2',-13.6*eV);

  const fmt=x=>Number(x.toPrecision(10)).toString();
  const precision=x=>x.toLocaleString('en-US',{maximumSignificantDigits:10,useGrouping:false});
  function solve(eq,target,values) {
    const {fields,factor}=eq;
    const variable=fields[target];
    const lorentz=eq.name==='Lorentz factor';
    const known=fields.map((f,i)=>({...f,x:values[i],i})).filter(f=>f.i!==target);
    for (const {x,symbol,i} of known) {
      if (!Number.isFinite(x) || !(factor<0 && i===0 ? x<0 : lorentz && i===1 ? x>=0 : x>0))
        throw Error('Check '+symbol+'. Use positive magnitudes, except negative Bohr energies and zero Lorentz speed.');
      if (symbol==='γ' && x<1) throw Error('γ must be at least 1.');
      if (factor<0 && i===1 && !Number.isInteger(x)) throw Error('n must be a positive integer.');
    }
    let answer,algebra,substitution,intermediate;
    if (lorentz) {
      const x=known[0].x;
      if (!target && x>=c) throw Error('Speed must be below c.');
      const radicand=target?1-1/(x*x):1-(x/c)**2;
      answer=target?c*Math.sqrt(radicand):1/Math.sqrt(radicand);
      algebra=target?'v = c √(1 − γ⁻²)':eq.law;
      substitution=target?`${c} × √(1 − ${fmt(x)}⁻²)`:`1 / √(1 − (${fmt(x)}/${c})²)`;
      intermediate='Inside the square root = '+fmt(radicand);
    } else {
      // Move factors across the equality first so students see F/a instead
      // of a reciprocal raised to another negative power.
      const direction=variable.power<0?1:-1;
      const power=1/Math.abs(variable.power);
      const expand=(s,p)=>p===1?s:p===.5?'√('+s+')':'('+s+')^'+fmt(p);
      const terms=known.map(f=>({...f,power:f.power*direction}));
      if (factor!==1) terms.unshift({symbol:fmt(factor),x:factor,power:direction});
      function product(numeric) {
        const side=sign=>terms.filter(f=>sign*f.power>0)
          .map(f=>expand(numeric?fmt(f.x):f.symbol,Math.abs(f.power))).join(' × ');
        const denominator=side(-1);
        return (side(1)||'1')+(denominator?' / ('+denominator+')':'');
      }
      algebra=variable.symbol+' = '+expand(product(false),power);
      substitution=expand(product(true),power);
      const base=terms.reduce((a,f)=>a*f.x**f.power,1);
      intermediate='Combined factors = '+fmt(base)+(power!==1?' · Raise to '+fmt(power):'');
      answer=base**power;
      if (factor<0 && target===1) {
        if (Math.abs(answer-Math.round(answer))>1e-5 || answer<.99999) throw Error('Energy does not correspond to an integer Bohr level.');
        answer=Math.round(answer);
      }
    }
    if (variable.symbol==='γ' && answer<1) throw Error('These values imply γ < 1.');
    if (!Number.isFinite(answer) || (!lorentz && !answer)) throw Error('The result exceeds the numerical range.');
    return {answer,algebra,substitution,intermediate};
  }
  function show(pane) {
    pane.innerHTML=toolHeading('EQUATION SOLVER','Physics Calculator',equations.length+' equations · Select a target and enter known magnitudes.')+
      `<div class="two-up"><form class="sheet tool-form" id="solver">
      <label class="wide">Equation<select id="law">${[...new Set(equations.map(e=>e.group))].map(g=>
      `<optgroup label="${esc(g)}">${equations.map((eq,i)=>eq.group===g?`<option value="${i}">${eq.name} · ${eq.law}</option>`:'').join('')}</optgroup>`).join('')}</select></label>
      <label class="wide">Solve for<select id="target"></select></label>
      <div class="wide stacked" id="quantities"></div><button class="button primary wide">Calculate →</button>
      </form><article class="sheet" id="calculation" aria-live="polite"></article></div>`;
    const law=$('#law'),target=$('#target'),out=$('#calculation');
    let eq;
    function reset() {
      out.innerHTML=`<p class="eyebrow">GOVERNING EQUATION</p><h3 class="equation">${PhysicsMath.display(eq.law)}</h3>
        <p>Use positive magnitudes and absolute temperatures in kelvin. For hydrogen, use negative energy and an integer level. Unit 1 means dimensionless.</p>`;
    }
    function inputs() {
      $('#quantities').innerHTML=eq.fields.map(({symbol,unit},i)=>i===+target.value?'':`<div class="quantity">
        <label>${symbol}<input type="number" step="any" placeholder="Value" required name="x${i}"></label>
        <label>Unit<select name="u${i}">${Object.entries({[unit]:1,...scales[unit]}).map(([u,k])=>`<option value="${k}">${u}</option>`).join('')}</select></label></div>`).join('');
      reset();
    }
    law.onchange=()=>{
      eq=equations[+law.value];
      target.innerHTML=eq.fields.map((f,i)=>`<option value="${i}">${f.symbol} (${f.unit})</option>`).join('');
      inputs();
    };
    target.onchange=inputs;
    law.onchange();
    $('#solver').oninput=reset;
    $('#solver').onsubmit=event=>{
      event.preventDefault();
      const data=new FormData(event.target);
      const t=+target.value;
      const field=eq.fields[t];
      const values=eq.fields.map((f,i)=>Number(data.get('x'+i))*Number(data.get('u'+i)));
      try {
        const {answer,algebra,substitution,intermediate}=solve(eq,t,values);
        out.innerHTML=`<p class="eyebrow">WORKED SOLUTION</p><h3 class="equation">${PhysicsMath.display(eq.law)}</h3><ol>
          <li>Rearrange · ${PhysicsMath.math(algebra)}</li><li>Convert to SI · ${eq.fields.map((f,i)=>i===t?'':PhysicsMath.math(f.symbol+' = '+fmt(values[i]))+' '+f.unit).filter(Boolean).join(', ')}</li>
          <li>Substitute · ${PhysicsMath.math(substitution)}</li><li>${PhysicsMath.inline(intermediate)}</li></ol>
          <output>${field.symbol} = ${precision(answer)} ${field.unit}</output><p>${answer.toExponential(8)} ${field.unit}</p>`;
      } catch(error) {out.textContent=error.message;}
    };
  }
  return {show,solve,equations};
})();
if (typeof module!=='undefined') module.exports=PhysicsCalculator;
