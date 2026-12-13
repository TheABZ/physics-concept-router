'use strict';

// A topic ID includes all its cases. Add /caseId for narrower syllabus matches.
// These are study guide titles, not claims about files held by the university.
window.UnilagVault = (() => {
  function course(code,title,synopsis,notes,questions,matches) {
    const id = code.split('/')[0].toLowerCase().replace(' ','-');
    const level = Number(code.match(/\d/)[0])*100;
    return {id,level,code,title,synopsis,notes,questions,matches:matches.split(' ')};
  }

  const courses = [
    course('PHS 121','Mechanics, SHM & Modern Physics',
      'Connect forces and energy to oscillatory motion, then explore the evidence for quantized energy.',
      'Newton’s laws, simple harmonic motion and photons','Collisions, springs and stopping potentials',
      'newton work-energy momentum rotation gravitation resonance/mechanical-resonance photoelectric bohr'),
    course('PHS 122','Electricity & Magnetism',
      'Relate charge to electric fields and potential, then follow currents through circuits and coils.',
      'Electric flux, capacitance and induction','Gauss’s law and capacitor networks',
      'electrostatics capacitance kirchhoff faraday'),
    course('PHS 123','Practical Physics I',
      'Use measured slopes, repeated readings and uncertainty estimates to test physical laws.',
      'Plotting data and estimating uncertainty','String vibrations, refraction and RC discharge',
      'standing-waves/string-modes refraction/refraction kirchhoff/rc-transients newton/friction-and-inclines'),

    course('PHS 229','Theoretical Physics I',
      'Use scalar and vector fields, integral theorems and series to model physical systems.',
      'Vector operators and Fourier series','Flux integrals and harmonic coefficients',
      'vector-calculus fourier'),
    course('PHS 225','Oscillations & Waves',
      'Compare free, damped and driven oscillations with normal modes of strings and air columns.',
      'Damping, resonance and standing waves','Resonant frequencies and Doppler shifts',
      'resonance standing-waves doppler/acoustic-doppler doppler/mach-cone interference/double-slit'),
    course('PHS 222','Thermal Physics',
      'Track heat, work and entropy in gases, heat engines and systems exchanging radiation.',
      'Kinetic theory and the laws of thermodynamics','Carnot cycles and entropy changes',
      'thermodynamics kinetic-theory entropy heat-transfer blackbody'),
    course('PHS 213','Electromagnetism & Circuit Theory',
      'Apply conservation of charge and energy to DC networks, transients and AC resonance.',
      'Network laws and circuit response','Loop equations and RC time constants',
      'kirchhoff capacitance faraday resonance/electrical-resonance'),
    course('PHS 216','Electronics IA',
      'Explain how charge carriers cross a junction and how bias changes diode current.',
      'Energy bands and semiconductor diodes','Bias, diode current and voltage dividers',
      'pn-junction band-theory/effective-mass kirchhoff/node-currents kirchhoff/loop-voltages hall-effect/hall-coefficient'),
    course('PHS 207','Geometric & Physical Optics',
      'Trace rays across boundaries and predict patterns where light waves overlap.',
      'Reflection, refraction and wave optics','Critical angles and double-slit fringes',
      'refraction interference diffraction/far-field-apertures diffraction/gratings-spectra polarization/linear-polarizers polarization/brewster-angle'),

    course('PHS 331','Classical Physics II',
      'Describe constrained motion with generalized coordinates, action and phase space.',
      'Variational mechanics and Hamilton’s equations','Central forces and Poisson brackets',
      'hamiltonian rotation gravitation momentum/rocket-equation'),
    course('PHS 307/317','Theoretical Physics II',
      'Use orthogonal functions and complex variables to solve boundary value problems.',
      'Eigenfunctions and integral transforms','Legendre series and contour integrals',
      'special-functions sturm-liouville contour-integration fourier greens-functions'),
    course('PHS 302/312','Quantum Mechanics I',
      'Interpret wavefunctions, energy eigenstates and the probability of barrier transmission.',
      'Schrödinger’s equation and measurement','Particle in a box and tunneling',
      'schrodinger uncertainty quantum-tunneling/barrier-transmission bohr photoelectric spin-measurement/spin-observable'),
    course('PHS 310/320','Special Relativity',
      'Compare clocks, lengths and energy measurements between inertial observers.',
      'Lorentz transformations and four-momentum','Time dilation and relativistic Doppler shift',
      'relativity doppler/light-doppler-shift standard-model/reaction-kinematics'),
    course('PHS 313','Electromagnetism',
      'Connect sources and fields through flux, circulation and Maxwell’s equations.',
      'Electrostatic boundaries and induction','Dipoles, magnetic flux and displacement current',
      'electrostatics faraday maxwell magnetism vector-calculus/divergence-theorem vector-calculus/stokes-theorem'),
    course('PHS 325','Physical Optics',
      'Predict intensity patterns using phase, coherence, aperture geometry and polarization.',
      'Interferometry, diffraction and polarization','Grating resolution and thin-film fringes',
      'diffraction interference polarization refraction/critical-angle'),

    course('PHS 420','Quantum Mechanics II',
      'Examine quantum states through spin measurements, oscillator spectra and barrier penetration.',
      'Operators, spin and time evolution','Oscillator states and alpha decay',
      'schrodinger uncertainty/spin-measurements spin-measurement/spin-observable quantum-tunneling band-theory'),
    course('PHS 429','Electrodynamics II',
      'Follow time-dependent fields from their sources to electromagnetic waves in matter.',
      'Maxwell’s equations and wave propagation','Displacement current and polarized waves',
      'maxwell faraday/changing-magnetic-flux electrostatics/dipole-fields polarization greens-functions/causal-convolution'),
    course('PHS 427','Mathematical Physics II',
      'Construct solutions of field equations with tensors, Green’s functions and spectral methods.',
      'Tensor calculus and Green’s functions','Residues and Sturm–Liouville expansions',
      'tensors greens-functions sturm-liouville special-functions contour-integration fourier'),
    course('PHS 411','Computational Physics',
      'Choose stable integration schemes and analyze numerical error, sampling and nonlinear dynamics.',
      'ODE integration, Monte Carlo and FFT','Runge–Kutta steps and sampling limits',
      'ode-solvers monte-carlo fft symplectic chaos duffing'),
    course('PHS 442','Modern Astrophysics',
      'Use radiation, gravitation and nuclear energy to explain stellar structure and redshift.',
      'Stellar equilibrium and radiation spectra','Luminosity, fusion rates and redshift',
      'stellar-structure cosmological-redshift blackbody gravitation fission-fusion/thermal-reaction-rate fission-fusion/mass-defect doppler/light-doppler-shift'),
    course('APH 421/PHS 425','Applied Electronics',
      'Model semiconductor devices, timing networks and sensors in practical circuits.',
      'Diode circuits and sensor response','Junction capacitance, RC filters and Hall voltage',
      'pn-junction kirchhoff resonance/electrical-resonance hall-effect/hall-coefficient capacitance/capacitor-networks')
  ];
  const levels = [...new Set(courses.map(item=>item.level))];
  const byId = new Map(courses.map(item=>[item.id,item]));

  function matches(item,topic,section) {
    return item.matches.includes(topic.id) || item.matches.includes(topic.id+'/'+section.id);
  }

  function driveUrl(value) {
    if (typeof value !== 'string' || !value.trim() || value.length>2000) return '';
    try {
      const url = new URL(value);
      if (url.origin!=='https://drive.google.com' || url.username || url.password) return '';
      const path = url.pathname.replace(/^\/drive\/u\/\d+\//,'/drive/');
      const file = /^\/(?:drive\/folders|file\/d)\/[\w-]+(?:\/(?:view|edit|preview))?\/?$/.test(path);
      const legacy = ['/open','/folderview','/uc'].includes(path) && /^[\w-]+$/.test(url.searchParams.get('id') || '');
      return file || legacy ? url.href : '';
    } catch { return ''; }
  }

  // A student link carries a Drive URL in the fragment. It never writes to storage.
  function route(path) {
    const [base,query] = path.split('?');
    const [,id,action] = base.split('/');
    if (levels.some(level=>id===level+'l')) return 'vault/'+id;
    if (!byId.has(id)) return 'vault';
    if (action==='concepts') return 'vault/'+id+'/concepts';
    const drive = driveUrl(new URLSearchParams(query).get('drive'));
    return 'vault/'+id+(drive?'?drive='+encodeURIComponent(drive):'');
  }

  return {courses,levels,byId,matches,driveUrl,route};
})();

function createVaultView({catalog,esc,icon,topicCard,readStorage,saveStorage,canEdit,announce,copy}) {
  const {courses,levels,byId,matches,driveUrl} = window.UnilagVault;
  const key = item => 'vault.'+item.id;
  const savedLink = item => driveUrl(readStorage(key(item),''));

  function badges(topic,section) {
    const links = courses.filter(item=>matches(item,topic,section)).map(item=>
      '<a href="#/vault/'+item.id+'" aria-label="UNILAG Course Reference: '+esc(item.code)+'" title="'+
      esc(item.title)+'">'+esc(item.code)+'</a>');
    return links.length ? '<nav class="vault-badges" aria-label="UNILAG course references"><span>'+
      icon('vault')+' UNILAG Course Reference:</span>'+links.join('')+'</nav>' : '';
  }

  function concepts(item) {
    const topics = [...new Set(item.matches.map(match=>match.split('/')[0]))];
    return '<a class="back" href="#/vault/'+item.id+'">'+icon('arrow')+'Back to UNILAG Vault</a>'+
      '<h2 class="case-title" tabindex="-1">'+esc(item.code)+' · '+esc(item.title)+'</h2>'+
      '<h3 class="topics-heading">Matching concepts</h3><div class="topics">'+topics.map(id=>{
        const topic = catalog.find(entry=>entry.id===id);
        return topicCard(topic,topic.cases.filter(section=>matches(item,topic,section)));
      }).join('')+'</div>';
  }

  function drivePanel(item,shared) {
    const saved = savedLink(item);
    const url = shared || saved;
    const link = url ? '<a class="button" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+
      (shared?'Open shared Drive link':'Open Google Drive')+icon('arrow-up-right')+'</a>' :
      '<span class="vault-empty">Drive materials pending</span>';
    if (shared) return link+'<a class="vault-manage" href="#/vault/'+item.id+'">View local course</a>';
    if (!canEdit()) return link;
    return link+(saved?'<button class="button" type="button" data-student-link>'+icon('copy')+'Copy student link</button>':'')+
      '<details class="vault-editor"><summary>'+icon('edit')+(saved?'Edit':'Add')+' Drive link</summary>'+
      '<form class="stack" novalidate><label>Google Drive file or folder for '+esc(item.code)+
      '<input type="url" name="drive" maxlength="2000" value="'+esc(saved)+'" placeholder="https://drive.google.com/…" required></label>'+
      '<p>Saved in this browser. Copy the student link to share with students who have Drive access.</p>'+
      '<p class="form-error" role="alert" hidden></p><div><button class="button primary" type="submit">Save link</button>'+
      (saved?' <button class="button" type="button" data-remove-drive>Remove link</button>':'')+'</div></form></details>';
  }

  function card(item,selected,shared) {
    return '<article class="panel vault-card" data-vault-course="'+item.id+'" tabindex="-1"'+
      (selected?' aria-current="location"':'')+'><a class="vault-code" href="#/vault/'+item.id+'">'+esc(item.code)+'</a>'+
      '<h4>'+esc(item.title)+'</h4><p>'+esc(item.synopsis)+'</p>'+
      '<dl><dt>'+icon('book')+'Lecture notes</dt><dd>'+esc(item.notes)+'</dd>'+
      '<dt>'+icon('paper')+'Past questions</dt><dd>'+esc(item.questions)+'</dd></dl>'+
      '<a class="vault-jump" href="#/vault/'+item.id+'/concepts">Jump to Matching Concepts in Router '+icon('arrow')+'</a>'+
      '<div class="vault-drive">'+drivePanel(item,selected && shared)+'</div></article>';
  }

  function show(pane,[part='',action]) {
    const [id,query] = part.split('?');
    const selected = byId.get(id);
    if (action==='concepts') {
      pane.innerHTML = concepts(selected);
      return;
    }
    const shared = driveUrl(new URLSearchParams(query).get('drive'));
    const filter = selected?.level || levels.find(level=>id===level+'l');
    const filters = [0,...levels].map(level=>'<a href="#/vault'+(level?'/'+level+'l':'')+'"'+
      (level===(filter || 0)?' aria-current="page"':'')+'>'+(level?level+'L':'All')+'</a>').join('');
    pane.innerHTML = '<div class="vault"><header class="vault-head"><div><p class="eyebrow">'+icon('vault')+
      ' UNIVERSITY OF LAGOS</p><h2 tabindex="-1">UNILAG Vault <span>(100L–400L)</span></h2>'+
      '<p>Browse '+courses.length+' physics courses with suggested topics for lecture notes and past questions.</p></div>'+
      '<nav aria-label="Filter by level">'+filters+'</nav></header>'+
      levels.filter(level=>!filter || filter===level).map(level=>{
        const group = courses.filter(item=>item.level===level);
        return '<details class="vault-level"'+(filter || level===levels[0]?' open':'')+'><summary>'+
          icon('chevron')+'<h3>'+level+' Level</h3><span>'+group.length+' courses</span></summary>'+
          '<div class="course-grid">'+group.map(item=>card(item,item===selected,shared)).join('')+'</div></details>';
      }).join('')+'</div>';

    const root = pane.querySelector('.vault');
    function update(panel,item,remove) {
      if (!canEdit()) return;
      const error = panel.querySelector('.form-error');
      const url = remove ? '' : driveUrl(panel.querySelector('input').value);
      if (!remove && !url) {
        error.textContent = 'Paste an HTTPS file or folder link from drive.google.com.';
      } else if (!saveStorage(key(item),url)) {
        error.textContent = 'This browser could not save the link.';
      } else {
        panel.innerHTML = drivePanel(item);
        panel.querySelector('summary').focus({preventScroll:true});
        announce(remove?'Drive link removed.':'Drive link saved in this browser.');
        return;
      }
      error.hidden = false;
    }
    root.addEventListener('submit',event=>{
      event.preventDefault();
      update(event.target.closest('.vault-drive'),byId.get(event.target.closest('article').dataset.vaultCourse),false);
    });
    root.addEventListener('click',async event=>{
      const button = event.target.closest('button');
      if (!button || !canEdit()) return;
      const item = byId.get(button.closest('article').dataset.vaultCourse);
      if (button.hasAttribute('data-remove-drive')) update(button.closest('.vault-drive'),item,true);
      if (button.hasAttribute('data-student-link')) {
        const url = new URL(location.pathname,location.origin);
        url.hash = '/vault/'+item.id+'?drive='+encodeURIComponent(savedLink(item));
        if (await copy(url.href,false)) announce('Student link copied.');
      }
    });
  }
  // Keep expanded levels and keyboard focus intact when the footer lock changes.
  function refreshEditors() {
    for (const card of document.querySelectorAll('.vault-card')) {
      const panel = card.querySelector('.vault-drive');
      if (!panel.querySelector('.vault-manage')) {
        panel.innerHTML = drivePanel(byId.get(card.dataset.vaultCourse));
      }
    }
  }
  return {show,badges,refreshEditors};
}
