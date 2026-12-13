'use strict';

// A topic ID includes all its cases. Add /caseId for narrower syllabus matches.
// Default to the first material unless the course has a separate primary folder.
window.UnilagVault = (() => {
  // Keep the original bookmark and local storage key for paired course codes.
  const aliases = new Map([['phs-209','phs-229'],['phs-205','phs-225'],['phs-202','phs-222']]);
  function course(code,title,synopsis,notes,questions,matches,materials=[],driveUrl=materials[0]?.url || '') {
    const firstCode = code.split('/')[0].trim().toLowerCase().replace(' ','-');
    const id = aliases.get(firstCode) || firstCode;
    const level = Number(code.match(/\d/)[0])*100;
    return {id,level,code,title,synopsis,notes,questions,matches:matches.split(' '),driveUrl,materials};
  }

  const phs121Material = {
    title:"PHS 121 — Waves, Optics & Modern Physics", type:'Lecture Notes',
    url:'https://drive.google.com/file/d/1lqvhMOst5TCyCvRtJCl9buWghlyzY2vP/view?usp=sharing'
  };
  const firstSemesterFolder = {
    title:"200 Level First Semester Materials Folder", type:'Folder',
    url:'https://drive.google.com/drive/folders/10GFnRlV2kKd8AHDkbRTEhQQ6Gi7BGNGT'
  };
  const courses = [
    course('PHY 101 / PHS 101','Mechanics, Properties of Matter & Momentum',
      'Connect forces to motion and use energy and momentum conservation to analyze collisions.',
      'Newton’s laws and impulse','Momentum and collisions',
      'newton work-energy momentum rotation gravitation', [
        {title:"PHY-CM101 Course Folder", type:'Folder',
          url:'https://drive.google.com/drive/folders/1Wt75P7KwC5Y784mM55FUwW_StndKAz6L'},
        {title:"PHY 101 — Conservation of Linear Momentum & Collisions", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1pX97Mbh7NpFmqBQmjmdhOzQA2YbGNfLc/view'},
        {title:"PHY 101 Module 3 — Newton's Laws & Momentum Notes", type:'Lecture Notes',
          url:'https://docs.google.com/document/d/1CoOt0dx9z6cV1Jj4k4jcK_M-I9Siw5vQtJIelp0K7yQ/edit'},
        {title:"PHY 101 Module 3 — 30 MCQ Questions", type:'MCQ Set',
          url:'https://docs.google.com/document/d/1QN_aLLp_sjBMIzJHPFheNbmICZg1sSzsH0WFt-q5vsg/edit'},
        {title:"PHY 101 Module 3 — MCQ Answers & Explanations", type:'Solutions',
          url:'https://docs.google.com/document/d/15eWt328LAfRsb4NupvhSDi6iB8rTvdLrx2WQo3_YZ5k/edit'},
        phs121Material
      ]),
    course('PHY 103','Fluid Mechanics, Hydrostatics, Surface Tension & Viscosity',
      'Study pressure and buoyancy in fluids at rest, then compare flow, surface tension and viscous drag.',
      'Hydrostatics and fluid flow','Viscosity and surface tension',
      'hydrostatics continuity bernoulli flow-meters viscous-flow creeping-flow navier-stokes', [
        {title:"PAST QUESTIONS — PHY 103 Folder", type:'Past Questions',
          url:'https://drive.google.com/drive/folders/1X0908T0q4DR5wGDuBT_i9b8-nX4LqsWy'},
        {title:"PHY 103 Module 6 — Hydrostatics & Fluid Flow Notes", type:'Lecture Notes',
          url:'https://docs.google.com/document/d/1agVwWOIRq725MfSxnTq7k14sgvbi-hqYPbhQtZiu93w/edit'},
        {title:"PHY 103 Module 6 — 30 MCQ Questions", type:'MCQ Set',
          url:'https://docs.google.com/document/d/1Xql4BaMabIhpxuvyGCZO70dt_WyvRcr5FafeJKS__J8/edit'},
        {title:"PHY 103 Module 6 — MCQ Answers & Explanations", type:'Solutions',
          url:'https://docs.google.com/document/d/1kasOxVV0YUze5yhVxHNuNxe3GeJBZChpauPke6i_34A/edit'},
        {title:"PHY 103 Module 7 — Surface Tension & Viscosity Notes", type:'Lecture Notes',
          url:'https://docs.google.com/document/d/1NLHw52IQaf1ngeOu_Kjl9wF6yvvq5UHLxs3QmCEvDLE/edit'},
        {title:"PHY 103 Module 7 — 30 MCQ Questions", type:'MCQ Set',
          url:'https://docs.google.com/document/d/1mVfG76fheScB864ePe8oo2q_HzhrIMntHBgNGWh7LTQ/edit'},
        {title:"PHY 103 Module 7 — Answers & Worked Solutions", type:'Solutions',
          url:'https://docs.google.com/document/d/1MNJXntbOYtIHsDY6wO9LtL7eGw8YGeNmCgPe_tmKS74/edit'}
      ], 'https://drive.google.com/drive/folders/1JvzopUB71ZIybM5Dy4Ca5LAxYhFbUR6V'),
    course('PHS 121','Waves, Optics & Modern Physics',
      'Explore how waves propagate and interfere, then use photons to explain atomic spectra and electron emission.',
      'Wave motion and optics','Interference and stopping potentials',
      'standing-waves resonance/mechanical-resonance doppler/acoustic-doppler refraction interference diffraction/far-field-apertures polarization/linear-polarizers photoelectric bohr', [
        phs121Material,
        {title:"PHS 121 Lecture Slides & Subfolder", type:'Folder',
          url:'https://drive.google.com/drive/folders/164aEYQtBHjwJxMSx3Pzhb0K0-6RdlBcD'}
      ]),
    course('PHS 122','Electricity & Magnetism',
      'Relate charge to electric fields and potential, then follow currents through circuits and coils.',
      'Electric flux, capacitance and induction','Gauss’s law and capacitor networks',
      'electrostatics capacitance kirchhoff faraday', [
        {title:"PHS 122 Main Course Folder", type:'Folder',
          url:'https://drive.google.com/drive/folders/1rVDsQfpE57qpWx7QdZxAjuyFbbnW1JXd?usp=drive_link'}
      ]),
    course('PHS 123','Practical Physics I',
      'Use measured slopes, repeated readings and uncertainty estimates to test physical laws.',
      'Plotting data and estimating uncertainty','String vibrations, refraction and RC discharge',
      'standing-waves/string-modes refraction/refraction kirchhoff/rc-transients newton/friction-and-inclines', [
        {title:"PHS 123 Main Course Folder & Lab Guides", type:'Folder',
          url:'https://drive.google.com/drive/folders/1qRE4uSqPH4UmgZhWOsNijvWalHGP9lIb?usp=sharing'}
      ]),

    course('PHS 209 / PHS 229','Theoretical Physics I',
      'Use matrices, multiple integrals and vector calculus to model physical systems.',
      'Vector operators and Fourier series','Flux integrals and harmonic coefficients',
      'vector-calculus fourier', [
        {title:"PHS 229 Complete Lecture Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1kpY99Rms9F3aolNwUXbDR-YyF42Sddj6/view?usp=drivesdk'},
        {title:"Theoretical Physics (PHS 229) Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1gyj-3aLFAP7NTA1pmQo9-7T-pmK8oRLS/view?usp=drivesdk'},
        {title:"PHS 229 Slides (Multiple Integration)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1fp4nl-b1dk0xgIX4137N83730QW9V9z8/view?usp=drivesdk'},
        {title:"Matrix Theory (PHS 229)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1grxbhMkYxHffHmXCKUIBCXqD3g-Nx9Il/view?usp=drivesdk'},
        {title:"PHS 229 Past Questions", type:'Past Questions',
          url:'https://drive.google.com/file/d/1h-5hllQEHYBBj0PFomvk1BgbHnwJDW49/view?usp=drivesdk'},
        {title:"Theoretical Physics Assignment Solutions", type:'Solutions',
          url:'https://drive.google.com/file/d/1krITZ0N3EZaP5SXugEaZlFz8g0Oy-Ocz/view?usp=drivesdk'}
      ]),
    course('PHS 205 / PHS 225','Oscillations and Waves',
      'Compare free, damped and driven oscillations with normal modes of strings and air columns.',
      'Damping, resonance and standing waves','Resonant frequencies and Doppler shifts',
      'resonance standing-waves doppler/acoustic-doppler doppler/mach-cone interference/double-slit', [
        {title:"Anonymous PHS 225 Complete Note", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1kix3BoxZCLh2u7pKnDJzOZ7iHVYwdI-M/view?usp=drivesdk'},
        {title:"PHS 225 Waves Lecture Note", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1gm-rndHBM15zqLis0npU4N1XcXHwFF6C/view?usp=drivesdk'},
        {title:"Oscillation and Waves Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1h3JSWrkWGl1B71DpT-aikRpJAqCo8A0C/view?usp=drivesdk'},
        {title:"Waves and Oscillations (Green Textbook)", type:'Textbook',
          url:'https://drive.google.com/file/d/1gD_X7_flkCQM0Xu7bXtwE99Cua-TLb4T/view?usp=drivesdk'},
        {title:"DC Pandey Waves & Thermodynamics", type:'Textbook',
          url:'https://drive.google.com/file/d/1gpsaKW8D7Fp4fkDA0mIqQ04hRm0n95Gz/view?usp=drivesdk'},
        {title:"PHS 225 Past Questions Compilation", type:'Past Questions',
          url:'https://drive.google.com/file/d/1fnhLW32umgrc6680AlRSRrIDj9su-PUb/view?usp=drivesdk'},
        {title:"PHS 225 Past Questions (2021/2022)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1gX9QLzYxo6qaTyAO4Mhy6HfTL-HlAdIO/view?usp=drivesdk'}
      ]),
    course('PHS 202 / PHS 222','Thermal Physics',
      'Track heat, work and entropy in gases, heat engines and systems exchanging radiation.',
      'Kinetic theory and the laws of thermodynamics','Carnot cycles and entropy changes',
      'thermodynamics kinetic-theory entropy heat-transfer blackbody', [
        {title:"PHS 222 Lecture Notes (Laws of Thermodynamics)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1fG4saGLnvYCmBA3s2L0CAbBoduxthvty/view?usp=drivesdk'},
        {title:"PHS 222 Handwritten Note (26/04/24)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1kpYp8fugNtvXGQ11L6XrwJnf-fU04Rfw/view?usp=drivesdk'},
        {title:"PHS 222 Past Questions (2018–2022)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1g2IJ2MMzaaMtAZ6lAP78RC1fMYhJByHm/view?usp=drivesdk'},
        {title:"PHS 202 Past Questions (2013–2017)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1gsSWI5-A4rvDrnroADhrN3nI81hNtHPz/view?usp=drivesdk'},
        {title:"1000+ Thermodynamics MCQs & Answers", type:'MCQ Set',
          url:'https://drive.google.com/file/d/1fHk8OMBtBYNc1Fe0_t7xb_ccetTQn_Bw/view?usp=drivesdk'},
        {title:"Thermal Physics MCQ Practice", type:'MCQ Set',
          url:'https://drive.google.com/file/d/1fL-od_KsVy6vieQlgUQ46HthHciCEKL8/view?usp=drivesdk'},
        {title:"PHS 222 2018/2019 Test Solved", type:'Solutions',
          url:'https://drive.google.com/file/d/1ks_pZ9Y7Pd0hvvpuOI8YpXAmaxNYOvKP/view?usp=drivesdk'},
        {title:"Questions on PHS 222 by Anonymous", type:'Assignment',
          url:'https://drive.google.com/file/d/1ktWcm3wILnL1ZV1wSpLfyP2KPwwJ1BIb/view?usp=drivesdk'},
        {title:"PHS 222 Homework 1 Questions", type:'Assignment',
          url:'https://drive.google.com/file/d/1gqIR56yQgMYT9844A8ayStajGNoUHqLO/view?usp=drivesdk'},
        {title:"PHS 222 Assignment Solution", type:'Solutions',
          url:'https://docs.google.com/document/d/1tq_OB0QGV8NsQS2i6AYg0FrJerEhvUqL7rAIqQzSxgo/edit?usp=drivesdk'},
        {title:"PHS 222 Homework Worked Solutions", type:'Solutions',
          url:'https://drive.google.com/file/d/1ktpAG4HHVa2XNy5QJlauwNPRxZFtGj3G/view?usp=drivesdk'}
      ]),
    course('PHS 213','Electromagnetic & Circuit Theory',
      'Apply conservation of charge and energy to DC networks, transients and AC resonance.',
      'Network laws and circuit response','Loop equations and RC time constants',
      'kirchhoff capacitance faraday resonance/electrical-resonance', [
        firstSemesterFolder,
        {title:"PHS 213 Notes (Part 1 — DC Circuit Theory & Network Analysis)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1vTsSZhjIO2WVKfcXuHQXIU-s1fvRiHkS/view'},
        {title:"PHS 213 Notes (Part 2 — Transient RC Circuits)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1sBQLbfkhy5nvDGutnHtnkLW0ekg9_ZVq/view'},
        {title:"Year 2 1st Semester Past Questions (PHS 213 Included)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1rRHV7cNd1e-C2SAvxZYUrq8yrAIk9-90/view?usp=drivesdk'}
      ]),
    course('PHS 216 / PHS 206','Electronics IA',
      'Explain how charge carriers cross a junction and how bias changes diode current.',
      'Energy bands and semiconductor diodes','Bias, diode current and voltage dividers',
      'pn-junction band-theory/effective-mass kirchhoff/node-currents kirchhoff/loop-voltages hall-effect/hall-coefficient', [
        {title:"PHS 216 Electronics IA Folder", type:'Folder',
          url:'https://drive.google.com/drive/folders/1_h6pBXMp8LP3clQYqKHQBRmXqa2O10aK'},
        {title:"PHS 216 Electronics Subfolder", type:'Folder',
          url:'https://drive.google.com/drive/folders/1qN-yzMQgxYkMHj7kRPiS7e5X3Ebpl3ah'},
        {title:"PHS 206 Tutorial Notes (Thermionic Emission)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1oqzwPxgFtdiYvh2csUe60drLso3LxhaM/view'},
        {title:"PHS 206 Electrons in Matter Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1Q5jUA9fOLiItJjS9mg3exjpBZUk8gpGv/view'},
        {title:"PHS 216 Past Questions (2017/2018)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1Uvfn6UCZQT1mAdmV0yNUb2I-Hl8-2mKA/view'}
      ]),
    course('PHS 207','Electronics',
      'Follow charge carriers across a PN junction and compare diode current under forward and reverse bias.',
      'PN junctions and biasing','Diode current and junction capacitance',
      'pn-junction band-theory/effective-mass kirchhoff/loop-voltages', [
        {title:"Basic Electronics Notes (PN Junctions & Biasing)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1g511ij34imjSnmM2s-EkkRfLeTqsJ2oi/view?usp=drivesdk'},
        firstSemesterFolder
      ]),

    course('PHS 331','Classical Physics II',
      'Describe constrained motion with generalized coordinates, action and phase space.',
      'Variational mechanics and Hamilton’s equations','Central forces and Poisson brackets',
      'hamiltonian rotation gravitation momentum/rocket-equation', [
        {title:"PHS 331 Classical Physics II Solved Past Questions (2023/2024)", type:'Solutions',
          url:'https://drive.google.com/file/d/12PvmhvpwZROUFbnjw19avrRnyA-Poi-F/view'}
      ]),
    course('PHS 307/317','Theoretical Physics II',
      'Use orthogonal functions and complex variables to solve boundary value problems.',
      'Eigenfunctions and integral transforms','Legendre series and contour integrals',
      'special-functions sturm-liouville contour-integration fourier greens-functions'),
    course('PHS 302 / 312','Quantum Mechanics I',
      'Interpret wavefunctions, energy eigenstates and the probability of barrier transmission.',
      'Schrödinger’s equation and measurement','Particle in a box and tunneling',
      'schrodinger uncertainty quantum-tunneling/barrier-transmission bohr photoelectric spin-measurement/spin-observable', [
        {title:"PHS 302/312 Quantum Mechanics I Module (Vector Spaces & Operators)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1E1A3u2pLCe1UvDsuezU3vEliXMNUJall/view'}
      ]),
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
      'schrodinger uncertainty/spin-measurements spin-measurement/spin-observable quantum-tunneling band-theory', [
        {title:"Quantum Mechanics II Master Folder", type:'Folder',
          url:'https://drive.google.com/drive/folders/1Q9dLdE23CrTCFUhslEclVYVS_B0F5SjR'},
        {title:"PHS 420 Quantum Mechanics II Notes (Dr. Akala)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1WohldFtnVJ7-01JTvXI-ovFtwJkNRKHf/view'},
        {title:"PHS 420A — Time-Independent Perturbation Theory (Zwiebach)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1JwpLTzjJ0Xa3dorHk6aObxZNIatDltFh/view'},
        {title:"PHS 420B — Perturbation Theory Lecture 17", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1_6uIc6oIEFwt50UI2g0laondCZ82t3br/view'},
        {title:"PHS 420C — Quantum Mechanics Full Text (Michael Fowler)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1AtV54VCEmwimiIBGEOSL7iTsKXyg2fdm/view'},
        {title:"PHS 420D — Perturbation Theory Lecture Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1vqtsSfnWogXNrAMIiE5X2QFraWUrHP20/view'},
        {title:"QM-CH5 (PHS 420) — Identical Particles & Multielectron Systems", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1v7Ey43-zmmjbvXenTVYzcXNY6i4o1h8n/view'},
        {title:"Quantum Mechanics II — Dirac Formalism & Postulates", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1B8L4JPnro6fUt18aux6WRrtxNy-TQqDH/view'},
        {title:"PHS 420 First-Class Class Notes (Sam Lads)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1fpv5LczEtcQfe0KFWG5nBMZUACoH75wA/view'},
        {title:"PHS 420 Second Class Notes", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/19VMs04XmsEvXLh2coSRrbmZZ_LPD_NjW/view'},
        {title:"PHS 420 Notes (Richard)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1slzdB0D2ytvwuXFIkyJyol-gfuyq_SEy/view'},
        {title:"PHS 420 2nd Note", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1AYPxBFMOxHPpRCr-Wp_d9821hhrk6sE9/view'},
        {title:"PHS 420 2023/2024 Exam Past Questions", type:'Past Questions',
          url:'https://drive.google.com/file/d/1-ya97ouD3BSnJd4p2LWyoBXs6IKeo_2h/view'},
        {title:"PHS 420 Test & Exam Past Questions (2019–2022)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1OuAM-dPrq2N8P3t7cJshAEHthbAuBLap/view'},
        {title:"PHS 420 Quantum Mechanics Past Question Bank", type:'Past Questions',
          url:'https://drive.google.com/file/d/15a13xdzcC6VoXPT3RDCuQ7phzdKWaXeJ/view'},
        {title:"PHS 420 2024 Test Questions", type:'Past Questions',
          url:'https://drive.google.com/file/d/1lqsNrbkVlfAzbAOPVgekrNOKF6faDRJI/view'},
        {title:"PHS 420 Dr. Akala Assignment Solutions", type:'Solutions',
          url:'https://drive.google.com/file/d/1gfxJRmjjVaIaMrZ6DoKhDgHVf2oC77qk/view'}
      ]),
    course('PHS 429','Electrodynamics II',
      'Follow time-dependent fields from their sources to electromagnetic waves in matter.',
      'Maxwell’s equations and wave propagation','Displacement current and polarized waves',
      'maxwell faraday/changing-magnetic-flux electrostatics/dipole-fields polarization greens-functions/causal-convolution', [
        {title:"PHS 429 Electrodynamics II Notes (Dr. Ojo)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1DB0eXFCX3_ly78tny24F-g3Nk70Z0xu0/view'},
        {title:"PHS 429 Electrodynamics II Compiled Notes (2024/2025)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/10BWiMAVwCnHPrmlKGVJ15YhCZa08IVNz/view'}
      ]),
    course('PHS 427','Mathematical Physics II',
      'Construct solutions of field equations with tensors, Green’s functions and spectral methods.',
      'Tensor calculus and Green’s functions','Residues and Sturm–Liouville expansions',
      'tensors greens-functions sturm-liouville special-functions contour-integration fourier', [
        {title:"PHS 427 Mathematical Physics II Past Questions (PDEs, Laurent Series & Sturm-Liouville)", type:'Past Questions',
          url:'https://drive.google.com/file/d/1RYxAvC4e2hAPfWzuIe6onSzqs66qdFmX/view'}
      ]),
    course('PHS 411','Computational Physics',
      'Choose stable integration schemes and analyze numerical error, sampling and nonlinear dynamics.',
      'ODE integration, Monte Carlo and FFT','Runge–Kutta steps and sampling limits',
      'ode-solvers monte-carlo fft symplectic chaos duffing', [
        {title:"PHS 411 Complete Numerical Analysis Notes (Dr. Ojo)", type:'Lecture Notes',
          url:'https://drive.google.com/file/d/1dztJvX-E4b5GhgDwcJD0FraIgBZvT_R8/view'}
      ]),
    course('PHS 442','Modern Astrophysics',
      'Use radiation, gravitation and nuclear energy to explain stellar structure and redshift.',
      'Stellar equilibrium and radiation spectra','Luminosity, fusion rates and redshift',
      'stellar-structure cosmological-redshift blackbody gravitation fission-fusion/thermal-reaction-rate fission-fusion/mass-defect doppler/light-doppler-shift'),
    course('APH 421/PHS 425','Applied Electronics',
      'Model semiconductor devices, timing networks and sensors in practical circuits.',
      'Diode circuits and sensor response','Junction capacitance, RC filters and Hall voltage',
      'pn-junction kirchhoff resonance/electrical-resonance hall-effect/hall-coefficient capacitance/capacitor-networks')
  ];
  const materialGroups = [
    {title:'Lecture Notes & Textbooks', icon:'book', types:['Lecture Notes','Textbook']},
    {title:'Past Questions', icon:'paper', types:['Past Questions','MCQ Set']},
    {title:'Assignments & Solutions', icon:'quiz', types:['Assignment','Solutions']},
    {title:'Course Folders', icon:'drive', types:['Folder']}
  ];
  const materialTypes = materialGroups.flatMap(group=>group.types);
  const levels = [...new Set(courses.map(item=>item.level))];
  const byId = new Map(courses.map(item=>[item.id,item]));

  function matches(item,topic,section) {
    return item.matches.includes(topic.id) || item.matches.includes(topic.id+'/'+section.id);
  }

  function driveUrl(value) {
    if (typeof value !== 'string' || !value.trim() || value.length>2000) return '';
    try {
      const url = new URL(value);
      if (url.username || url.password) return '';
      if (url.origin==='https://docs.google.com') {
        return /^\/document\/(?:u\/\d+\/)?d\/[\w-]+(?:\/(?:edit|view|preview))?\/?$/.test(url.pathname) ? url.href : '';
      }
      if (url.origin!=='https://drive.google.com') return '';
      const path = url.pathname.replace(/^\/drive\/u\/\d+\//,'/drive/');
      const file = /^\/(?:drive\/folders|file\/d)\/[\w-]+(?:\/(?:view|edit|preview))?\/?$/.test(path);
      const legacy = ['/open','/folderview','/uc'].includes(path) && /^[\w-]+$/.test(url.searchParams.get('id') || '');
      return file || legacy ? url.href : '';
    } catch { return ''; }
  }

  // A student link carries a Drive URL in the fragment. It never writes to storage.
  function route(path) {
    const [base,query] = path.split('?');
    const [,slug,action] = base.split('/');
    const id = aliases.get(slug) || slug;
    if (levels.some(level=>id===level+'l')) return 'vault/'+id;
    if (!byId.has(id)) return 'vault';
    if (action==='concepts') return 'vault/'+id+'/concepts';
    const drive = driveUrl(new URLSearchParams(query).get('drive'));
    return 'vault/'+id+(drive?'?drive='+encodeURIComponent(drive):'');
  }

  return {courses,levels,byId,matches,driveUrl,materialGroups,materialTypes,route};
})();

function createVaultView({catalog,esc,icon,topicCard,readStorage,saveStorage,canEdit,announce,copy}) {
  const {courses,levels,byId,matches,driveUrl,materialGroups,materialTypes} = window.UnilagVault;
  const key = item => 'vault.'+item.id;
  const savedLink = item => driveUrl(readStorage(key(item),''));

  const extrasKey = item => key(item)+'.materials';
  const external = ' target="_blank" rel="noopener noreferrer"';

  function extraMaterials(item) {
    const list = readStorage(extrasKey(item),[]);
    if (!Array.isArray(list)) return [];
    return list.filter(m=>typeof m?.title==='string' && m.title.trim() && m.title.length<=150 &&
      materialTypes.includes(m.type) && driveUrl(m.url));
  }

  function primaryUrl(item,extras) {
    return savedLink(item) || item.driveUrl || extras[0]?.url || '';
  }

  function badges(topic,section) {
    const references = [];
    const drives = [];
    for (const item of courses.filter(course=>matches(course,topic,section))) {
      references.push('<a href="#/vault/'+item.id+'" aria-label="UNILAG Course Reference: '+esc(item.code)+
        '" title="'+esc(item.title)+'">'+esc(item.code)+'</a>');
      const url = primaryUrl(item,extraMaterials(item));
      if (url) drives.push('<a href="'+esc(url)+'"'+external+'>'+icon('drive')+
        'Open '+esc(item.code)+' Drive Materials'+icon('arrow-up-right')+'</a>');
    }
    if (!references.length) return '';
    return '<nav class="vault-badges" aria-label="UNILAG course references"><span>'+
      icon('vault')+' UNILAG Course Reference:</span>'+references.join('')+
      (drives.length?'<div class="vault-quick">'+drives.join('')+'</div>':'')+'</nav>';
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

  function materialList(item,extras,editable) {
    const materials = item.materials.concat(extras);
    if (!materials.length) return '';
    const groups = item.level===200 ? materialGroups :
      [{title:'Course materials',icon:'book',types:materialTypes}];
    return groups.map(group=>{
      // Keep the original index for removing curator additions after grouping.
      const rows = [];
      materials.forEach(({url,title,type},index)=>{
        if (!group.types.includes(type)) return;
        const local = index-item.materials.length;
        rows.push('<li><a href="'+esc(url)+'"'+external+'><span class="vault-type" data-type="'+type+'">'+type+
          '</span><span>'+esc(title)+'</span>'+icon('arrow-up-right')+'</a>'+
          (editable && local>=0?'<button class="icon-button" type="button" data-remove-material="'+local+
            '" aria-label="Remove '+esc(title)+'">'+icon('close')+'</button>':'')+'</li>');
      });
      if (!rows.length) return '';
      return '<details class="vault-materials" data-group="'+group.icon+'"><summary>'+icon(group.icon)+
        esc(group.title)+' <span>'+rows.length+'</span>'+icon('down')+'</summary><ul>'+rows.join('')+'</ul></details>';
    }).join('');
  }

  function editor(item,saved) {
    const field = '<label>Google Drive or Docs URL<input type="url" name="drive" maxlength="2000" required '+
      'placeholder="https://drive.google.com/…" ';
    const error = '<p class="form-error" role="alert" hidden></p>';
    const current = saved || item.driveUrl;
    return '<div class="vault-tools"><details class="vault-editor"><summary>'+icon('edit')+
      (current?'Edit':'Add')+' main link</summary><form class="stack" novalidate>'+
      field+'value="'+esc(current)+'"></label>'+error+'<div><button class="button primary" type="submit">Save link</button>'+
      (saved?' <button class="button" type="button" data-remove-drive>'+(item.driveUrl?'Restore default':'Remove link')+'</button>':'')+
      '</div></form></details>'+
      '<details class="vault-editor"><summary>'+icon('plus')+'Add material</summary>'+
      '<form class="stack" data-extra><label>Title<input name="title" required maxlength="150"></label>'+
      '<label>Material type<select name="type">'+materialTypes.map(type=>'<option>'+type+'</option>').join('')+
      '</select></label>'+field+'></label>'+error+'<button type="submit" class="button primary">Save material</button></form></details>'+
      (saved?'<button class="button" type="button" data-student-link>'+icon('copy')+'Copy student link</button>':'')+
      '<p>Changes stay in this browser. A student link shares only your main link.</p></div>';
  }

  function drivePanel(item,shared) {
    const extras = extraMaterials(item);
    const url = shared || primaryUrl(item,extras);
    // Keep the familiar PHS 121 course button when its default points directly to the file.
    const courseDrive = url.includes('/folders/') || (item.id==='phs-121' && url===item.driveUrl);
    const label = shared ? 'Open shared Drive link' :
      (courseDrive?'Open Course Drive Folder':'Open Main Resource');
    const link = url ? '<a class="button primary vault-primary" href="'+esc(url)+'"'+external+'>'+
      icon('drive')+label+icon('arrow-up-right')+'</a>' : '<span class="vault-empty">Drive materials pending</span>';
    const editable = !shared && canEdit();
    const controls = shared ? '<a class="vault-manage" href="#/vault/'+item.id+'">View local course</a>' :
      (editable ? editor(item,savedLink(item)) : '');
    return link+materialList(item,extras,editable)+controls;
  }

  function card(item,selected,shared) {
    const suggestions = item.materials.length ? '' :
      '<dl><dt>'+icon('book')+'Suggested reading</dt><dd>'+esc(item.notes)+'</dd>'+
      '<dt>'+icon('paper')+'Practice topics</dt><dd>'+esc(item.questions)+'</dd></dl>';
    return '<article class="panel vault-card" data-vault-course="'+item.id+'" tabindex="-1"'+
      (selected?' aria-current="location"':'')+'><a class="vault-code" href="#/vault/'+item.id+'">'+esc(item.code)+'</a>'+
      '<h4>'+esc(item.title)+'</h4><p>'+esc(item.synopsis)+'</p>'+suggestions+
      '<div class="vault-drive">'+drivePanel(item,selected && shared)+'</div>'+
      '<a class="vault-jump" href="#/vault/'+item.id+'/concepts">Jump to Matching Concepts in Router '+icon('arrow')+'</a></article>';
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
      '<p>Browse lecture notes, past questions, MCQs and worked solutions across '+courses.length+' courses.</p></div>'+
      '<nav aria-label="Filter by level">'+filters+'</nav></header>'+
      levels.filter(level=>!filter || filter===level).map(level=>{
        const group = courses.filter(item=>item.level===level);
        return '<details class="vault-level"'+(filter || level===levels[0]?' open':'')+'><summary>'+
          icon('chevron')+'<h3>'+level+' Level</h3><span>'+group.length+' courses</span></summary>'+
          '<div class="course-grid">'+group.map(item=>card(item,item===selected,shared)).join('')+'</div></details>';
      }).join('')+'</div>';

    const root = pane.querySelector('.vault');
    function update(card,storageKey,value,message) {
      if (!canEdit()) return;
      if (!saveStorage(storageKey,value)) return announce('This browser could not save your changes.');
      const panel = card.querySelector('.vault-drive');
      const previousCount = panel.querySelectorAll('[data-remove-material]').length;
      const expanded = new Set([...panel.querySelectorAll('.vault-materials[open]')].map(list=>list.dataset.group));
      panel.innerHTML = drivePanel(byId.get(card.dataset.vaultCourse));
      for (const list of panel.querySelectorAll('.vault-materials')) {
        list.open = expanded.has(list.dataset.group);
      }
      const added = Array.isArray(value) && value.length>previousCount &&
        panel.querySelector('[data-remove-material="'+(value.length-1)+'"]')?.closest('details');
      if (added) added.open = true;
      (added || panel).querySelector('summary').focus({preventScroll:true});
      announce(message);
    }
    root.addEventListener('submit',event=>{
      event.preventDefault();
      if (!canEdit()) return;
      const form = event.target;
      const card = form.closest('.vault-card');
      const item = byId.get(card.dataset.vaultCourse);
      const url = driveUrl(form.elements.drive.value);
      const error = form.querySelector('.form-error');
      error.hidden = false;
      if (!url) {
        error.textContent = 'Paste an HTTPS Google Drive file, folder or Google Docs link.';
        return;
      }
      if (!form.hasAttribute('data-extra')) {
        update(card,key(item),url===item.driveUrl?'':url,'Main link saved.');
        return;
      }
      const title = form.elements.title.value.trim();
      const type = form.elements.type.value;
      const extras = extraMaterials(item);
      if (!title) error.textContent = 'Enter a material title.';
      else if (item.materials.concat(extras).some(entry=>entry.url===url)) error.textContent = 'This link is already listed.';
      else update(card,extrasKey(item),[...extras,{title,type,url}],'Material added.');
    });
    root.addEventListener('click',async event=>{
      const button = event.target.closest('button');
      if (!button || !canEdit()) return;
      const card = button.closest('.vault-card');
      const item = byId.get(card.dataset.vaultCourse);
      if (button.hasAttribute('data-remove-drive')) update(card,key(item),'','Main link reset.');
      if (button.hasAttribute('data-remove-material')) {
        const extras = extraMaterials(item);
        extras.splice(Number(button.dataset.removeMaterial),1);
        update(card,extrasKey(item),extras,'Material removed.');
      }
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
