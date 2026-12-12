'use strict';

// Each case specifies the regime, equation, common error, and source IDs.
// Video searches include the exact subtopic and a selected instructor or channel.
window.PhysicsCatalog = (() => {
  const domains = {
    all: 'All',
    waves: 'Optics & Waves',
    quantum: 'Quantum',
    em: 'Electromagnetism',
    mechanics: 'Mechanics',
    thermo: 'Thermodynamics'
  };
  const levels = { foundation: 'Foundational / Exam Prep (UTME / A-Level)', undergraduate: 'Undergraduate Core', research: 'Research / Grad' };
  const feynman = (volume, chapter, title) => [
    'Feynman Lectures, Vol. ' + volume + ', Ch. ' + chapter,
    title,
    'https://www.feynmanlectures.caltech.edu/' + volume + '_' + String(chapter).padStart(2, '0') + '.html',
    'Feynman, R. P., Leighton, R. B., & Sands, M.'
  ];
  const openstax = (volume, section, slug, title) => [
    'OpenStax University Physics ' + volume + ', §' + section,
    title,
    'https://openstax.org/books/university-physics-volume-' + volume + '/pages/' + section + '-' + slug,
    'Ling, S. J., Sanny, J., & Moebs, W.'
  ];
  const books = {
    slit: openstax(3,'4-1','single-slit-diffraction','Single-Slit Diffraction'),
    grating: openstax(3,'4-4','diffraction-gratings','Diffraction Gratings'),
    bragg: openstax(3,'4-6','x-ray-diffraction','X-Ray Diffraction'),
    diffraction: feynman('I',31,'Diffraction'),
    interference: feynman('I',30,'Interference'),
    double: openstax(3,'3-2','mathematics-of-interference','Mathematics of Interference'),
    film: openstax(3,'3-4','interference-in-thin-films','Interference in Thin Films'),
    polarization: openstax(3,'1-7','polarization','Polarization'),
    reflection: openstax(3,'1-2','the-law-of-reflection','The Law of Reflection'),
    refraction: openstax(3,'1-3','refraction','Refraction'),
    tir: openstax(3,'1-4','total-internal-reflection','Total Internal Reflection'),
    sound: feynman('I',47,'Sound. The Wave Equation'),
    modes: feynman('I',49,'Modes'),
    resonance: feynman('I',23,'Resonance'),
    doppler: openstax(1,'17-7','the-doppler-effect','The Doppler Effect'),
    relativity: feynman('I',15,'The Special Theory of Relativity'),
    spacetime: feynman('I',17,'Space-Time'),
    rem: feynman('I',16,'Relativistic Energy and Momentum'),
    particle: feynman('I',38,'The Relation of Wave and Particle Viewpoints'),
    photo: openstax(3,'6-2','photoelectric-effect','Photoelectric Effect'),
    compton: openstax(3,'6-3','the-compton-effect','The Compton Effect'),
    bohr: openstax(3,'6-4','bohrs-model-of-the-hydrogen-atom','Bohr’s Model of the Hydrogen Atom'),
    hydrogen: openstax(3,'8-2','the-hydrogen-atom','The Hydrogen Atom'),
    tunnel: openstax(3,'7-6','the-quantum-tunneling-of-particles-through-potential-barriers','The Quantum Tunneling of Particles through Potential Barriers'),
    schrodinger: openstax(3,'7-2','the-schrodinger-equation','The Schrödinger Equation'),
    box: openstax(3,'7-4','the-quantum-particle-in-a-box','The Quantum Particle in a Box'),
    qho: openstax(3,'7-5','the-quantum-harmonic-oscillator','The Quantum Harmonic Oscillator'),
    uncertainty: feynman('III',16,'The Dependence of Amplitudes on Position'),
    spin: feynman('III',5,'Spin One'),
    faraday: feynman('II',17,'The Laws of Induction'),
    maxwell: feynman('II',18,'The Maxwell Equations'),
    magnetic: feynman('II',13,'Magnetostatics'),
    potential: feynman('II',4,'Electrostatics'),
    gauss: feynman('II',5,'Application of Gauss’ Law'),
    dielectric: feynman('II',10,'Dielectrics'),
    circuit: openstax(2,'10-3','kirchhoffs-rules','Kirchhoff’s Rules'),
    rc: openstax(2,'10-5','rc-circuits','RC Circuits'),
    ac: feynman('II',22,'AC Circuits'),
    energy: feynman('I',4,'Conservation of Energy'),
    work: feynman('I',13,'Work and Potential Energy (A)'),
    newton: feynman('I',9,'Newton’s Laws of Dynamics'),
    momentum: feynman('I',10,'Conservation of Momentum'),
    rotation: feynman('I',18,'Rotation in Two Dimensions'),
    angular: feynman('I',19,'Center of Mass; Moment of Inertia'),
    gravity: feynman('I',7,'The Theory of Gravitation'),
    fluid: feynman('II',40,'The Flow of Dry Water'),
    viscosity: feynman('II',41,'The Flow of Wet Water'),
    lagrange: feynman('II',19,'The Principle of Least Action'),
    hamilton: ['MIT OpenCourseWare 8.09, Ch. 4','Hamiltonian Mechanics','https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/pages/lecture-notes/','MIT OpenCourseWare'],
    gas: feynman('I',39,'The Kinetic Theory of Gases'),
    kinetic: feynman('I',40,'The Principles of Statistical Mechanics'),
    thermo: feynman('I',44,'The Laws of Thermodynamics'),
    thermo2: feynman('I',45,'Illustrations of Thermodynamics'),
    planck: openstax(3,'6-1','blackbody-radiation','Blackbody Radiation'),
    heat: openstax(2,'1-6','mechanisms-of-heat-transfer','Mechanisms of Heat Transfer')
  };
  const wiki = (title, slug) => [title, 'Wikimedia contributors', '', 'https://en.wikipedia.org/wiki/' + (slug || title.replaceAll(' ', '_')), 'Open Reference'];
  const paper = (title, author, year, url) => [title, author, year, url, 'Foundational Paper'];
  const references = {
    airy: wiki('Airy disk'), grating: wiki('Diffraction grating'), fresnel: wiki('Fresnel diffraction'), bragg: paper('The reflection of X-rays by crystals','Bragg, W. H., & Bragg, W. L.',1913,'https://royalsocietypublishing.org/doi/10.1098/rspa.1913.0040'),
    young: paper('On the theory of light and colours','Young, T.',1802,'https://en.wikisource.org/wiki/On_the_Theory_of_Light_and_Colours'),
    film: wiki('Thin-film interference'), michelson: wiki('Michelson interferometer'),
    malus: wiki('Polarizer'), brewster: wiki('Brewster’s angle','Brewster%27s_angle'), jones: wiki('Jones calculus'),
    fermat: wiki('Fermat’s principle','Fermat%27s_principle'), fresnelEq: wiki('Fresnel equations'), fiber: wiki('Total internal reflection'),
    spring: wiki('Harmonic oscillator'), damping: wiki('Damping'), rlc: wiki('RLC circuit'), standing: wiki('Standing wave'), pipe: wiki('Acoustic resonance'), membrane: wiki('Vibrations of a circular membrane'),
    doppler: wiki('Doppler effect'), redshift: wiki('Relativistic Doppler effect'), mach: wiki('Mach cone'),
    einstein: paper('On the Electrodynamics of Moving Bodies','Einstein, A.',1905,'https://www.fourmilab.ch/etexts/einstein/specrel/www/'),
    mass: paper('Does the Inertia of a Body Depend Upon Its Energy Content?','Einstein, A.',1905,'https://www.fourmilab.ch/etexts/einstein/E_mc2/e_mc2.pdf'),
    light: paper('On a Heuristic Point of View Concerning the Production and Transformation of Light','Einstein, A.',1905,'https://en.wikisource.org/wiki/Translation:On_a_Heuristic_Point_of_View_Concerning_the_Production_and_Transformation_of_Light'),
    compton: paper('A Quantum Theory of the Scattering of X-rays by Light Elements','Compton, A. H.',1923,'https://journals.aps.org/pr/abstract/10.1103/PhysRev.21.483'),
    bohr: paper('On the Constitution of Atoms and Molecules, Part I','Bohr, N.',1913,'https://doi.org/10.1080/14786441308634955'),
    rydberg: wiki('Rydberg formula'), selection: wiki('Selection rule'),
    tunnel: wiki('Quantum tunnelling'), gamow: wiki('Alpha decay'), stm: ['The Scanning Tunneling Microscope','Binnig, G., & Rohrer, H.',1986,'https://www.nobelprize.org/prizes/physics/1986/advanced-information/','Nobel Prize Reference'],
    schrodinger: wiki('Schrödinger equation','Schr%C3%B6dinger_equation'), box: wiki('Particle in a box'), qho: wiki('Quantum harmonic oscillator'),
    uncertainty: wiki('Uncertainty principle'), fourier: wiki('Wave packet'), spin: wiki('Stern–Gerlach experiment','Stern%E2%80%93Gerlach_experiment'),
    faraday: paper('Experimental Researches in Electricity','Faraday, M.',1839,'https://www.gutenberg.org/ebooks/14986'),
    transformer: wiki('Transformer'), eddy: wiki('Eddy current'),
    maxwell: paper('A Dynamical Theory of the Electromagnetic Field','Maxwell, J. C.',1865,'https://en.wikisource.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field'),
    poynting: wiki('Poynting vector'), ampere: wiki('Ampère’s circuital law','Amp%C3%A8re%27s_circuital_law'),
    coulomb: wiki('Coulomb’s law','Coulomb%27s_law'), gauss: wiki('Gauss’s law','Gauss%27s_law'), dipole: wiki('Electric dipole moment'),
    kirchhoff: wiki('Kirchhoff’s circuit laws','Kirchhoff%27s_circuit_laws'), rc: wiki('RC circuit'), capacitor: wiki('Capacitor'), dielectric: wiki('Dielectric'),
    principia: ['The Mathematical Principles of Natural Philosophy','Newton, I.',1729,'https://archive.org/details/mathematicalprin00newt','Historical Text'],
    friction: wiki('Friction'), circular: wiki('Centripetal force'), work: wiki('Work (physics)'), energy: wiki('Conservation of energy'), potential: wiki('Potential energy'), collision: wiki('Coefficient of restitution'), rocket: wiki('Tsiolkovsky rocket equation'),
    torque: wiki('Torque'), rolling: wiki('Rolling'), angular: wiki('Angular momentum'), kepler: wiki('Kepler’s laws of planetary motion','Kepler%27s_laws_of_planetary_motion'), escape: wiki('Escape velocity'),
    bernoulli: wiki('Bernoulli’s principle','Bernoulli%27s_principle'), venturi: wiki('Venturi effect'), poiseuille: wiki('Hagen–Poiseuille equation','Hagen%E2%80%93Poiseuille_equation'),
    lagrange: wiki('Euler–Lagrange equation','Euler%E2%80%93Lagrange_equation'), hamilton: wiki('Hamiltonian mechanics'), poisson: wiki('Poisson bracket'),
    thermo: wiki('First law of thermodynamics'), carnot: ['Reflections on the Motive Power of Heat','Carnot, S.',1824,'https://en.wikisource.org/wiki/Reflections_on_the_Motive_Power_of_Heat','Historical Text'],
    entropy: wiki('Entropy (classical thermodynamics)'), boltzmann: wiki('Boltzmann’s entropy formula','Boltzmann%27s_entropy_formula'), gibbs: wiki('Entropy (statistical thermodynamics)'), mixing: wiki('Gibbs paradox'),
    gas: wiki('Ideal gas law'), distribution: wiki('Maxwell–Boltzmann distribution','Maxwell%E2%80%93Boltzmann_distribution'), realgas: wiki('Van der Waals equation'),
    planck: ['On the Law of Distribution of Energy in the Normal Spectrum','Planck, M.',1901,'https://en.wikisource.org/wiki/Translation:On_the_Law_of_Distribution_of_Energy_in_the_Normal_Spectrum','Foundational Paper'],
    wien: wiki('Wien’s displacement law','Wien%27s_displacement_law'), stefan: wiki('Stefan–Boltzmann law','Stefan%E2%80%93Boltzmann_law'),
    conduction: wiki('Thermal conduction'), convection: wiki('Newton’s law of cooling','Newton%27s_law_of_cooling'), radiation: wiki('Thermal radiation')
  };
  const phet = (slug, title) => [title, 'https://phet.colorado.edu/sims/html/' + slug + '/latest/' + slug + '_en.html', 'PhET Interactive Simulations'];
  const sims = {
    waves: phet('wave-interference','Wave Interference'),
    string: phet('wave-on-a-string','Wave on a String'),
    fourier: phet('fourier-making-waves','Fourier: Making Waves'),
    light: phet('bending-light','Bending Light'),
    spectrum: phet('blackbody-spectrum','Blackbody Spectrum'),
    molecules: phet('models-of-the-hydrogen-atom','Models of the Hydrogen Atom'),
    field: phet('charges-and-fields','Charges and Fields'),
    faraday: phet('faradays-law','Faraday’s Law'),
    dc: phet('circuit-construction-kit-dc','Circuit Construction Kit: DC'),
    ac: phet('circuit-construction-kit-ac','Circuit Construction Kit: AC'),
    capacitor: phet('capacitor-lab-basics','Capacitor Lab: Basics'),
    force: phet('forces-and-motion-basics','Forces and Motion: Basics'),
    ramp: phet('energy-skate-park','Energy Skate Park'),
    collision: phet('collision-lab','Collision Lab'),
    spring: phet('masses-and-springs','Masses and Springs'),
    pendulum: phet('pendulum-lab','Pendulum Lab'),
    orbit: phet('keplers-laws','Kepler’s Laws'),
    gravity: phet('gravity-and-orbits','Gravity and Orbits'),
    gas: phet('gas-properties','Gas Properties'),
    heat: phet('energy-forms-and-changes','Energy Forms and Changes'),
    sol: ['Ripple Tank','https://www.falstad.com/ripple/','Paul Falstad'],
    diffraction: ['Diffraction Applet','https://www.falstad.com/diffraction/','Paul Falstad'],
    modes: ['Circular Membrane Waves','https://www.falstad.com/circosc/','Paul Falstad'],
    quantum: ['Quantum Mechanics 1D','https://www.falstad.com/qm1d/','Paul Falstad'],
    polar: ['Polarization Applet','https://www.falstad.com/polarization/','Paul Falstad'],
    maxwell: ['3D Electrodynamics','https://www.falstad.com/emwave2/','Paul Falstad'],
    relativity: ['Minkowski Diagram','https://www.falstad.com/relativity/','Paul Falstad']
  };

  const catalog = [];
  const channels = {
    mit: ['MIT OpenCourseWare', '@mitocw', 'Full University Lecture'],
    khan: ['Khan Academy', '@khanacademy', 'Exam Problem Walkthrough'],
    visual: ['Eugene Khutoryansky', '@EugeneKhutoryansky', 'Intuitive Visual'],
    three: ['3Blue1Brown', '@3blue1brown', 'Intuitive Visual'],
    veritasium: ['Veritasium', '@veritasium', 'Intuitive Visual'],
    org: ['The Organic Chemistry Tutor', '@TheOrganicChemistryTutor', 'Exam Problem Walkthrough']
  };
  const yt = (channel, query) => 'https://www.youtube.com/' + channel + '/search?query=' + encodeURIComponent(query);
  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function concept(id, domain, name, description, aliases, rows) {
    const cases = rows.trim().split('\n').map(line => {
      const [title, short, equation, condition, trap, book, reference, simulation, channel = 'mit', query = short] = line.trim().split('|');
      const level = {khan:'foundation',org:'foundation'}[channel] || 'undergraduate';
      const [creator, handle, tag] = channels[channel];
      const [bookSource, bookTitle, bookUrl, bookAuthor] = books[book];
      const [refTitle, refAuthor, year, refUrl, refTag] = references[reference];
      const resources = [
        {kind:'video', title: query, source:creator, author:creator, tag, level, url:yt(handle, query),
          description: condition, citation:creator + '. ' + query + ' [YouTube channel search].', search:true},
        {kind:'book', title:bookTitle, source:bookSource, author:bookAuthor, tag:'Textbook Reference', level:'undergraduate',
          description:'Read the section alongside the case equation and check its assumptions.', url:bookUrl, citation:bookAuthor + ' ' + bookSource + '. ' + bookTitle + '.'},
        {kind:'paper', title:refTitle, source:refAuthor + (year ? ' · ' + year : ''), author:refAuthor, year, tag:refTag,
          level:refTag === 'Open Reference' ? ['undergraduate','research'] : 'research',
          description:refTag === 'Open Reference' ? 'Open reference for definitions, derivations, and further reading.' : 'Read the original work or the archive’s bibliographic record.',
          url:refUrl, citation:refAuthor + (year ? ' (' + year + '). ' : '. ') + refTitle + '.'}
      ];
      if (simulation) {
        const [simTitle, url, author] = sims[simulation];
        resources.push({kind:'sim', title:simTitle, source:author, author, tag:'Interactive Simulation', level:['foundation','undergraduate'],
          description:'Explore the parameters for this case and compare the output with the equation.', url, citation:author + '. ' + simTitle + ' [Simulation].'});
      }
      return {id:slug(short), title, short, equation, condition, trap, resources};
    });
    catalog.push({id, domain, name, description, aliases:aliases.split('|'), cases});
  }

  concept('diffraction','waves','Diffraction','Waves spreading past an edge or through an aperture. The geometry determines the pattern.', 'bend around obstacle|wave spreading|slit minima|airys disk|resolving power rayleigh criterion|x ray crystallography|fresnel zone|knife edge', `
Single-Slit & Circular Aperture|Far-field apertures|a sin θ = mλ  •  θ₁ ≈ 1.22λ/D|Fraunhofer far field. Identify slit minima or the first dark ring of a circular aperture.|The slit formula gives minima with m ≠ 0. The circular aperture has a different coefficient.|slit|airy|diffraction|mit|Single slit diffraction
Diffraction Grating & Spectroscopy|Gratings & spectra|d sin θ = mλ|Parallel identical grooves illuminated at normal incidence. Use the groove spacing to map angle to wavelength.|Convert lines per mm to spacing in meters. Use a sin θ for the slit envelope.|grating|grating|waves|khan|Diffraction grating
Bragg X-Ray Crystal Diffraction|Bragg X-ray diffraction|2d sin θ = nλ|Coherent scattering from parallel crystal planes. θ is measured from the planes.|Diffractometers commonly report 2θ. The d here is interplanar spacing.|bragg|bragg||mit|Bragg diffraction X ray
Fresnel Near-Field & Knife-Edge|Fresnel near field|F = a²/(λL)|Finite propagation distance; quadratic phase matters when the Fresnel number is not small.|A sharp geometric shadow misses the fringes. Far-field minima need not describe this pattern.|diffraction|fresnel|sol|visual|Fresnel diffraction
`);
  concept('interference','waves','Interference','Superposed waves produce reinforcement or cancellation through relative phase.', 'young double slit|ydse|two slits|soap bubble colours|optical path difference|fringe spacing|newton rings', `
Young’s Double-Slit Interference|Double slit|Δy ≈ λL/d|Coherent slits, small angles and a distant screen. The slit separation is d.|Finite slit width imposes a diffraction envelope.|double|young|waves|khan|Young double slit interference
Thin Films & Reflected Color|Thin films|Δφ = 4πnt cos θₜ/λ₀ + Δφᵣ|Two reflected beams in a film. Include each reflection’s phase reversal.|At a lower-to-higher index reflection the electric field gains π.|film|film||mit|Thin film interference
Michelson Interferometry|Interferometry|Δm = 2ΔL/λ|A mirror moves by ΔL in one arm, changing the round-trip optical path.|A mirror displacement changes the path by twice that distance.|interference|michelson||mit|Michelson interferometer
`);
  concept('polarization','waves','Polarization','The orientation and phase of a transverse wave’s field components.', 'malus law|polaroid|linear circular elliptical polarization|brewster angle|glare', `
Linear Polarizers & Malus’s Law|Linear polarizers|I = I₀ cos² θ|I₀ is the intensity of the linearly polarized beam reaching the analyzer.|Unpolarized light first loses half its intensity in an ideal polarizer.|polarization|malus|polar|khan|Malus law polarization
Brewster Angle & Reflection|Brewster angle|tan θᴮ = n₂/n₁|At a lossless dielectric interface, the p-polarized reflected component vanishes at θᴮ.|The reflected light is s-polarized. Refraction still occurs.|polarization|brewster|light|mit|Brewster angle polarization
Circular & Elliptical Polarization|Jones vectors|Eᵧ/Eₓ = ±i|Equal component magnitudes and a π/2 phase difference give circular polarization.|The handedness label depends on the viewing and phase conventions.|polarization|jones|polar|visual|Circular polarization
`);
  concept('refraction','waves','Reflection & Refraction','Track rays crossing or reflecting at interfaces between materials.', 'snell|glass prism|apparent depth|critical angle|optical fibre|mirror law|total internal reflection', `
Specular Reflection|Reflection|θᵢ = θᵣ|At a smooth interface, incident and reflected rays lie in the plane of incidence.|Measure angles from the surface normal.|reflection|fermat|light|khan|Law of reflection
Snell’s Law & Apparent Depth|Refraction|n₁ sin θ₁ = n₂ sin θ₂|For a stationary interface the frequency stays fixed and the wave speed can change.|Wavelength changes in the new medium while frequency stays fixed.|refraction|fresnelEq|light|khan|Snell law refraction
Total Internal Reflection|Critical angle|sin θ꜀ = n₂/n₁|Inside the higher-index medium, incidence above θ꜀ produces total internal reflection.|TIR is possible only when n₁ > n₂. An evanescent field still extends across the interface.|tir|fiber|light|khan|Total internal reflection
`);
  concept('resonance','waves','Resonance','A drive near a natural frequency can build a large response.', 'resonant frequency|forced vibration|sharpness q factor|damping|forced oscillation|tacoma|lc resonance', `
Driven Mechanical Oscillator|Mechanical resonance|ω₀ = √(k/m)|A sinusoidal drive can produce a large displacement amplitude near ω₀ for weak damping.|For finite damping the displacement peak lies below ω₀.|resonance|spring|spring|mit|Driven harmonic oscillator resonance
Damping, Bandwidth & Q|Damped response|Q ≈ ω₀/Δω|Use the full half-power bandwidth of a lightly damped single resonance.|Half power means amplitude is 1/√2 of its peak.|resonance|damping||mit|Damped driven oscillator Q factor
Series RLC Resonance|Electrical resonance|ω₀ = 1/√(LC)|Series RLC reactances cancel and current peaks for a fixed drive voltage.|R limits the current. Individual reactive voltages can exceed the source voltage.|ac|rlc|ac|org|Series RLC resonance
`);
  concept('standing-waves','waves','Standing Waves','Boundary conditions pick out the frequencies of stationary wave patterns.', 'stationary wave|node antinode|organ pipe|closed pipe|vibrating string|harmonics|fundamental overtone', `
Strings Fixed at Both Ends|String modes|fₙ = nv/(2L)|Both ends are displacement nodes on a uniform string.|Fundamental mode has n = 1 and wavelength 2L.|modes|standing|string|khan|Standing waves on a string
Open & Closed Air Columns|Air columns|fₙ = nv/(4L), n = 1, 3, 5, …|One end closed, one open; this expression neglects the open-end correction.|A displacement node is a pressure antinode.|sound|pipe||mit|Open closed organ pipe harmonics
Circular Membrane Modes|Drum modes|fₘₙ = cjₘₙ/(2πR)|A clamped, uniform circular membrane has radial modes set by Bessel zeros jₘₙ.|Drum frequencies generally are not integer multiples of the fundamental.|modes|membrane|modes|visual|Circular membrane vibration modes
`);
  concept('doppler','waves','Doppler Effect','Relative motion changes the frequency an observer receives.', 'siren pitch|moving observer source|speed trap|radar shift|redshift|blueshift|sonic boom', `
Sound from Moving Sources|Acoustic Doppler|f′ = f(v + vₒ)/(v − vₛ)|Choose vₒ positive toward the source and vₛ positive toward the observer, measured in the medium frame.|Source motion changes wavelength. Observer motion changes the rate at which wavefronts are encountered.|doppler|doppler||khan|Doppler effect sound
Special-Relativistic Redshift|Light Doppler shift|fᵣ/fₑ = √((1 − β)/(1 + β))|For recession directly along the line of sight, β = v/c.|Cosmological redshift need not be a special-relativistic Doppler shift.|relativity|redshift||mit|Relativistic Doppler effect
Supersonic Motion & Mach Cone|Mach cone|sin μ = c/v = 1/M|A steady supersonic source produces a conical shock envelope with half-angle μ.|The sonic boom is heard when the shock reaches the listener, potentially well after closest approach.|sound|mach|sol|visual|Sonic boom Mach cone
`);
  concept('relativity','mechanics','Relativity','Relate times, lengths, and momentum between inertial frames.', 'special relativity|time dilation|length contraction|twin paradox|lorentz transformation|e mc2|mass energy', `
Time Dilation & Proper Time|Time dilation|Δt = γΔτ|Δτ is measured by a clock present at both events.|The two events must occur at the same location in the proper-time clock’s frame.|relativity|einstein|relativity|khan|Time dilation proper time
Length Contraction & Simultaneity|Length and simultaneity|L = L₀/γ  •  Δt′ = γ(Δt − vΔx/c²)|To measure length, locate both endpoints simultaneously in the measuring frame.|Simultaneous endpoint events in one frame generally are not simultaneous in another.|spacetime|einstein|relativity|mit|Length contraction relativity of simultaneity
Relativistic Energy & Momentum|Energy and momentum|E² = (pc)² + (mc²)²|Use invariant rest mass m and total energy E.|For a photon m = 0 but momentum is E/c.|rem|mass||mit|Relativistic energy momentum
`);
  concept('photoelectric','quantum','Photoelectric Effect','Photon energy sets the energy available to eject an electron.', 'photoelectric equation|stopping voltage|work function|threshold frequency|photon energy|photocurrent|compton scattering', `
Threshold & Maximum Electron Energy|Threshold frequency|Kₘₐₓ = hf − φ|Single-photon photoemission from a surface of work function φ.|More intensity gives more incident photons. It does not raise Kₘₐₓ at fixed frequency.|photo|light||khan|Photoelectric effect work function
Stopping Potential & Photocurrent|Stopping potential|Kₘₐₓ = e∣Vₛ∣|A retarding voltage blocks even the fastest photoelectrons at the stopping potential.|Use the magnitude of electron charge and the retarding voltage.|photo|light||org|Photoelectric effect stopping potential
Photoemission vs. Compton Scattering|Compton scattering|Δλ = (h/mₑc)(1 − cos θ)|A photon scatters through θ from a free electron initially at rest.|In Compton scattering, the outgoing photon remains. Photoemission absorbs the incoming photon.|compton|compton||mit|Compton scattering
`);
  concept('bohr','quantum','Bohr Model & Atomic Spectra','Use quantized bound states to explain the hydrogen spectrum.', 'bohr atom|hydrogen spectrum|balmer series|lyman series|rydberg formula|electron jump|atomic line spectrum', `
Hydrogenic Energy Levels|Bohr energy levels|Eₙ ≈ −13.6 Z²/n² eV|One electron bound to a nucleus of charge Ze; reduced-mass and relativistic corrections omitted.|The energy zero is a free electron infinitely far away.|bohr|bohr|molecules|khan|Bohr model hydrogen energy levels
Lyman, Balmer & Paschen Series|Spectral series|1/λ = Rᴴ(1/n_f² − 1/n_i²)|For hydrogen emission, the initial level is above the final level. Balmer lines terminate at n = 2.|The Balmer series includes ultraviolet lines near its limit.|bohr|rydberg|molecules|org|Rydberg equation Balmer series
Quantum Orbitals & Selection Rules|Atomic transitions|Δℓ = ±1  •  Δm = 0, ±1|Electric dipole transitions between hydrogenic orbitals. Polarization sets allowed Δm.|Bohr orbits are a model; orbitals are quantum probability amplitudes.|hydrogen|selection|molecules|mit|Atomic electric dipole selection rules
`);
  concept('quantum-tunneling','quantum','Quantum Tunneling','A quantum state can transmit through a classically forbidden region.', 'quantum tunnelling|potential barrier|evanescent wave|alpha decay gamow|scanning tunneling microscope stm|penetration depth', `
Finite Rectangular Barrier|Barrier transmission|T ∝ exp(−2κa), κ = √(2m(V₀−E))/ℏ|Stationary scattering with E < V₀ and an opaque rectangular barrier of width a.|The amplitude exponent is half the probability exponent.|tunnel|tunnel|quantum|visual|Quantum tunneling potential barrier
Alpha Decay & WKB|Alpha decay|T ≈ exp(−2∫κ(x) dx)|Integrate across the classically forbidden region between the turning points.|The decay rate also depends on the attempt frequency and nuclear structure.|tunnel|gamow||mit|WKB alpha decay tunneling
Scanning Tunneling Microscopy|Tunneling microscopy|I ∝ exp(−2κs)|For a simple vacuum gap model, s is the tip–sample separation, with bias and electronic structure held fixed.|Contrast depends on the local electronic density of states as well as topography.|tunnel|stm||mit|Scanning tunneling microscope
`);
  concept('schrodinger','quantum','Schrödinger Equation','Evolve an amplitude or solve for stationary quantum states.', 'schrodinger|schroedinger|schrodingers equation|wavefunction|particle in box|infinite square well|quantum oscillator|tise tdse', `
Time Evolution & Stationary States|Time evolution|iℏ∂ψ/∂t = Ĥψ|For a time-independent Hamiltonian, an energy eigenstate gains a global phase.|A superposition of different energies can have a time-dependent probability density.|schrodinger|schrodinger|quantum|mit|Time dependent Schrodinger equation
Particle in an Infinite Well|Infinite square well|Eₙ = n²π²ℏ²/(2mL²)|An infinite one-dimensional well forces ψ to vanish at both walls.|n begins at 1. n = 0 gives the zero function.|box|box|quantum|khan|Particle in a box
Quantum Harmonic Oscillator|Oscillator eigenstates|Eₙ = ℏω(n + ½)|For V(x) = mω²x²/2, ladder operators connect neighboring number states.|Unlike the infinite well, n begins at 0, with nonzero zero-point energy.|qho|qho|quantum|mit|Quantum harmonic oscillator ladder operators
`);
  concept('uncertainty','quantum','Quantum Uncertainty','Use state-dependent spreads and noncommuting observables.', 'heisenberg|position momentum|uncertainty principle|de broglie packet|spin measurement|standard deviation', `
Position & Momentum Spreads|Position–momentum|σₓσₚ ≥ ℏ/2|σ denotes the standard deviation of an ensemble of identically prepared states.|The inequality describes state spreads independently of instrument precision.|uncertainty|uncertainty|quantum|khan|Heisenberg uncertainty principle
Fourier Wave Packets|Fourier bandwidth|σₓσₖ ≥ ½  •  p = ℏk|The amplitude distributions in position and wavenumber are Fourier pairs.|A single momentum plane wave is delocalized and not square-normalizable on the line.|particle|fourier|fourier|three|Fourier transform uncertainty principle
Spin & Noncommuting Observables|Spin measurements|σAσB ≥ ½ ∣⟨[A,B]⟩∣|The Robertson bound is evaluated in the prepared state.|A vanishing expectation of the commutator does not guarantee compatible measurements.|spin|spin||mit|Stern Gerlach spin measurements
`);
  concept('faraday','em','Faraday’s Law','A changing flux produces an emf with a direction set by Lenz’s law.', 'faraday|electromagnetic induction|lenz law|magnetic flux|generator|transformer turns ratio|eddy currents', `
Induced EMF & Lenz’s Law|Changing magnetic flux|ℰ = −N dΦᴮ/dt|Identical turns link the same flux. The sign follows an oriented loop and normal.|The response opposes the change in flux. It need not oppose the original field.|faraday|faraday|faraday|khan|Faraday law Lenz law
Motional EMF & Eddy Currents|Motional EMF|ℰ = Bℓv|For a straight rod with mutually perpendicular field, length, and velocity.|A moving rod can develop a voltage with the circuit open.|faraday|eddy|faraday|mit|Motional emf eddy currents
Ideal Transformer|Transformer ratio|Vₛ/Vₚ = Nₛ/Nₚ|Ideal coupled windings, negligible losses, driven by varying flux.|Steady DC does not drive steady secondary emf.|faraday|transformer|ac|org|Ideal transformer turns ratio
`);
  concept('maxwell','em','Maxwell’s Equations','Relate electric and magnetic fields to sources or to each other.', 'maxwell laws|displacement current|ampere maxwell law|electromagnetic wave|poynting flux|speed of light maxwell', `
Electrostatic & Magnetic Gauss Laws|Divergence laws|∇·E = ρ/ε₀  •  ∇·B = 0|For microscopic fields in SI, electric charges source divergence of E.|Zero magnetic flux through a closed surface need not imply B = 0.|maxwell|maxwell|field|visual|Maxwell equations divergence Gauss law
Ampère–Maxwell & Displacement Current|Displacement current|∇×B = μ₀J + μ₀ε₀∂E/∂t|Time-varying electric flux contributes even between ideal capacitor plates.|Conduction current does not cross the dielectric gap of an ideal capacitor.|maxwell|ampere|maxwell|visual|Maxwell displacement current
Vacuum Waves & Poynting Flux|Electromagnetic waves|c = 1/√(μ₀ε₀)  •  S = E × B/μ₀|In source-free vacuum, plane-wave E and B are transverse and in phase.|Use the time average of S for irradiance under sinusoidal illumination.|maxwell|poynting|maxwell|mit|Electromagnetic waves Poynting vector
`);
  concept('electrostatics','em','Electrostatics','Use charge distributions, symmetry, or potentials to find static fields.', 'coulomb|electric field|gauss law|electric potential|point charge|electric dipole|flux', `
Coulomb Force & Point Charges|Point charge fields|F = kq₁q₂ r̂/r²|Use r̂ from the source q₁ to the test charge q₂ and sum forces as vectors.|Electric potential sums as a scalar; electric field sums as a vector.|potential|coulomb|field|khan|Coulomb law electric force
Gauss’s Law & Symmetry|Gaussian surfaces|∮ E·dA = Qₑₙ꜀/ε₀|The law is general. Spherical, cylindrical, or planar symmetry makes it easy to extract E.|External charges can affect E everywhere on the surface despite zero net flux contribution.|gauss|gauss|field|mit|Gauss law electric field symmetry
Electric Dipoles & Potential|Dipole fields|V ≈ kp cos θ/r²|For a localized neutral dipole at r much greater than the charge separation.|The potential and field have different distance scaling, 1/r² and 1/r³.|potential|dipole|field|mit|Electric dipole potential
`);
  concept('kirchhoff','em','Kirchhoff’s Circuit Laws','Balance current at nodes and voltage around loops in lumped circuits.', 'kirchhoff|kcl kvl|junction rule|loop rule|current split|voltage divider|multi loop circuits|mesh current', `
Junction Rule & Current Splits|Node currents|Σ Iᵢ = 0|Use signed currents at an ideal node with no charge buildup.|A negative solution reverses the assumed current direction.|circuit|kirchhoff|dc|khan|Kirchhoff junction rule
Loop Rule & Multi-loop Networks|Loop voltages|Σ ΔVᵢ = 0|Use a lumped circuit, with flux-induced emf represented by circuit elements if present.|Across a resistor in the assumed current direction, the voltage change is −IR.|circuit|kirchhoff|dc|org|Kirchhoff laws multiple loops
RC Charging & Discharging|RC transients|V꜀(t) = V∞ + (V₀ − V∞)e^(−t/RC)|For a single time constant, R is the equivalent resistance seen by C.|A capacitor voltage cannot jump without an impulse of current.|rc|rc|dc|org|RC circuits charging discharging
`);
  concept('capacitance','em','Capacitance','Quantify stored charge and field energy between conductors.', 'capacitor|parallel plates|dielectric constant|capacitors series parallel|energy stored capacitance', `
Parallel Plates & Dielectrics|Parallel plates|C ≈ εA/d|Uniform linear dielectric fills the gap. Neglect the fringing field.|For fixed charge, inserting a dielectric lowers V. For fixed V, charge instead increases.|dielectric|dielectric|capacitor|khan|Parallel plate capacitor dielectric
Series & Parallel Combinations|Capacitor networks|C∥ = ΣCᵢ  •  1/Cₛ = Σ 1/Cᵢ|For series, the intermediate isolated nodes start neutral.|Series capacitors share charge magnitude. Parallel capacitors share voltage.|rc|capacitor|dc|org|Capacitors in series and parallel
Stored Field Energy|Capacitor energy|U = Q²/(2C) = CV²/2|A linear capacitor is charged quasi-statically from zero charge.|When the battery stays connected it can exchange energy as geometry changes.|dielectric|capacitor|capacitor|khan|Energy stored in a capacitor
`);
  concept('newton','mechanics','Newton’s Laws','Connect forces, motion, and interactions through free-body diagrams.', 'newtons second law|f ma|free body diagram|friction inclined plane|tension pulley|centripetal acceleration|banked curve', `
Free-Body Diagrams & Tension|Force balance|Σ F⃗ = ma⃗|For constant mass in an inertial frame, sum the forces on the chosen body.|Third-law partners act on different bodies and never cancel on one free-body diagram.|newton|principia|force|khan|Newton laws free body diagrams
Static & Kinetic Friction|Friction and inclines|fₛ ≤ μₛN  •  fₖ ≈ μₖN|Static friction adjusts up to its limit; these models describe dry contact.|N may differ from mg on an incline or under additional vertical forces.|newton|friction|force|org|Static kinetic friction inclined plane
Uniform Circular Motion|Centripetal acceleration|aᵣ = v²/r|Constant speed around a circle still requires an inward net force.|Centripetal force is the net inward component of actual forces.|newton|circular||khan|Centripetal force circular motion
`);
  concept('work-energy','mechanics','Work & Energy','Track transfers and storage with a clear choice of system.', 'work done by force|kinetic energy|potential energy|power|mechanical advantage|energy conservation|work energy theorem', `
Variable Forces & Net Work|Work–energy theorem|Wₙₑₜ = ∫F⃗ₙₑₜ·dr⃗ = ΔK|For a particle, sum work from every force over the actual path.|Forces perpendicular to instantaneous motion do no instantaneous work.|work|work|ramp|khan|Work energy theorem
Conservative Forces & Potentials|Potential energy|Fₓ = −dU/dx|In one dimension, choose the potential’s arbitrary reference and keep it consistent.|Only potential energy differences affect motion in this model.|work|potential|ramp|mit|Conservative forces potential energy
Mechanical Energy & Dissipation|Energy bookkeeping|Δ(K + U) = Wₙ꜀|Mechanical energy can be transferred to internal energy or through external work.|Friction can change mechanical energy, while total energy of an isolated system is conserved.|energy|energy|ramp|khan|Conservation of mechanical energy friction
`);
  concept('momentum','mechanics','Momentum & Collisions','Analyze impulses and exchanges inside an isolated system.', 'impulse|elastic inelastic collision|recoil|momentum conservation|rocket equation|explosion|coefficient restitution', `
Impulse–Momentum Theorem|Impulse|J⃗ = ∫F⃗ₑₓₜ dt = Δp⃗|Net external force acts on the selected constant-mass system during the given interval.|Force is the slope of a momentum–time graph, while impulse is area under a force–time graph.|momentum|principia|collision|khan|Impulse momentum theorem
Elastic & Inelastic Collisions|Collision types|Σp⃗ᵢ = Σp⃗_f  •  Kᵢ = K_f only if elastic|External impulse is negligible during impact.|Momentum conservation alone does not determine an arbitrary collision’s outgoing velocities.|momentum|collision|collision|khan|Elastic inelastic collisions
Rocket Propulsion & Variable Mass|Rocket equation|Δv = vₑ ln(m₀/m_f)|Ideal one-dimensional thrust with constant relative exhaust speed and no external forces.|Using F = ma alone for the changing mass discards the momentum flux of the exhaust.|momentum|rocket||mit|Rocket equation variable mass
`);
  concept('rotation','mechanics','Rotation & Angular Momentum','Explain torques, rotational acceleration, and angular momentum exchange.', 'moment of inertia|angular velocity|torque|couple|rolling without slipping|flywheel|angular momentum', `
Torque & Moment of Inertia|Fixed-axis rotation|τᵥ = Iᵥα|A rigid body rotates about a fixed axis v with constant moment of inertia.|Torque depends on the chosen axis and the perpendicular lever arm.|rotation|torque||khan|Torque moment of inertia
Rolling Without Slipping|Rolling constraint|v꜀ₘ = Rω  •  K = mv꜀ₘ²/2 + I꜀ₘω²/2|On a stationary surface the instantaneous point of contact has zero velocity.|Static friction can enforce the constraint while doing no work on an ideal rigid roller.|angular|rolling||mit|Rolling without slipping
Conservation of Angular Momentum|Angular momentum balance|dL⃗/dt = τ⃗ₑₓₜ|Use torques and angular momentum about the same inertial origin.|A change in moment of inertia can change angular velocity while L stays constant.|rotation|angular||khan|Conservation of angular momentum
`);
  concept('gravitation','mechanics','Gravitation & Orbits','Connect inverse-square gravity with orbital motion and escape.', 'gravity|kepler|satellite orbital speed|escape speed|gravitational potential|g altitude|planets', `
Inverse-Square Field & Potential|Gravitational field|g = GM/r²  •  U = −GMm/r|Outside a sphere with spherical density, treat mass as concentrated at the center.|Use distance from the center, not altitude above the surface.|gravity|principia|gravity|khan|Newton law universal gravitation
Kepler Orbits & Orbital Period|Kepler’s third law|T² = 4π²a³/[G(M + m)]|For an isolated Newtonian two-body ellipse, a is the relative orbit’s semimajor axis.|Orbital speed changes around an ellipse. Use a, not its instantaneous radius.|gravity|kepler|orbit|khan|Kepler laws planetary motion
Escape Speed & Binding Energy|Escape speed|vₑ = √(2GM/r)|Ballistic launch from r in an isolated spherical field, neglecting drag and rotation.|Escape from r is √2 times circular orbit speed there.|gravity|escape|gravity|org|Escape velocity gravitational potential
`);
  concept('bernoulli','mechanics','Bernoulli & Fluid Flow','Distinguish ideal streamline energy from real viscous pressure losses.', 'bernoulli equation|continuity equation|venturi effect|torricelli efflux|pipe flow|poiseuille|pressure head|fluid velocity', `
Ideal Flow Along a Streamline|Bernoulli equation|p + ½ρv² + ρgh = constant|Steady, incompressible, inviscid flow along a streamline without external energy input.|Compare points on the same streamline unless additional conditions justify a common constant.|fluid|bernoulli||khan|Bernoulli equation fluid dynamics
Continuity & Venturi Meters|Venturi flow|A₁v₁ = A₂v₂|For steady incompressible flow, section-averaged normal speeds obey volume conservation.|Continuity gives the speed ratio. The pressure drop requires an energy or momentum model.|fluid|venturi||org|Venturi effect continuity equation
Viscous Poiseuille Flow|Laminar pipe flow|Q = πR⁴Δp/(8ηL)|Fully developed, steady, laminar Newtonian flow in a straight circular pipe.|Using diameter in place of radius raises the predicted flow by a factor of 16.|viscosity|poiseuille||mit|Hagen Poiseuille equation laminar pipe
`);
  concept('hamiltonian','mechanics','Hamiltonian & Lagrangian Mechanics','Express dynamics through action, phase space, and conserved quantities.', 'hamiltonian|lagrangian|least action|euler lagrange|poisson bracket|canonical momentum|hamiltons equations|phase space', `
Euler–Lagrange Equations|Action and variation|d/dt(∂L/∂q̇) = ∂L/∂q|Stationary action under variations of fixed-endpoint paths and independent coordinates.|The action is stationary and may fail to be a minimum.|lagrange|lagrange||mit|Euler Lagrange equations principle of least action
Legendre Transform & Hamilton’s Equations|Hamiltonian dynamics|q̇ = ∂H/∂p  •  ṗ = −∂H/∂q|Use canonical p and a nonsingular Legendre transform from the velocities.|Canonical momentum can differ from mechanical momentum, for example in a magnetic field.|hamilton|hamilton||mit|Hamilton equations Legendre transform
Poisson Brackets & Conserved Quantities|Poisson brackets|dA/dt = ∂A/∂t + {A,H}|Use canonical coordinates and momenta to evaluate the bracket.|A vanishing bracket is sufficient only when A also has no explicit time dependence.|hamilton|poisson||mit|Poisson brackets conserved quantities
`);
  concept('thermodynamics','thermo','Thermodynamic Laws','Track energy, heat, and work across processes and cycles.', 'first law|second law|adiabatic isothermal|pv diagram|heat engine efficiency|carnot cycle|refrigerator cop', `
First Law & Sign Conventions|Energy conservation|ΔU = Q − Wᵦᵧ|Here Q is heat into the system and Wᵦᵧ is work done by the system.|Heat and work are path-dependent, while internal energy is a state function.|thermo|thermo|gas|khan|First law thermodynamics work heat
Isothermal & Adiabatic Gas Paths|Expansion paths|pVᵞ = constant|For reversible adiabatic expansion of an ideal gas with constant heat capacities.|An adiabatic path sets Q = 0. Temperature can change.|thermo2|thermo|gas|mit|Adiabatic isothermal expansion ideal gas
Heat Engines & Carnot Bound|Carnot efficiency|η ≤ 1 − T꜀/Tₕ|A cyclic heat engine between two reservoirs; equality requires reversibility.|Use absolute temperatures in kelvin.|thermo2|carnot||khan|Carnot engine efficiency
`);
  concept('entropy','thermo','Entropy','Connect reversible heat, multiplicity, and irreversibility.', 'entropy change|disorder|boltzmann entropy|second law entropy|irreversible process|gibbs entropy|mixing entropy', `
Clausius Entropy & Reversible Paths|Thermodynamic entropy|ΔS = ∫ δQᵣₑᵥ/T|Integrate along a reversible path connecting equilibrium states, even if the real path is irreversible.|An isolated system can gain entropy even with zero heat transfer.|thermo|entropy||khan|Entropy change reversible path
Multiplicity & Boltzmann Entropy|Microstate counting|S = kᴮ ln Ω|For an isolated macrostate with Ω equally probable accessible microstates.|Use the logarithm of multiplicity. Multiplicities multiply for independent subsystems.|kinetic|boltzmann|gas|mit|Boltzmann entropy microstates
Gibbs Entropy & Mixing|Ensemble entropy|S = −kᴮ Σ pᵢ ln pᵢ|For a discrete normalized probability distribution over microstates.|Identical gases do not gain a physical entropy of mixing solely from arbitrary labels.|kinetic|mixing||mit|Gibbs entropy mixing paradox
`);
  concept('kinetic-theory','thermo','Kinetic Theory of Gases','Derive macroscopic temperature and pressure from microscopic motion.', 'ideal gas|pv nrt|boyle charles law|rms speed|equipartition|maxwell boltzmann|van der waals|real gas', `
Ideal Gas Law & Molecular Energy|Ideal gas law|pV = NkᴮT = nRT|Dilute gas in equilibrium; N counts particles and n measures the amount in moles.|Use absolute pressure and absolute temperature.|gas|gas|gas|khan|Ideal gas law kinetic theory
Maxwell–Boltzmann Speeds|Speed distribution|vᵣₘₛ = √(3kᴮT/m)|Classical ideal gas in thermal equilibrium. This is the root mean square speed.|Most probable, mean, and RMS speeds have different coefficients.|kinetic|distribution|gas|mit|Maxwell Boltzmann distribution rms speed
Real Gases & van der Waals|Nonideal gas|[p + a(n/V)²](V − nb) = nRT|Phenomenological equation accounting for attractions and excluded volume.|It is not exact near every phase transition. Treat its two-phase region with care.|gas|realgas||mit|Van der Waals equation real gases
`);
  concept('blackbody','thermo','Blackbody Radiation','Read a thermal spectrum and distinguish spectral shape from total power.', 'black body|planck law|ultraviolet catastrophe|wien displacement|stefan boltzmann|thermal spectrum|emissivity', `
Planck Spectrum & Ultraviolet Catastrophe|Planck spectrum|Bν = (2hν³/c²)/(exp(hν/kᴮT) − 1)|Equilibrium blackbody radiance per unit frequency.|Per-frequency and per-wavelength densities require a Jacobian to convert.|planck|planck|spectrum|mit|Planck blackbody radiation ultraviolet catastrophe
Wien’s Displacement Law|Peak wavelength|λₘₐₓT ≈ 2.898 × 10⁻³ m·K|Peak of the wavelength-density spectrum Bλ.|The frequency at the peak of Bν is not c divided by the wavelength at the peak of Bλ.|planck|wien|spectrum|khan|Wien displacement law
Stefan–Boltzmann Law|Total radiant flux|M = εσT⁴|For a gray surface, integrate radiation over the outward hemisphere and all wavelengths.|For gray exchange with a large black surrounding, use T⁴ − Tₛᵤᵣᵣ⁴ for net loss.|planck|stefan|spectrum|org|Stefan Boltzmann law emissivity
`);
  concept('heat-transfer','thermo','Heat Transfer','Distinguish diffusion through matter, flow at a surface, and radiation.', 'conduction convection radiation|thermal conductivity|fourier heat law|newton cooling|heat flux|thermal resistance', `
Conduction & Thermal Resistance|Thermal conduction|Q̇ = kA(Tₕ − T꜀)/L|Steady one-dimensional conduction through a slab with constant k.|Conductivity k is a material property. Conductance kA/L depends on geometry.|heat|conduction|heat|khan|Heat transfer conduction thermal conductivity
Convection & Newton Cooling|Convective cooling|Q̇ = hA(Tₛ − T∞)|Use a representative constant film coefficient h for the specified flow and geometry.|h is not a universal constant of the fluid.|heat|convection||org|Newton law of cooling convection
Thermal Radiation Between Surfaces|Radiative exchange|Q̇ = εσA(Tₛ⁴ − Tᵣ⁴)|For a small gray object wholly enclosed by large isothermal black surroundings.|Use kelvin and fourth powers before taking the difference.|heat|radiation|spectrum|khan|Heat transfer radiation Stefan Boltzmann
`);

  const fourierVideo = catalog.find(topic => topic.id === 'uncertainty').cases[1].resources[0];
  Object.assign(fourierVideo, {
    title:'But what is the Fourier Transform? A visual introduction.',
    description:'The winding animation makes the position–wavenumber Fourier relationship easier to visualize.',
    year:2018, url:'https://www.youtube.com/watch?v=spUNpyF58BY', search:false,
    citation:'3Blue1Brown. (2018). But what is the Fourier Transform? A visual introduction. [Video]. YouTube.'
  });

  return {catalog, domains, levels};
})();
