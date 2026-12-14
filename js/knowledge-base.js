'use strict';

// Each case specifies the regime, equation, common error, and source IDs.
// Video searches include the exact subtopic and the concept and recommended educator.
window.PhysicsCatalog = (() => {
  const domains = {
    all: 'All',
    em: 'Electromagnetism',
    waves: 'Optics & Waves',
    quantum: 'Quantum Mechanics',
    mechanics: 'Classical Mechanics',
    thermo: 'Thermodynamics & Stat Mech',
    solid: 'Solid State Physics',
    math: 'Mathematical Methods',
    geo: 'Geophysics & Earth Waves',
    comp: 'Computational & Nonlinear',
    fluids: 'Fluid Dynamics',
    astro: 'Astrophysics & Nuclear'
  };
  const summaries = {
    em: 'Learn how charges and currents create electric and magnetic fields. Trace how those fields drive circuits and carry light.',
    waves: 'Explore how light and sound travel and interact. See how waves combine to create patterns, colors and resonance.',
    quantum: 'Discover how matter behaves at atomic scales. Use wave functions to predict energy levels, tunneling and measurement outcomes.',
    mechanics: 'Connect forces to the motion of objects. Use energy and momentum to explain collisions, rotation and orbits.',
    thermo: 'See how the motion of particles gives rise to heat and pressure. Learn why entropy limits the efficiency of engines.',
    solid: 'Explore how atoms arrange themselves in crystals. See why some materials conduct electricity while others insulate.',
    math: 'Build the mathematical tools behind physical laws. Use vectors, transforms and differential equations to model fields and waves.',
    geo: 'Learn how seismic waves reveal the structure of Earth. Trace the flow of heat and water through rock.',
    comp: 'Turn physical equations into numerical experiments. Explore how small changes can lead to chaos.',
    fluids: 'Explore how pressure supports floating objects and drives flow through pipes. Predict when viscosity, turbulence and thin boundary layers shape the motion.',
    astro: 'Trace the physics of stars back to their particles. Learn how nuclear reactions power stars and how light reveals cosmic expansion.'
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
    hydrogen: openstax(3,'8-1','the-hydrogen-atom','The Hydrogen Atom'),
    tunnel: openstax(3,'7-6','the-quantum-tunneling-of-particles-through-potential-barriers','The Quantum Tunneling of Particles through Potential Barriers'),
    schrodinger: openstax(3,'7-3','the-schrodinger-equation','The Schrödinger Equation'),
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
  // Some applets model a related, simpler system. Identify the analogy explicitly.
  const guides = {
    'far-field-apertures':'Narrow a single slit while keeping the wavelength fixed. Watch the central bright band widen as cancellation moves to larger angles.',
    'gratings-spectra':'Use two slits as a simple grating and change the light wavelength. Longer waves put the same bright order farther from the center.',
    'fresnel-near-field':'Place a barrier across part of a wavefront and look just behind its edge. Ripples spread into the geometric shadow and overlap with the direct wave.',
    'double-slit':'Increase the separation between the two openings. Watch bright fringes move closer together as the path difference grows faster with angle.',
    'linear-polarizers':'Rotate the analyzer relative to the first polarizer. The transmitted field shrinks to zero when their axes cross at 90°.',
    'brewster-angle':'Adjust the incidence angle until the reflected and transmitted rays form a right angle. This identifies Brewster geometry even if the ray model does not separate polarizations.',
    'jones-vectors':'Compare two equal perpendicular components in phase and a quarter cycle apart. Track the field tip as its path changes from a line to a circle.',
    reflection:'Rotate the incident laser while watching the reflected beam. Check that the two angles measured from the normal stay equal.',
    refraction:'Increase the refractive index of the second medium at fixed incidence. The transmitted ray bends toward the normal as its speed drops.',
    'critical-angle':'Send light from glass into air and slowly increase the incident angle. At the critical angle the transmitted ray grazes the interface before disappearing.',
    'mechanical-resonance':'Increase the hanging mass and time several free oscillations. The lower natural frequency tells you where a weak drive would produce resonance.',
    'electrical-resonance':'Compare the current in a series RLC circuit at different AC frequencies. Look for a peak as inductive and capacitive reactances cancel.',
    'string-modes':'Use a fixed end, low damping and a periodic driver. Sweep the frequency until reflected waves create stationary nodes.',
    'drum-modes':'Switch between circular membrane modes. Watch how nodal circles and diameters divide the surface into oppositely moving regions.',
    'mach-cone':'Track the fronts of a moving source as its speed exceeds the ripple speed. Faster motion produces a narrower envelope behind the source.',
    'time-dilation':'Increase the relative speed and follow two ticks on the same moving clock. Their separation along the lab time axis grows.',
    'length-and-simultaneity':'Change the relative velocity and compare lines of equal time in each frame. The tilted lines select different endpoint events when measuring a moving rod.',
    'bohr-energy-levels':'Choose the Bohr model and vary the incoming wavelength. Only photons that match an allowed energy difference excite the atom.',
    'spectral-series':'Use white light and collect emission lines in the spectrometer. Look for clusters of lines that converge as the upper levels get closer together.',
    'atomic-transitions':'Excite the atom and track its return to lower levels. A cascade splits the lost energy among several photons.',
    'barrier-transmission':'Send a packet toward a barrier and increase the barrier width. Watch the transmitted probability shrink even when the incident energy stays fixed.',
    'time-evolution':'Combine two energy eigenstates and let time run. Their relative phase changes the probability density while a single eigenstate stays stationary.',
    'infinite-square-well':'Select successive energy levels in a square well. Count one more interior node each time the level increases.',
    'oscillator-eigenstates':'Choose a harmonic potential and compare several energy eigenstates. Look for evenly spaced energy levels and tails beyond the classical turning points.',
    'position-momentum':'Compare a narrow initial packet with a broad one in free space. The narrower packet spreads faster because it contains a wider range of momenta.',
    'fourier-bandwidth':'Add more neighboring frequencies to a packet. A wider frequency band produces a narrower central pulse.',
    'changing-magnetic-flux':'Push the magnet through the coil slowly, then repeat faster. Watch the voltage grow with speed and reverse when the flux change reverses.',
    'motional-emf':'Move the magnet toward and away from the coil to model relative motion. The voltage changes sign, just as reversing a sliding conductor reverses its motional emf.',
    'transformer-ratio':'Vary the AC source amplitude and compare peak and instantaneous voltages. For an ideal transformer the secondary waveform would scale by the turns ratio.',
    'divergence-laws':'Arrange positive and negative charges and trace the field directions. Notice where electric field lines begin and end, unlike closed magnetic field lines.',
    'displacement-current':'Follow the electric and magnetic fields as an electromagnetic wave passes. Compare the changing electric field with the surrounding magnetic circulation.',
    'electromagnetic-waves':'Rotate the view of a plane wave. Check that both fields are perpendicular to each other and to propagation.',
    'point-charge-fields':'Move a field sensor twice as far from a single charge. The field magnitude drops to one quarter while the direction stays radial.',
    'gaussian-surfaces':'Sample the field at several points equally far from a point charge. Its constant radial magnitude is what makes a spherical Gaussian surface useful.',
    'dipole-fields':'Place equal and opposite charges close together. Follow the field along the perpendicular bisector and watch the distant contributions nearly cancel.',
    'node-currents':'Build two parallel branches and change one resistance. Measure how the two branch currents still add up to the supply current.',
    'loop-voltages':'Add a second resistor in series and compare the two voltage drops. Their sum matches the battery voltage around the loop.',
    'rc-transients':'Change the series resistance in a DC loop and measure its current. This models the initial current of an uncharged RC circuit before capacitor voltage builds.',
    'parallel-plates':'Increase the overlap area while holding plate spacing fixed. More charge fits at the same voltage as capacitance rises.',
    'capacitor-networks':'Compare series and parallel resistor circuits to see which elements share a voltage. Apply that constraint to capacitors, remembering that their parallel capacitances add.',
    'capacitor-energy':'Double the battery voltage with plate geometry fixed. Watch stored energy rise by a factor of four.',
    'force-balance':'Apply two equal forces in opposite directions and then increase one. Acceleration begins as soon as there is a net force.',
    'friction-and-inclines':'Raise the horizontal push slowly until the object starts sliding. Compare the peak static friction with the smaller sliding force.',
    'work-energy-theorem':'Release the skater from different heights with friction off. A larger vertical drop gives gravity more work to do and increases the final kinetic energy.',
    'potential-energy':'Change the release height while watching the energy display. At the bottom, the lost gravitational potential energy has become kinetic energy.',
    'energy-bookkeeping':'Turn up friction and follow the energy bars. Mechanical energy falls as thermal energy rises, leaving the total unchanged.',
    impulse:'Vary one cart’s initial velocity and compare its momentum before and after impact. That change measures the impulse exchanged with the other cart.',
    'collision-types':'Lower the elasticity and repeat the same collision. Total momentum stays fixed while more kinetic energy is lost.',
    'gravitational-field':'Move a planet farther from its star with force arrows visible. Notice how the attraction weakens while still pointing toward the star.',
    'kepler-s-third-law':'Compare periods for orbits with different semimajor axes around the same star. Check that the squared period follows the cube of the semimajor axis.',
    'escape-speed':'Increase the launch speed at fixed distance from the central body. Look for the transition from a returning orbit to an unbound path.',
    'energy-conservation':'Add heat at fixed volume and then allow expansion. Compare how energy goes into molecular motion and work on the moving wall.',
    'expansion-paths':'Expand the container with temperature held constant, then repeat without heating. Watch how cooling changes the pressure reached at the same volume.',
    'microstate-counting':'Let a gas spread into a larger volume. Notice how many different particle arrangements give the same even density.',
    'ideal-gas-law':'Double the number of particles at fixed volume and temperature. Average pressure rises as more particles strike the walls.',
    'speed-distribution':'Heat the gas and watch the distribution of speeds. The peak shifts upward in speed and the range of speeds broadens.',
    'planck-spectrum':'Raise the temperature and inspect both ends of the spectrum. The peak grows and moves to shorter wavelengths while the short-wave tail still falls away.',
    'peak-wavelength':'Double the temperature and compare peak wavelengths. The new peak lies at half the original wavelength.',
    'total-radiant-flux':'Raise the temperature and compare the whole area under the emission curve. Doubling absolute temperature multiplies the total emitted flux by sixteen.',
    'thermal-conduction':'Put hot and cold objects in contact. Follow energy moving from hot to cold and slowing as their temperatures converge.',
    'radiative-exchange':'Compare blackbody spectra at two temperatures. The difference in integrated emission gives the net flux between facing ideal black surfaces.',
    'divergence-theorem':'Move a point charge through an imaginary closed surface. The net outward flux changes when the charge crosses the boundary.',
    'fourier-coefficients':'Build a waveform by adjusting one harmonic amplitude at a time. Higher harmonics add finer detail to the sum.',
    'fourier-integral':'Reduce the spacing between component frequencies in a packet. Repeated pulses separate as the spectrum approaches a continuum.',
    'parseval-identity':'Change a single harmonic amplitude and compare the mean squared height of the sum over a period. Orthogonality makes the individual mean squares add.',
    'poisson-green-s-function':'Measure the potential of one charge and then add another. The two point-source responses add to give the new potential.',
    'bessel-equation':'Select a radially symmetric drum mode. Trace its profile from the center to the fixed rim to see the shape of a Bessel function.',
    'bessel-zeros':'Increase the radial mode number with angular order fixed. Each additional stationary circle marks a zero of the radial function.',
    'weighted-inner-product':'Compare individual harmonics and their sum over a whole period. The cross terms average to zero in this unit-weight example.',
    'bloch-form':'Compare wave patterns across successive wells of a periodic potential. Look for repeated cell structure beneath the large-scale envelope of a finite lattice.',
    'shockley-current':'Vary the voltage across a resistor to establish a linear baseline. Compare that straight current response with the exponential rise predicted for a forward-biased diode.',
    'acoustic-dispersion':'Change the driver frequency on a taut string. The nearly constant wave speed illustrates the long-wavelength limit of an acoustic branch.',
    's-wave-speed':'Raise string tension and track a transverse pulse. Stronger restoring forces speed the pulse just as greater shear stiffness speeds seismic S waves.',
    'conductive-heat-flux':'Place blocks at different temperatures in contact. Watch transfer slow as their temperature difference shrinks.',
    'thermal-penetration-length':'Heat a block briefly, then heat it for longer. Compare the slower bulk response with the rapid change at the heat source.',
    'discrete-fourier-transform':'Adjust a single discrete harmonic in the sum. Track which repeating feature of the waveform changes with that frequency bin.',
    'nyquist-condition':'Choose a high harmonic and imagine sampling at the same phase each cycle. The samples appear constant even though the wave oscillates.',
    'bin-spacing':'Change the spacing between frequencies in a wave packet. Closer frequencies lengthen the time between repeated pulses.',
    'verlet-recurrence':'Trace three successive positions along an orbit at equal time intervals. Notice how the bend toward the star reflects the acceleration in a Verlet step.',
    'redshifted-blackbody':'Reduce the temperature to mimic cosmological redshift. The same spectral shape shifts toward longer wavelengths.'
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
  // Keys are stable case IDs. MIT IDs come from the listed courses' published
  // video_metadata.youtube_id fields at github.com/mitocwcontent.
  const lessons = {
    // MIT 8.03SC (Fall 2016)
    'far-field-apertures':['FY6iXM9X5Fo','Diffraction and Resolution'],
    'thin-films':['VkbtIDSHfSc','Interference and Soap Bubbles'],
    'linear-polarizers':['TjxR7lAwWhI','Polarization and Polarizers'],
    'jones-vectors':['Dlhma3z57SA','Wave Plates and Radiation'],
    'brewster-angle':['sBKHUPDUI1o','Waves in a Medium and Brewster’s Angle'],
    'reflection':['_kKIQ1h9UuA','2D and 3D Waves, Reflection and Snell’s Law'],
    'refraction':['_kKIQ1h9UuA','2D and 3D Waves, Reflection and Snell’s Law'],
    'critical-angle':['TjxR7lAwWhI','Polarization and Polarizers · Total Internal Reflection Demo'],
    'mechanical-resonance':['FCFpaKcpuXQ','Driven Oscillators, Transient Phenomena and Resonance'],
    'damped-response':['T2n6fVybLcU','Damped Free Oscillators'],
    'string-modes':['1JeBWHzrRD4','Wave Equation, Standing Waves and Fourier Series'],
    'air-columns':['RhIh1zw0-BM','Sound Waves · Standing Waves in a Tube'],
    'electromagnetic-waves':['8kcvyoHsXrw','Maxwell’s Equations and Electromagnetic Waves'],

    // MIT 8.01SC (Fall 2016)
    'force-balance':['89SjJv30kGU','Newton’s First and Second Laws'],
    'friction-and-inclines':['mLLUgcvQLgY','Static Friction'],
    'centripetal-acceleration':['_0PrwAbgoMA','Circular Motion and Acceleration'],
    'work-energy-theorem':['i2_731Gi9bg','Work–Kinetic Energy Theorem in 2D and 3D'],
    'potential-energy':['cwO5KdgBQh0','Reading Potential Energy Diagrams'],
    'energy-bookkeeping':['z5JfWSocZUQ','Mechanical Energy and Energy Conservation'],
    'impulse':['1GvCIlHihEA','Momentum and Impulse'],
    'collision-types':['4ZnijNan49U','Kinetic Energy in Collisions'],
    'rocket-equation':['UPnqIKBAMaQ','Rocket Problem · Solution for No External Forces'],
    'fixed-axis-rotation':['O_M8asN10oQ','Relationship Between Torque and Angular Acceleration'],
    'rolling-constraint':['1UD560RQ684','Rolling Without Slipping, Slipping and Skidding'],
    'angular-momentum-balance':['x5WavAj2M8A','How Torque Changes Angular Momentum in a System of Particles'],
    'gravitational-field':['NiCMMn12CIs','Universal Law of Gravitation'],

    // MIT 8.04 (Spring 2016 and Spring 2013), 8.05 (Fall 2013), 8.06 (Spring 2018)
    'threshold-frequency':['byEaU9ILHmw','The Photoelectric Effect'],
    'stopping-potential':['byEaU9ILHmw','The Photoelectric Effect'],
    'compton-scattering':['WR88_Vzfcx4','Compton Scattering'],
    'spectral-series':['8cRnBhBaSOo','Energy Levels and Diagram for Hydrogen'],
    'atomic-transitions':['fFSii5VxO4I','Einstein Coefficients, Lifetimes and Selection Rules'],
    'barrier-transmission':['yqrMAZkQOwI','Wavepackets with Energy Below the Barrier'],
    'time-evolution':['TWpyhsPAK14','Time Evolution and the Schrödinger Equation'],
    'infinite-square-well':['gMHkf-107Sw','Infinite Square Well Energy Eigenstates'],
    'oscillator-eigenstates':['xmjvqbYvY9o','Excited States of the Harmonic Oscillator'],
    'position-momentum':['NN2txluv1PY','Expectations, Momentum and Uncertainty'],
    'spin-measurements':['8rAQBnhbjms','Uncertainty Principle and Compatible Observables'],
    'spin-observable':['BWM0RXg-uvI','Spin One-Half, Bras, Kets and Operators'],

    // MIT 3.091SC (Fall 2010), 5.60 (Spring 2008), 6.002 (Spring 2007), 6.003 (Fall 2011)
    'bragg-x-ray-diffraction':['fFg4uXMpnV0','X-Ray Diffraction Techniques'],
    'bohr-energy-levels':['Io_4ZckeQ1k','Atomic Models · Rutherford and Bohr'],
    'cubic-plane-spacing':['FVzaznYPCes','Crystallographic Notation and X-Rays'],
    'energy-conservation':['TDqx8Zv1rRo','Work, Heat and the First Law'],
    'expansion-paths':['rWLeg-W4EF0','Adiabatic Changes'],
    'thermodynamic-entropy':['DqEmrt_xQTg','Entropy and the Clausius Inequality'],
    'node-currents':['2vHGYdepKLw','Basic Circuit Analysis · Kirchhoff’s Laws'],
    'loop-voltages':['2vHGYdepKLw','Basic Circuit Analysis · Kirchhoff’s Laws'],
    'rc-transients':['COdQmA9g9S8','Capacitors and First-Order Systems'],
    'nyquist-condition':['1El4znkRH0g','Sampling'],

    // MIT 18.02SC (Fall 2010), 18.03SC (Fall 2011)
    'gradient':['XZ1QwS1IKgw','Gradient and Directional Derivative'],
    'divergence-theorem':['CCoTAyZ14XM','Flux and the Divergence Theorem'],
    'stokes-theorem':['2ieG1ka5pBw','Stokes’ Theorem'],
    'causal-convolution':['IGk-7EKR35A','Convolution and Green’s Formula'],
    'euler-step':['X5-ucBtneVM','Euler’s Method'],

    // MIT 8.286 (Fall 2013), 8.701 (Fall 2020), 22.01 (Fall 2016)
    'light-doppler-shift':['tJ2AJJMcQXs','The Doppler Effect and Special Relativity'],
    'cosmological-redshift':['45RQrWHzovU','Cosmological Redshift and the Dynamics of Homogeneous Expansion'],
    'energy-and-momentum':['vrLClnmpaeA','Relativistic Kinematics'],
    'microscopic-cross-section':['JSlXpd9zm6Q','Cross Sections'],
    'vacuum-oscillation-probability':['nXzur-2hbkI','Neutrino Mixing'],
    'radioactive-half-life':['jJSwWRaU9rA','Numerical Examples of Activity, Half-Life and Series Decay'],
    'mass-defect':['SgM2wxELF4U','Binding Energy and the Nuclear Liquid Drop Model'],
    'fission-q-value':['kZAFntUFx8I','The Q-Equation for Nuclear Reactions'],

    // 3Blue1Brown lesson front matter (github.com/3b1b/3Blue1Brown.com)
    'fourier-bandwidth':['MBnnXbOM5S4','The More General Uncertainty Principle, Regarding Fourier Transforms','three',2018],
    'fourier-integral':['spUNpyF58BY','But what is the Fourier Transform? A visual introduction.','three',2018],
    'fourier-coefficients':['r6sGWTCMz2k','But what is a Fourier series? From heat flow to drawing with circles','three',2019],
    'discrete-fourier-transform':['g8RkArhtCc4','What is a Discrete Fourier Transform?','three',2020],
    'local-continuity':['rB83DpBJQsE','Divergence and Curl · Maxwell’s Equations and Fluid Flow','three',2018]
  };

  const educators = {
    mit:['MIT OpenCourseWare','Full University Lecture'],
    khan:['Khan Academy','Exam Problem Walkthrough'],
    visual:['Eugene Khutoryansky','Intuitive Visual'],
    three:['3Blue1Brown','Intuitive Visual'],
    veritasium:['Veritasium','Intuitive Visual'],
    org:['The Organic Chemistry Tutor','Exam Problem Walkthrough'],
    space:['PBS Space Time','Intuitive Visual']
  };
  const handles = {mitocw:'mit',khanacademy:'khan',eugenekhutoryansky:'visual','3blue1brown':'three',
    veritasium:'veritasium',theorganicchemistrytutor:'org',pbsspacetime:'space'};
  function youtubeUrl(value) {
    if (!value) return null;
    try {
      const url = new URL(value);
      return /^https?:$/.test(url.protocol) && !url.username && !url.password &&
        /(^|\.)(youtube\.com|youtube-nocookie\.com|youtu\.be)\.?$/i.test(url.hostname) ? url : null;
    } catch { return null; }
  }
  function lessonSearch(terms) {
    return 'https://www.youtube.com/results?' + new URLSearchParams({search_query:terms});
  }
  function animationUrl(title) {
    return lessonSearch(title+' physics animation visualization');
  }
  function lessonEducator(resource,url=youtubeUrl(resource.url)) {
    const handle = url?.pathname.match(/^\/(?:@|c\/|user\/)([\w.-]+)/i)?.[1];
    if (handle) return educators[handles[handle.toLowerCase()]]?.[0] || handle;
    return resource.author || (!resource.custom && resource.source) || educators.mit[0];
  }
  // Only emit a canonical watch link or a search scoped to this exact case.
  // YouTube channel searches can silently lose their query in the mobile app.
  function resolveVideoLessonUrl(resource,subCase,concept) {
    const url = youtubeUrl(resource.url);
    if (url) {
      const path = url.pathname;
      const id = path==='/watch' ? url.searchParams.get('v') :
        /(^|\.)youtu\.be\.?$/.test(url.hostname) ? path.slice(1) :
        path.match(/^\/(?:embed|shorts|live|v)\/([^/]+)\/?$/)?.[1];
      if (/^[a-zA-Z0-9_-]{11}$/.test(id)) return 'https://www.youtube.com/watch?v='+id;
    }
    const terms = [subCase.title,concept?.name,lessonEducator(resource,url),'physics lecture'];
    return lessonSearch(terms.filter(Boolean).join(' '));
  }

  function videoResource(title,short,condition,conceptName,channel,query) {
    const [videoId,label,instructor='mit',year] = lessons[slug(short)] || [];
    const key = videoId ? instructor : channel;
    const [creator,tag] = educators[key];
    const resource = {
      kind:'video',title:label || query,author:creator,source:creator,
      tag:videoId && key==='mit' ? 'University Lesson' : tag,
      level:['khan','org'].includes(key) ? 'foundation' : 'undergraduate',
      description:condition,search:!videoId
    };
    if (year) resource.year = year;
    if (videoId) resource.url = 'https://www.youtube.com/watch?v='+videoId;
    resource.url = resolveVideoLessonUrl(resource,{title},{name:conceptName});
    resource.citation = creator+'. '+(year?'('+year+'). ':'')+resource.title+
      (videoId?' [Video]. YouTube.':' [YouTube lesson search].');
    return resource;
  }
  const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  function concept(id, domain, name, description, aliases, rows) {
    const cases = rows.trim().split('\n').map(line => {
      const [title, short, equation, condition, trap, book, reference, simulation, channel = 'mit', query = short] = line.trim().split('|');
      const [bookSource, bookTitle, bookUrl, bookAuthor] = books[book];
      const [refTitle, refAuthor, year, refUrl, refTag] = references[reference];
      const resources = [
        videoResource(title,short,condition,name,channel,query),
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

  const regimeNames = {classical:'Classical', relativistic:'Relativistic', quantum:'Quantum', continuum:'Statistical/Continuum'};
  const classic = (author, book, chapter, url) => [book + ', ' + chapter, chapter, url, author];
  const arfken = (chapter,url) => classic('Arfken, Weber & Harris','Mathematical Methods for Physicists, 7th ed.',chapter,url);
  const kittel = (chapter,url) => classic('Kittel, C.','Introduction to Solid State Physics, 8th ed.',chapter,url);
  const telford = (chapter,url) => classic('Telford, Geldart & Sheriff','Applied Geophysics, 2nd ed.',chapter,url);
  const openReference = (title,url) => ({title,url, tag:'Open Reference'});
  const arxiv = (title,id,author,year) => ({title,url:'https://arxiv.org/abs/' + id,author,year,tag:'Open-Access Paper'});
  const referencesExtra = {
    legendre: openReference('NIST DLMF, Ch. 14: Legendre and Related Functions','https://dlmf.nist.gov/14'),
    bessel: openReference('NIST DLMF, Ch. 10: Bessel Functions','https://dlmf.nist.gov/10'),
    fft: openReference('An Algorithm for the Machine Calculation of Complex Fourier Series','https://www.ams.org/mcom/1965-19-090/S0025-5718-1965-0178586-1/'),
    usgs: openReference('USGS Open-File Report 2005–1343: Electrical Methods','https://pubs.usgs.gov/of/2005/1343/'),
    seismic: openReference('USGS: Earthquake Hazards Program','https://www.usgs.gov/programs/earthquake-hazards'),
    darcy: openReference('The Groundwater Project: Darcy’s Law','https://books.gw-project.org/hydrogeologic-properties-of-earth-materials-and-principles-of-groundwater-flow/chapter/darcys-law/'),
    hmc: arxiv('MCMC using Hamiltonian dynamics','1206.1901','Neal, R.',2012),
    chaos: openReference('Deterministic Nonperiodic Flow','https://journals.ametsoc.org/view/journals/atsc/20/2/1520-0469_1963_020_0130_dnf_2_0_co_2.xml'),
    hall: arxiv('Lectures on the Quantum Hall Effect','1606.06687','Tong, D.',2016),
    bcs: openReference('The Nobel Prize in Physics 1972: BCS theory','https://www.nobelprize.org/prizes/physics/1972/summary/'),
    cmb: arxiv('Planck 2018 results. VI. Cosmological parameters','1807.06209','Planck Collaboration',2020),
    distance: arxiv('Distance measures in cosmology','astro-ph/9905116','Hogg, D. W.',1999),
    nucleardata: openReference('IAEA Live Chart of Nuclides','https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html'),
    fission: openReference('Nuclear Fission: The Nobel Prize in Chemistry 1944','https://www.nobelprize.org/prizes/chemistry/1944/summary/'),
    fusion: openReference('IAEA: What Is Nuclear Fusion?','https://www.iaea.org/newscenter/news/what-is-nuclear-fusion'),
    pdg: openReference('Particle Data Group: Review of Particle Physics','https://pdg.lbl.gov/'),
    neutrino: arxiv('Evidence for oscillation of atmospheric neutrinos','hep-ex/9807003','Super-Kamiokande Collaboration',1998),
    graphene: arxiv('The electronic properties of graphene','0709.1163','Castro Neto et al.',2009),
    symplectic: openReference('Geometric Numerical Integration','https://www.unige.ch/~hairer/preprints.html')
  };
  const readOpen = (title,slug) => ({title:title.replaceAll('_',' ').replaceAll('%27', '’'),url:'https://en.wikipedia.org/wiki/' + (slug || title.replaceAll(' ','_')),tag:'Open Reference'});
  function expanded(id, domain, name, description, aliases, prerequisites, book, rows) {
    const [bookSource, bookTitle, bookUrl, bookAuthor] = book;
    const cases = rows.trim().split('\n').map(line => {
      const [title, short, equation, latex, regime, condition, trap, reference, simulation, channel = 'mit', query = short] = line.trim().split('|');
      const source = referencesExtra[reference] || readOpen(reference);
      const resources = [
        videoResource(title,short,condition,name,channel,query),
        {kind:'book',title:bookTitle,source:bookSource,author:bookAuthor,tag:'Textbook Reference',level:'undergraduate',
          url:bookUrl,description:'Chapter citation and online reading.',citation:bookAuthor.replace(/\.$/,'') + '. ' + bookSource + '.'},
        {kind:'paper',...source,source:source.author || 'Open reference',author:source.author || source.title,
          level:['undergraduate','research'],citation:(source.author ? source.author + (source.year ? ' (' + source.year + '). ' : '. ') : '') + source.title + '.'}
      ];
      if (source.tag !== 'Open-Access Paper') {
        resources.push({kind:'paper',title:'Preprints on ' + short,source:'arXiv',author:'arXiv',tag:'Open Preprint Search',
          level:'research',search:true,url:'https://arxiv.org/search/?searchtype=all&query=' + encodeURIComponent(query),
          citation:'arXiv. ' + query + ' [Preprint search].'});
      }
      if (simulation) {
        const [simTitle,url,author] = sims[simulation];
        resources.push({kind:'sim',title:simTitle,source:author,author,tag:'Interactive Simulation',
          level:['foundation','undergraduate'],url,citation:author + '. ' + simTitle + ' [Simulation].'});
      }
      return {id:slug(short),title,short,equation,latex,regime,condition,trap,resources};
    });
    catalog.push({id,domain,name,description,aliases:aliases.split('|'),prerequisites,cases});
  }

  expanded('vector-calculus','math','Vector Calculus & Integral Theorems',
    'Relate local changes in a field to flux through a surface and circulation along its edge.',
    'gradient divergence curl|stokes theorem|divergence theorem|helmholtz decomposition',[],
    arfken('Ch. 3, Vector Analysis','https://www.feynmanlectures.caltech.edu/II_02.html'),String.raw`
Gradient & Directional Derivative|Gradient|Dᵤf = ∇f · û|D_{\hat u} f=\nabla f\cdot\hat u|classical|A differentiable scalar field changes most rapidly along the direction normal to a level surface.|Normalize the direction vector before calculating a directional derivative.|Directional derivative||three|Gradient directional derivative
Divergence & Closed-Surface Flux|Divergence theorem|∮ F·n̂ dS = ∫ ∇·F dV|\oint_{\partial V}\mathbf F\cdot\hat n\,dS=\int_V\nabla\cdot\mathbf F\,dV|continuum|A smooth vector field crosses the boundary of a volume with outward orientation.|A singularity inside the volume requires separate treatment.|Divergence theorem|field|mit|Divergence theorem vector calculus
Curl & Circulation|Stokes theorem|∮ F·dℓ = ∫ (∇×F)·n̂ dS|\oint_{\partial S}\mathbf F\cdot d\boldsymbol\ell=\int_S(\nabla\times\mathbf F)\cdot\hat n\,dS|classical|Circulation around a loop is related to a surface integral oriented by the right-hand rule.|The positive boundary direction depends on the chosen surface normal.|Stokes%27_theorem||three|Stokes theorem curl circulation
`);
  expanded('fourier','math','Fourier Series & Transforms',
    'Decompose a signal into frequencies and check how its energy is shared between them.',
    'harmonic analysis|fourier transform|parseval|frequency decomposition|fourier series',[],
    arfken('Fourier Series and Integral Transforms','https://ocw.mit.edu/courses/res-18-007-fourier-analysis-spring-2020/'),String.raw`
Periodic Fourier Series|Fourier coefficients|cₙ = (1/T) ∫₀ᵀ f(t)e⁻ⁱⁿω₀ᵗ dt|c_n=\frac1T\int_0^T f(t)e^{-in\omega_0t}\,dt|classical|A repeating waveform is decomposed into a discrete set of harmonics.|At a jump, a convergent Fourier series approaches the midpoint of the left and right limits.|Fourier series|fourier|mit|Fourier series coefficients
Continuous Fourier Transform|Fourier integral|F(ω) = ∫ f(t)e⁻ⁱωᵗ dt|F(\omega)=\int_{-\infty}^{\infty} f(t)e^{-i\omega t}\,dt|classical|A nonperiodic pulse is described with a continuous angular-frequency spectrum.|A transform convention using frequency in hertz moves the factor of 2π into the exponential.|Fourier transform|fourier|three|Fourier transform visual introduction
Parseval & Spectral Energy|Parseval identity|∫ ∣f(t)∣² dt = (1/2π)∫ ∣F(ω)∣² dω|\int\lvert f(t)\rvert^2\,dt=\frac1{2\pi}\int\lvert F(\omega)\rvert^2\,d\omega|classical|Total signal energy is computed from either the time-domain waveform or its angular-frequency spectrum.|The required prefactor changes with the Fourier transform convention.|Parseval%27s_theorem|fourier|mit|Parseval energy Fourier transform
`);
  expanded('greens-functions','math','Green’s Functions',
    'Build the response to a distributed source from the response to a single impulse.',
    'greens function|impulse response|poisson kernel|retarded greens function|propagator',['fourier','vector-calculus'],
    arfken('Green’s Functions','https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/'),String.raw`
Impulse Response of a Linear Operator|Delta source|LₓG(x,ξ) = δ(x−ξ)|L_xG(x,\xi)=\delta(x-\xi)|classical|A linear boundary-value problem is solved by finding the response to a localized unit source.|Use the homogeneous boundary conditions associated with the desired inverse operator.|Green%27s_function||mit|Green function delta source boundary value
Poisson Equation in Free Space|Poisson Green’s function|∇²[−1/(4πr)] = δ³(r)|\nabla^2\left(-\frac1{4\pi r}\right)=\delta^{(3)}(\mathbf r)|continuum|A three-dimensional source is inverted using a translationally invariant kernel and decay at infinity.|The sign flips if the operator is defined as −∇².|Fundamental solution|field|mit|Poisson equation free space Green function
Retarded Time Response|Causal convolution|u(t) = ∫₋∞ᵗ G(t−s)f(s) ds|u(t)=\int_{-\infty}^{t}G(t-s)f(s)\,ds|classical|For a linear time-invariant system driven from rest, only earlier forcing can contribute.|A frequency-domain inverse needs the pole prescription appropriate to causality.|Impulse response||mit|Retarded Green function causality
`);
  expanded('special-functions','math','Legendre & Bessel Special Functions',
    'Use spherical or cylindrical symmetry and boundary conditions to select allowed wave patterns.',
    'legendre polynomial|bessel function|spherical harmonics|cylindrical coordinate separation',['fourier','sturm-liouville'],
    arfken('Legendre and Bessel Functions','https://dlmf.nist.gov/'),String.raw`
Legendre Polynomials in Spherical Symmetry|Legendre equation|(1−x²)y″ − 2xy′ + ℓ(ℓ+1)y = 0|(1-x^2)y''-2xy'+\ell(\ell+1)y=0|classical|An axisymmetric problem on a sphere reduces to an angular equation with x = cos θ.|Orthogonality in x corresponds to a sin θ weight in θ.|legendre||mit|Legendre polynomials spherical harmonics
Bessel Functions in Cylindrical Geometry|Bessel equation|x²y″ + xy′ + (x²−ν²)y = 0|x^2y''+xy'+(x^2-\nu^2)y=0|classical|The radial dependence of a separated cylindrical Helmholtz equation satisfies this equation.|If the domain includes the axis, the singular branch is usually excluded by regularity.|bessel|modes|mit|Bessel equation cylindrical coordinates
Zeros & Circular Boundary Conditions|Bessel zeros|kₘₙR = jₘₙ|k_{mn}R=j_{mn}|classical|A circular drum with a fixed rim selects radial wavenumbers by zeros at its edge.|A free or derivative boundary generally selects different zeros.|Vibrations of a circular membrane|modes|visual|Circular membrane Bessel vibration
`);
  expanded('sturm-liouville','math','Sturm–Liouville Problems',
    'Find the independent modes of a boundary value problem and use them to reconstruct a solution.',
    'weighted orthogonality|eigenvalue ode|self adjoint boundary conditions|eigenfunction expansion',['fourier'],
    arfken('Sturm–Liouville Theory','https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/'),String.raw`
Self-Adjoint Eigenvalue Form|Weighted eigenproblem|−(py′)′ + qy = λwy|-(py')'+qy=\lambda wy|classical|A second-order ODE on an interval is combined with boundary conditions that eliminate the Green boundary term.|An arbitrary pair of boundary conditions need not make the operator self-adjoint.|Sturm–Liouville theory||mit|Sturm Liouville self adjoint boundary conditions
Weighted Orthogonality|Weighted inner product|∫ₐᵇ wyₘyₙ dx = 0 (m ≠ n)|\int_a^b w y_m y_n\,dx=0\quad(m\ne n)|classical|Distinct eigenvalues of a regular self-adjoint scalar problem separate with respect to a nonuniform weight.|Use the given weight, not an unweighted projection.|Orthogonal functions|fourier|mit|Sturm Liouville weighted orthogonality
Eigenfunction Expansion of a Driven Problem|Spectral inverse|uₙ = fₙ/λₙ|u_n=\frac{f_n}{\lambda_n}|classical|Expand Lu = wf in weighted orthonormal eigenmodes of a regular operator with no zero eigenvalue.|A zero mode requires a compatibility condition and separate treatment.|Eigenfunction expansion||mit|Sturm Liouville eigenfunction expansion
`);
  expanded('tensors','math','Tensor Notation',
    'Follow how components change with the coordinate system and how stress produces a force on a surface.',
    'einstein summation|covariant contravariant|index raising|tensor transformation|stress tensor',['vector-calculus'],
    arfken('Tensors and Differential Forms','https://www.damtp.cam.ac.uk/user/tong/gr.html'),String.raw`
Einstein Summation & Contraction|Index contraction|AᶦBᵢ = Σᵢ AᶦBᵢ|A^iB_i=\sum_i A^iB_i|classical|A repeated upper and lower index is contracted, leaving no free index in this example.|A dummy index cannot appear three times in one term.|Einstein notation||mit|Einstein summation tensor notation
Coordinate Change & the Metric|Metric transformation|g′ᵢⱼ = (∂xᵃ/∂x′ᶦ)(∂xᵇ/∂x′ʲ)gₐᵦ|g'_{ij}=\frac{\partial x^a}{\partial x'^i}\frac{\partial x^b}{\partial x'^j}g_{ab}|relativistic|A metric is expressed in a transformed coordinate chart using the pullback of its components.|The transformed components change while the geometric interval remains invariant.|Metric tensor||space|Metric tensor coordinates
Continuum Stress & Traction|Cauchy stress|tᵢ = σᵢⱼnⱼ|t_i=\sigma_{ij}n_j|continuum|The oriented normal to a cut determines its force per unit area in a classical continuum.|Changing the normal reverses the traction for the same stress field.|Cauchy stress tensor||mit|Cauchy stress traction tensor
`);
  expanded('contour-integration','math','Complex Contour Integration',
    'Evaluate integrals in the complex plane by tracking enclosed poles and the contribution of large arcs.',
    'residue theorem|complex poles|jordan lemma|cauchy integral formula',['fourier'],
    arfken('Complex Variable Theory','https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/'),String.raw`
Cauchy Integral Formula|Analytic contour|f(z₀) = (1/2πi)∮ f(z)/(z−z₀) dz|f(z_0)=\frac1{2\pi i}\oint\frac{f(z)}{z-z_0}\,dz|classical|The evaluation point is inside a positively oriented simple loop and f is analytic on and inside it.|A point outside the loop gives a different result because the integrand has no interior pole.|Cauchy%27s_integral_formula||mit|Cauchy integral formula
Residues at Isolated Poles|Residue theorem|∮ f(z)dz = 2πi Σ Res(f,zₖ)|\oint f(z)\,dz=2\pi i\sum_k\operatorname{Res}(f,z_k)|classical|A counterclockwise loop encloses isolated singularities and passes through none of them.|Only singularities inside the contour contribute, and clockwise orientation reverses the sign.|Residue theorem||mit|Residue theorem evaluating integrals
Closing Fourier Integrals|Jordan semicircle|∣eⁱᵏᶻ∣ = e⁻ᵏ ᴵᵐ ᶻ|\lvert e^{ikz}\rvert=e^{-k\,\operatorname{Im}z}|classical|For k > 0, the exponential decays in the upper half-plane. The remaining factor must allow the arc integral to vanish.|For k < 0 close in the lower half-plane and track its orientation.|Jordan%27s_lemma||mit|Jordan lemma Fourier contour integral
`);
  expanded('crystal-lattices','solid','Crystal Lattices & Reciprocal Space',
    'Connect a crystal’s repeating atomic pattern to the positions and strengths of diffraction peaks.',
    'bravais lattice|miller indices|reciprocal lattice|structure factor',['vector-calculus','diffraction'],
    kittel('Ch. 1–2, Crystal Structure and Reciprocal Lattice','https://ocw.mit.edu/courses/8-511-theory-of-solids-i-fall-2004/'),String.raw`
Direct & Reciprocal Bases|Reciprocal basis|aᵢ·bⱼ = 2πδᵢⱼ|\mathbf a_i\cdot\mathbf b_j=2\pi\delta_{ij}|classical|A periodic lattice is represented by primitive cell vectors and their dual wavevectors.|A conventional cell can be larger than the primitive cell.|Reciprocal lattice||mit|Reciprocal lattice primitive vectors
Miller Planes & Spacings|Cubic plane spacing|dₕₖₗ = a/√(h²+k²+l²)|d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}|classical|An indexed family of planes lies in a cubic lattice with lattice parameter a.|The cubic shortcut does not apply to anisotropic lattice metrics.|Miller index||mit|Miller indices interplanar spacing
Structure Factors & Systematic Absences|Structure factor|F(G) = Σⱼ fⱼeⁱᴳ·ʳʲ|F(\mathbf G)=\sum_j f_j e^{i\mathbf G\cdot\mathbf r_j}|classical|Scattered amplitudes from all atoms in a repeated basis sum coherently.|A reciprocal lattice point can have zero Bragg intensity because the basis cancels.|Structure factor||mit|Crystal structure factor systematic absences
`);
  expanded('band-theory','solid','Bloch’s Theorem & Band Theory',
    'See how a periodic lattice shapes electron waves, opens energy gaps and changes effective mass.',
    'bloch wave|band structure|band gap|effective mass|brillouin zone',['crystal-lattices','schrodinger'],
    kittel('Ch. 7–8, Energy Bands and Semiconductors','https://ocw.mit.edu/courses/8-511-theory-of-solids-i-fall-2004/'),String.raw`
Bloch States & Crystal Momentum|Bloch form|ψₖ(r) = eⁱᵏ·ʳuₖ(r)|\psi_{\mathbf k}(\mathbf r)=e^{i\mathbf k\cdot\mathbf r}u_{\mathbf k}(\mathbf r)|quantum|An electron moves in a periodic potential and u has the period of the lattice.|Crystal momentum is defined modulo a reciprocal lattice vector.|Bloch%27s_theorem|quantum|mit|Bloch theorem periodic potential
Zone Boundary & Gap Formation|Nearly free electron gap|ΔE = 2∣Vᴳ∣|\Delta E=2\lvert V_{\mathbf G}\rvert|quantum|A weak periodic potential couples two degenerate plane waves at a Brillouin-zone boundary.|A symmetry-forbidden coupling need not open a gap at the crossing.|Nearly free electron model||mit|Nearly free electron band gap
Band Curvature & Effective Mass|Effective mass|1/m* = (1/ℏ²)d²E/dk²|\frac1{m^*}=\frac1{\hbar^2}\frac{d^2E}{dk^2}|quantum|A wave packet confined to one approximately parabolic band responds to a weak force.|Band velocity depends on the first derivative of E; effective mass depends on curvature.|graphene||mit|Effective mass semiconductor band curvature
`);
  expanded('pn-junction','solid','Semiconductor p–n Junctions',
    'Trace how the depletion region controls a diode’s voltage, current and capacitance.',
    'pn junction|diode depletion|shockley diode|junction capacitance',['band-theory','electrostatics'],
    kittel('Ch. 8, Semiconductor Crystals','https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/'),String.raw`
Built-In Potential at Equilibrium|Built-in voltage|Vᵦᵢ = (kᴮT/q)ln(NᴬNᴰ/nᵢ²)|V_{bi}=\frac{k_BT}{q}\ln\frac{N_A N_D}{n_i^2}|continuum|An abrupt, nondegenerate homojunction settles to a common Fermi level at thermal equilibrium.|A voltmeter across the external terminals does not read the built-in potential at equilibrium.|p–n junction||mit|PN junction built in potential
Forward Bias & Ideal Diode Current|Shockley current|I = Iₛ[exp(qV/(nkᴮT))−1]|I=I_s\left[e^{\frac{qV}{nk_BT}}-1\right]|continuum|A biased junction is modeled with an ideality factor and without significant series resistance or breakdown.|The thermal voltage and the apparent turn-on voltage are different quantities.|Shockley diode equation|dc|khan|Diode current voltage forward bias
Reverse Bias & Depletion Capacitance|Junction capacitance|Cⱼ ≈ εA/W|C_j\simeq\frac{\varepsilon A}{W}|continuum|In the abrupt depletion approximation, a reverse-biased junction changes its depletion width under small signals.|Forward-biased diffusion capacitance uses a different mechanism.|Depletion region||mit|Depletion capacitance diode reverse bias
`);
  expanded('superconductivity','solid','Superconductivity',
    'Explore how superconductors screen fields, form an energy gap and trap discrete amounts of magnetic flux.',
    'bcs|meissner|cooper pairs|london penetration depth|flux quantization',['band-theory','maxwell'],
    kittel('Ch. 10, Superconductivity','https://ocw.mit.edu/courses/8-512-theory-of-solids-ii-spring-2009/'),String.raw`
Meissner Screening & London Depth|London screening|B(x) = B₀e⁻ˣ⁄λᴸ|B(x)=B_0e^{-\frac{x}{\lambda_L}}|quantum|A weak magnetic field enters a clean semi-infinite superconductor only over a surface length scale.|Perfect dc conductivity alone does not imply expulsion of an initially present field.|Meissner effect||mit|Meissner effect London penetration depth
Weak-Coupling BCS Gap|BCS gap ratio|2Δ(0)/(kᴮT꜀) ≈ 3.53|\frac{2\Delta(0)}{k_BT_c}\simeq3.53|quantum|The gap ratio applies to a weak-coupling conventional s-wave superconductor.|Strong coupling and unconventional gaps can give other ratios.|bcs||mit|BCS theory Cooper pairing gap
Flux Quantization & Vortices|Flux quantum|Φ₀ = h/(2e)|\Phi_0=\frac{h}{2e}|quantum|Single-valued superconducting phase constrains the fluxoid in a loop or around a vortex.|Flux itself is approximately quantized in a thick loop when the current term is negligible.|Flux quantization||mit|Superconducting flux quantization vortices
`);
  expanded('magnetism','solid','Magnetism: Dia-, Para- & Ferromagnetism',
    'Use the sign and temperature dependence of susceptibility to distinguish magnetic responses.',
    'susceptibility|diamagnetic|paramagnetic|ferromagnetic|curie law|hysteresis',['maxwell','entropy'],
    kittel('Ch. 11–12, Diamagnetism, Paramagnetism and Ferromagnetism','https://ocw.mit.edu/courses/8-512-theory-of-solids-ii-spring-2009/'),String.raw`
Induced Diamagnetic Response|Diamagnetic susceptibility|M = χH, χ < 0|\mathbf M=\chi\mathbf H,\quad\chi<0|continuum|In a weak applied field, an isotropic diamagnet develops magnetization opposite the field.|Use H for the defining SI susceptibility relation.|Diamagnetism||visual|Diamagnetism induced magnetic moment
Curie Paramagnetism|Curie susceptibility|χ = C/T|\chi=\frac{C}{T}|continuum|Approximately independent localized moments are thermally disordered under a weak field.|The Curie law need not describe interacting spins or a saturated sample.|Curie%27s_law||mit|Curie law paramagnetism
Ferromagnetic Order & Domains|Curie–Weiss response|χ ≈ C/(T−T꜀)|\chi\simeq\frac{C}{T-T_c}|continuum|Above its ordering temperature, a mean-field ferromagnet shows enhanced susceptibility.|Below the transition, domain motion and hysteresis invalidate a single linear susceptibility.|Curie–Weiss law||mit|Ferromagnetic domains hysteresis Curie Weiss
`);
  expanded('hall-effect','solid','Classical & Quantum Hall Effect',
    'Infer charge carriers from a transverse voltage and examine quantized conductance in two dimensions.',
    'hall voltage|carrier sign|hall coefficient|quantized hall conductance|hall plateaus',['band-theory','maxwell'],
    kittel('Ch. 6, Free Electron Fermi Gas; Hall Effect','https://arxiv.org/abs/1606.06687'),String.raw`
Classical Hall Voltage|Hall coefficient|Rᴴ = Eᵧ/(JₓB𝓏) = 1/(nq)|R_H=\frac{E_y}{J_xB_z}=\frac1{nq}|classical|One dominant carrier type moves through a bar in a transverse magnetic field.|Define current and field polarity first; multiple carrier types can alter the simple sign rule.|Hall effect||mit|Classical Hall effect carrier density
Integer Hall Plateaus|Integer Hall conductance|σₓᵧ = νe²/h|\sigma_{xy}=\nu\frac{e^2}{h}|quantum|A cold two-dimensional electron gas in a strong perpendicular field exhibits integer conductance plateaus, up to a sign convention.|The longitudinal response is separate from the transverse response.|hall||mit|Integer quantum Hall effect plateaus
Fractional Hall States|Fractional filling|ν = n₂ᴰh/(eB)|\nu=\frac{n_{2D}h}{eB}|quantum|Strong interactions can stabilize incompressible states at selected noninteger fillings.|A noninteger filling does not guarantee a fractional plateau.|hall||mit|Fractional quantum Hall effect
`);
  expanded('phonons','solid','Lattice Vibrations & Phonons',
    'Relate collective atomic motion in a lattice to vibration frequencies and low-temperature heat capacity.',
    'phonon|debye model|acoustic optical branch|chain dispersion',['crystal-lattices','standing-waves','entropy'],
    kittel('Ch. 4–5, Phonons and Thermal Properties','https://ocw.mit.edu/courses/8-511-theory-of-solids-i-fall-2004/'),String.raw`
Monatomic Chain Dispersion|Acoustic dispersion|ω = 2√(K/m) ∣sin(ka/2)∣|\omega=2\sqrt{K/m}\lvert\sin(ka/2)\rvert|classical|A one-dimensional harmonic chain couples identical masses through nearest-neighbor springs.|Phase velocity and group velocity outside the long-wavelength limit are different.|Phonon|string|mit|Monatomic chain phonon dispersion
Diatomic Optical Branch|Optical zero-wavevector mode|ω²(0) = 2K(1/m₁+1/m₂)|\omega^2(0)=2K\left(\frac1{m_1}+\frac1{m_2}\right)|classical|Two alternating masses in a nearest-neighbor harmonic chain move out of phase in the long-wavelength optical mode.|At zero wavevector the acoustic branch still has zero frequency.|Phonon||mit|Diatomic lattice acoustic optical phonons
Debye Heat Capacity|Debye low-temperature law|Cᵥ ∝ T³|C_V\propto T^3|continuum|At low temperature, three-dimensional acoustic modes with nearly linear dispersion dominate the lattice heat capacity.|Electronic contributions can dominate at sufficiently low temperature in a metal.|Debye model||mit|Debye model specific heat low temperature
`);
  expanded('resistivity-sounding','geo','Electrical Resistivity Sounding',
    'Infer subsurface resistivity from voltage measurements using different electrode arrangements.',
    'schlumberger|dipole dipole|resistivity survey|ves|apparent resistivity',['electrostatics','kirchhoff'],
    telford('Electrical Methods: Resistivity','https://pubs.usgs.gov/of/2005/1343/'),String.raw`
Uniform Half-Space & Apparent Resistivity|Wenner array|ρₐ = 2πa ΔV/I|\rho_a=2\pi a\frac{\Delta V}{I}|continuum|Four equally spaced collinear surface electrodes interrogate a homogeneous isotropic half-space.|In layered ground, this value is apparent resistivity, not the resistivity at one unique depth.|usgs||mit|Wenner array apparent resistivity
Schlumberger Vertical Electrical Sounding|Schlumberger geometry|K = π[(AB/2)²−(MN/2)²]/MN|K=\pi\frac{(AB/2)^2-(MN/2)^2}{MN}|continuum|The voltage pair MN stays short relative to the outer current pair AB during much of an expanding survey.|AB and MN denote full electrode separations in this expression.|usgs||mit|Schlumberger electrical sounding
Dipole–Dipole Profiling|Dipole geometry|∣K∣ = πa n(n+1)(n+2)|\lvert K\rvert=\pi a n(n+1)(n+2)|continuum|Equal collinear current and voltage dipoles of length a are separated by a gap na.|Large n reduces the voltage signal, so nominal penetration alone does not guarantee resolution.|usgs||mit|Dipole dipole resistivity array
`);
  expanded('seismic-waves','geo','Seismic Wave Propagation',
    'Predict how compression, shear and surface disturbances travel through Earth.',
    'p wave|s wave|rayleigh wave|love wave|seismology',['standing-waves','refraction'],
    telford('Seismic Methods, Seismic Wave Propagation','https://www.usgs.gov/programs/earthquake-hazards'),String.raw`
Compressional P Waves|P-wave speed|vₚ = √[(K+4μ/3)/ρ]|v_p=\sqrt{\frac{K+4\mu/3}{\rho}}|continuum|Longitudinal particle motion propagates through an isotropic elastic medium.|A fluid can transmit compression even when its shear modulus vanishes.|seismic||mit|Seismic P wave compressional speed
Shear S Waves|S-wave speed|vₛ = √(μ/ρ)|v_s=\sqrt{\frac{\mu}{\rho}}|continuum|Transverse body waves propagate in elastic solids with finite shear rigidity.|An ideal fluid cannot carry a propagating bulk shear wave.|seismic|string|mit|Seismic S wave shear speed
Rayleigh & Love Surface Waves|Surface-wave dispersion|vₚₕ(ω) = ω/k(ω)|v_{\mathrm{ph}}(\omega)=\frac{\omega}{k(\omega)}|continuum|Compare elliptical Rayleigh motion with transverse horizontal Love motion in a layered survey.|Group arrival times and phase speeds differ when dispersion is present.|Surface wave||mit|Rayleigh Love surface waves seismic
`);
  expanded('gravity-anomalies','geo','Gravity & Magnetic Anomalies',
    'Estimate how buried density contrasts and magnetic sources affect measurements at the surface.',
    'bouguer anomaly|free air correction|magnetic anomaly|geophysical inversion',['gravitation','magnetism'],
    telford('Gravity Methods and Magnetic Methods','https://pubs.usgs.gov/'),String.raw`
Bouguer Slab Correction|Slab gravity|Δg = 2πGρh|\Delta g=2\pi G\rho h|continuum|Treat the material between the station and reference as a laterally infinite slab of uniform density.|The free-air correction addresses station height by a different mechanism.|Bouguer anomaly||mit|Bouguer slab gravity anomaly
Gravity of a Buried Point Mass|Vertical gravity anomaly|Δg𝓏 = GMz/(x²+z²)³ᐟ²|\Delta g_z=\frac{GMz}{(x^2+z^2)^{3/2}}|continuum|A compact positive density contrast is modeled as a point excess mass at depth z below a flat profile.|Different distributions can produce similar gravity data; inversion is nonunique.|Gravimetry||mit|Gravity anomaly buried sphere
Dipolar Magnetic Anomalies|Dipole far field|B = μ₀[3(m·r̂)r̂ − m]/(4πr³)|\mathbf B=\frac{\mu_0}{4\pi r^3}\left[3(\mathbf m\cdot\hat r)\hat r-\mathbf m\right]|classical|Far from a compact magnetized body, the leading magnetic anomaly often has dipole form.|Remanent magnetization can rotate the anomaly away from the inducing field direction.|Magnetic dipole||visual|Magnetic dipole field
`);
  expanded('darcy','geo','Darcy’s Law & Subsurface Fluid Flow',
    'Follow groundwater through porous rock and predict how changes in hydraulic head spread.',
    'darcy law|hydraulic conductivity|porous media|groundwater flow|confined aquifer',['bernoulli','vector-calculus'],
    classic('Freeze & Cherry','Groundwater','Ch. 2, Physical Properties and Principles','https://www.groundwaterbook.net/'),String.raw`
Hydraulic Gradient & Darcy Flux|Darcy discharge|q = −K∇h|\mathbf q=-K\nabla h|continuum|Slow saturated flow through a homogeneous isotropic porous medium follows decreasing total hydraulic head.|Darcy flux uses the full cross-section; pore velocity divides by effective porosity.|darcy||mit|Darcy law groundwater hydraulic gradient
Pressure Form & Intrinsic Permeability|Intrinsic permeability|K = kρg/μ|K=\frac{k\rho g}{\mu}|continuum|For a saturated single fluid, conductivity combines the medium’s pore geometry with fluid properties.|Permeability k has area units; hydraulic conductivity K has speed units.|darcy||mit|Intrinsic permeability hydraulic conductivity
Transient Confined Aquifer|Groundwater diffusion|S∂h/∂t = T∇²h|S\frac{\partial h}{\partial t}=T\nabla^2h|continuum|A homogeneous confined aquifer of uniform thickness responds to head gradients without local sources in the modeled region.|Transmissivity differs from conductivity by the saturated thickness.|Groundwater flow equation||mit|Confined aquifer groundwater flow equation
`);
  expanded('geothermal','geo','Geothermal Transport & Heat Flow',
    'Distinguish heat carried by conduction, diffusion and moving fluids underground.',
    'geothermal gradient|geotherm|thermal diffusivity|geothermal heat flux',['heat-transfer','darcy'],
    classic('Turcotte & Schubert','Geodynamics, 3rd ed.','Ch. 4, Heat Transfer','https://www.usgs.gov/programs/energy-resources-program/science/geothermal-energy'),String.raw`
Conductive Crustal Geotherm|Conductive heat flux|q𝓏 = −k dT/dz|q_z=-k\frac{dT}{dz}|continuum|Steady vertical conduction dominates in a rock column with negligible fluid movement.|Specify the direction of the depth axis before interpreting the sign.|Geothermal gradient|heat|mit|Geothermal gradient heat conduction
Thermal Diffusion After a Surface Change|Thermal penetration length|ℓ ∼ √(κt)|\ell\sim\sqrt{\kappa t}|continuum|A transient boundary temperature disturbance penetrates into a homogeneous conducting half-space.|Thermal diffusivity κ is conductivity divided by volumetric heat capacity.|Thermal diffusivity|heat|mit|Thermal diffusion depth heat equation
Advective vs. Conductive Heating|Thermal Péclet number|Pe = UL/κ|\mathrm{Pe}=\frac{UL}{\kappa}|continuum|A moving fluid competes with thermal diffusion over a characteristic length L.|A high Péclet number does not specify the heat flux without boundary and flow information.|Péclet number||mit|Peclet number heat transport
`);
  const numerical = (chapter,url) => classic('Press et al.','Numerical Recipes, 3rd ed.',chapter,url);
  expanded('ode-solvers','comp','Finite Difference & Runge–Kutta ODE Solvers',
    'Advance a differential equation one time step at a time and check whether the numerical solution stays stable.',
    'forward euler|rk4|finite difference|adaptive step|stability region',['vector-calculus'],
    numerical('Ch. 17, Integration of Ordinary Differential Equations','https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/'),String.raw`
Finite Differences & Forward Euler|Euler step|yₙ₊₁ = yₙ + hf(tₙ,yₙ)|y_{n+1}=y_n+hf(t_n,y_n)|classical|A smooth nonstiff initial-value problem is advanced using the derivative at the start of the step.|Local truncation error is O(h²), while accumulated global error is generally O(h).|Euler method||mit|Forward Euler numerical differential equations
Classical Fourth-Order Runge–Kutta|RK4 step|yₙ₊₁ = yₙ + h(k₁+2k₂+2k₃+k₄)/6|y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)|classical|Four slope evaluations on a smooth nonstiff problem give fourth-order global convergence with the classical tableau.|Both midpoint slopes use the same time but different state estimates.|Runge–Kutta methods||mit|Classical RK4 numerical ODE
Stiff Decay & Explicit Stability|Euler stability test|∣1+hλ∣ ≤ 1|\lvert1+h\lambda\rvert\le1|classical|For y′ = λy, the forward step’s numerical amplification must stay bounded.|A small local error estimate does not by itself guarantee stable evolution.|Stiff equation||mit|Stiff differential equations absolute stability
`);
  expanded('monte-carlo','comp','Monte Carlo Methods',
    'Estimate quantities from random samples, correct for sampling bias and assess uncertainty.',
    'monte carlo integration|importance sampling|metropolis hastings|markov chain sample',['entropy'],
    numerical('Ch. 7, Random Numbers and Monte Carlo Methods','https://arxiv.org/abs/1206.1901'),String.raw`
Independent Sampling & Error|Sample mean|Î = N⁻¹Σ f(Xᵢ), SE = σ/√N|\widehat I=\frac1N\sum_i f(X_i),\quad\mathrm{SE}=\frac{\sigma}{\sqrt N}|continuum|Estimate an expectation with independently drawn samples and finite variance.|Halving statistical uncertainty generally takes four times as many independent samples.|Monte Carlo integration||mit|Monte Carlo integration standard error
Importance Sampling|Importance weights|Eₚ[f] = E_q[fp/q]|\mathbb E_p[f]=\mathbb E_q\left[\frac{fp}{q}\right]|continuum|Draw from a proposal whose support contains the nonzero integrand under the target measure.|A proposal with poorly matched tails can produce high or infinite variance.|Importance sampling||mit|Importance sampling weights variance
Metropolis–Hastings Sampling|Acceptance probability|α = min(1, π(y)q(x∣y)/(π(x)q(y∣x)))|\alpha=\min\left(1,\frac{\pi(y)q(x\mid y)}{\pi(x)q(y\mid x)}\right)|continuum|A proposal and acceptance rule produce a Markov chain with the desired stationary distribution under suitable conditions.|Correlated draws have fewer effective samples than their raw count.|hmc||mit|Metropolis Hastings sampling detailed balance
`);
  expanded('duffing','comp','Nonlinear Oscillators & Duffing Equation',
    'Investigate how nonlinear restoring forces, damping and driving change an oscillator’s motion.',
    'duffing oscillator|hardening spring|softening spring|nonlinear resonance|bistability',['resonance','ode-solvers'],
    classic('Strogatz, S. H.','Nonlinear Dynamics and Chaos, 2nd ed.','Ch. 6–7, Phase Plane and Oscillations','https://ocw.mit.edu/courses/18-385j-nonlinear-dynamics-and-chaos-fall-2004/'),String.raw`
Conservative Duffing Oscillator|Cubic restoring force|ẍ + αx + βx³ = 0|\ddot x+\alpha x+\beta x^3=0|classical|A lumped oscillator has a cubic correction with negligible drive and damping.|Small-amplitude harmonic frequency applies only near a stable equilibrium with positive curvature.|Duffing equation||mit|Duffing oscillator cubic restoring force
Driven Damped Duffing Response|Forced nonlinear motion|ẍ + δẋ + αx + βx³ = γ cos ωt|\ddot x+\delta\dot x+\alpha x+\beta x^3=\gamma\cos\omega t|classical|A periodic drive can sustain distinct stable oscillations at the same frequency.|Sweep direction and initial conditions can determine which response is observed.|Duffing equation||mit|Duffing oscillator forced resonance hysteresis
Double-Well Fixed Points|Duffing equilibria|x* = 0, ±√(−α/β)|x_*\in\left\{0,\pm\sqrt{-\alpha/\beta}\right\}|classical|An undriven oscillator with α < 0 and β > 0 has two minima separated by a central barrier.|Classify each equilibrium using potential curvature before assuming stability.|Duffing equation||mit|Duffing double well phase portrait
`);
  expanded('chaos','comp','Chaos & Phase-Space Attractors',
    'Track how nearby initial states diverge in discrete maps and continuous dynamical systems.',
    'lorenz attractor|lyapunov exponent|logistic map|sensitive dependence|poincare section',['duffing','hamiltonian'],
    classic('Strogatz, S. H.','Nonlinear Dynamics and Chaos, 2nd ed.','Ch. 9–12, Chaos','https://ocw.mit.edu/courses/18-385j-nonlinear-dynamics-and-chaos-fall-2004/'),String.raw`
Sensitive Dependence|Lyapunov exponent|δ(t) ≈ δ₀ exp(λt)|\delta(t)\simeq\delta_0e^{\lambda t}|classical|Nearby states in a deterministic flow initially separate exponentially in an unstable direction.|Growth saturates once the perturbation is no longer small compared with the attractor.|chaos||mit|Lyapunov exponent chaos sensitive dependence
Logistic Map & Period Doubling|Logistic iteration|xₙ₊₁ = r xₙ(1−xₙ)|x_{n+1}=r x_n(1-x_n)|classical|Discrete bounded population-style iteration changes its asymptotic cycles as r varies.|Chaotic ranges can contain periodic windows; large r alone proves little.|Logistic map||three|Logistic map period doubling
Lorenz Flow & Strange Attractors|Lorenz equations|ẋ = σ(y−x), ẏ = x(ρ−z)−y, ż = xy−βz|\dot x=\sigma(y-x),\ \dot y=x(\rho-z)-y,\ \dot z=xy-\beta z|classical|A low-dimensional convection model generates a bounded nonperiodic trajectory for suitable parameters.|A butterfly-shaped projection alone cannot establish chaotic dynamics.|chaos||mit|Lorenz equations strange attractor
`);
  expanded('fft','comp','Fast Fourier Transform Signal Analysis',
    'Relate samples to frequency bins and choose a sampling rate that avoids aliasing.',
    'fft|dft|nyquist|aliasing|window leakage|frequency bins',['fourier'],
    numerical('Ch. 12–13, Fast Fourier Transform and Spectral Applications','https://www.ams.org/mcom/1965-19-090/S0025-5718-1965-0178586-1/'),String.raw`
Discretization & FFT Bins|Discrete Fourier transform|Xₖ = Σₙ xₙe⁻²πⁱᵏⁿ⁄ᴺ|X_k=\sum_{n=0}^{N-1}x_n e^{-2\pi i kn/N}|classical|A uniformly sampled finite record is transformed into discrete frequency bins.|The FFT computes the DFT efficiently; it does not define a different transform.|fft|fourier|mit|Discrete Fourier transform FFT frequency bins
Sampling & Aliasing|Nyquist condition|fₛ > 2fₘₐₓ|f_s>2 f_{\max}|classical|A band-limited baseband signal is sampled uniformly for reconstruction.|An anti-alias filter must act before sampling. An FFT cannot undo aliasing.|Nyquist–Shannon sampling theorem|fourier|mit|Sampling theorem aliasing Nyquist
Windowing & Frequency Resolution|Bin spacing|Δf = fₛ/N = 1/T|\Delta f=\frac{f_s}{N}=\frac1T|classical|A finite record of N samples spans an analysis window with effective duration T = N/fₛ.|Zero padding creates more plotted bins but does not recover resolving power beyond the measured duration.|Spectral leakage|fourier|mit|FFT spectral leakage window frequency resolution
`);
  expanded('symplectic','comp','Symplectic Integrators',
    'Compare time-stepping methods that preserve the geometry of Hamiltonian motion.',
    'leapfrog|verlet|hamiltonian integration|symplectic euler|energy drift',['hamiltonian','ode-solvers'],
    classic('Goldstein, Poole & Safko','Classical Mechanics, 3rd ed.','Ch. 9, Canonical Transformations','https://www.unige.ch/~hairer/preprints.html'),String.raw`
Kick–Drift Symplectic Euler|Symplectic Euler step|p′ = p−h∂V/∂q, q′ = q+h∂T(p′)/∂p|p'=p-h\partial_qV(q),\quad q'=q+h\partial_pT(p')|classical|A separable Hamiltonian is advanced with one momentum update followed by one position update.|Updating both variables from the old state gives ordinary explicit Euler and loses symplecticity.|symplectic||mit|Symplectic Euler Hamiltonian integration
Position Verlet for Orbits|Verlet recurrence|qₙ₊₁ = 2qₙ−qₙ₋₁+h²a(qₙ)|q_{n+1}=2q_n-q_{n-1}+h^2 a(q_n)|classical|A fixed-step conservative system has acceleration determined by position alone.|Initialize the preceding state consistently; naive adaptive steps generally break the method’s properties.|Verlet integration|orbit|mit|Verlet integration orbital mechanics
Phase-Space Area Preservation|Symplectic condition|JᵀΩJ = Ω|J^{\mathsf T}\Omega J=\Omega|classical|A differentiable update preserves the canonical symplectic form when its Jacobian satisfies this identity.|In more than two phase dimensions, volume preservation alone is weaker than symplecticity.|symplectic||mit|Symplectic integrators phase space preservation
`);
  const astroText = (chapter,url) => classic('Fraknoi, Morrison & Wolff','OpenStax Astronomy 2e',chapter,url);
  expanded('stellar-structure','astro','Stellar Structure & Hydrostatic Equilibrium',
    'Balance gravity against pressure and follow how mass and energy production vary through a star.',
    'stellar pressure|hydrostatic equilibrium|stellar luminosity|mass continuity|radiative gradient',['gravitation','thermodynamics','heat-transfer'],
    astroText('Ch. 16, The Sun: A Nuclear Powerhouse','https://openstax.org/books/astronomy-2e/pages/16-introduction'),String.raw`
Hydrostatic Pressure Balance|Stellar pressure gradient|dP/dr = −Gm(r)ρ/r²|\frac{dP}{dr}=-\frac{Gm(r)\rho}{r^2}|continuum|A nonrotating, spherical star evolves slowly enough that pressure balances gravity locally.|Use enclosed mass below radius r rather than the total stellar mass.|Hydrostatic equilibrium||space|Stellar hydrostatic equilibrium
Mass Continuity in a Star|Enclosed mass gradient|dm/dr = 4πr²ρ|\frac{dm}{dr}=4\pi r^2\rho|continuum|The mass enclosed by successive spherical shells is determined from their density profile.|Central density is generally larger than the mean density.|Stellar structure||mit|Stellar structure mass continuity
Nuclear Energy & Luminosity|Luminosity gradient|dL/dr = 4πr²ρε|\frac{dL}{dr}=4\pi r^2\rho\epsilon|continuum|Steady shell energy production adds luminosity at a rate set by energy generation per unit mass.|Luminosity is power across a sphere. Flux divides by the sphere’s area.|Stellar structure||space|Stellar luminosity nuclear fusion core
`);
  expanded('cosmological-redshift','astro','Cosmological Redshift & Thermal Spectra',
    'Connect expanding space to stretched wavelengths, cooler radiation and distance estimates.',
    'cosmic redshift|cmb temperature|scale factor|hubble law|redshift blackbody',['relativity','blackbody'],
    astroText('Ch. 29, The Big Bang','https://openstax.org/books/astronomy-2e/pages/29-introduction'),String.raw`
Scale Factor & Cosmological Wavelength|Cosmological redshift|1+z = λₒᵦₛ/λₑₘ = aₒᵦₛ/aₑₘ|1+z=\frac{\lambda_{\mathrm{obs}}}{\lambda_{\mathrm{em}}}=\frac{a_{\mathrm{obs}}}{a_{\mathrm{em}}}|relativistic|Comoving emitters and observers exchange light in an expanding homogeneous universe.|Do not apply a single special-relativistic recessional velocity to arbitrary cosmological z.|distance||space|Cosmological redshift expanding space
CMB Blackbody Temperature Scaling|Redshifted blackbody|T(z) = T₀(1+z)|T(z)=T_0(1+z)|relativistic|A freely propagating thermal photon distribution retains its shape as all photon frequencies redshift.|This is the temperature seen at the earlier epoch; the observed temperature today is lower.|cmb|spectrum|space|CMB temperature expansion blackbody
Nearby Hubble Flow|Low-redshift distance|cz ≈ H₀d|cz\simeq H_0d|relativistic|For a nearby comoving galaxy with z ≪ 1, the expansion is approximately linear in present distance.|Peculiar velocity can dominate at small distance, and the linear formula breaks down at large z.|distance||space|Hubble law redshift distance
`);
  expanded('nuclear-decay','astro','Radioactive Decay & Cross-Sections',
    'Predict how unstable populations change, how decays branch and how often particles interact.',
    'activity half life|radioactive decay|nuclear cross section|barns|attenuation|branching ratio',['quantum-tunneling','kinetic-theory'],
    openstax(3,'10-3','radioactive-decay','Radioactive Decay'),String.raw`
Exponential Decay & Half-Life|Radioactive half-life|N(t) = N₀e⁻λᵗ, t½ = ln 2/λ|N(t)=N_0e^{-\lambda t},\quad t_{1/2}=\frac{\ln 2}{\lambda}|quantum|A large isolated population of one unstable state decays with a constant probability per unit time.|The law predicts the ensemble mean, not the time of an individual decay.|nucleardata||khan|Radioactive decay half life activity
Competing Decay Channels|Branching fraction|bᵢ = λᵢ/Σⱼλⱼ|b_i=\frac{\lambda_i}{\sum_j\lambda_j}|quantum|One initial nuclear state decays through independent modes with partial rates.|A partial decay rate is not the total decay rate when more than one channel is open.|nucleardata||mit|Radioactive decay branching fraction
Thin-Target Reaction Rate|Microscopic cross-section|R ≈ ΦNₜσ|R\simeq\Phi N_t\sigma|quantum|A dilute target with negligible beam depletion is illuminated by a uniform monoenergetic particle flux.|Flux is per unit area per unit time; energy-dependent cross-sections cannot always be averaged uniformly.|Cross section (physics)||mit|Nuclear cross section reaction rate thin target
`);
  expanded('fission-fusion','astro','Nuclear Fission & Fusion',
    'Relate nuclear masses and binding energies to energy release and thermal reaction rates.',
    'binding energy curve|fission energy|fusion q value|stellar fusion|nuclear energy release',['nuclear-decay','relativity'],
    openstax(3,'10-5','fission','Fission'),String.raw`
Binding-Energy Curve|Mass defect|B = (Zmₚ + Nmₙ − m_nuc) c²|B=(Zm_p+Nm_n-m_{\mathrm{nuc}})c^2|quantum|Compute the energy required to separate a nucleus into free protons and neutrons.|Use nuclear masses consistently or account for electrons when using atomic masses.|Nuclear binding energy||khan|Nuclear binding energy mass defect
Energy Release in Fission|Fission Q value|Q = (Σmᵢ − Σm_f)c²|Q=\left(\sum m_i-\sum m_f\right)c^2|quantum|A heavy nucleus separates into more tightly bound fragments and other products.|Include all reaction products in the final mass sum.|fission||khan|Nuclear fission binding energy Q value
Fusion in Stars|Thermal reaction rate|r₁₂ = n₁n₂⟨σv⟩/(1+δ₁₂)|r_{12}=\frac{n_1n_2\langle\sigma v\rangle}{1+\delta_{12}}|continuum|In a dilute thermal stellar plasma, microscopic fusion rates are averaged over pair velocities.|For identical reactants divide by two to avoid counting each pair twice.|fusion||space|Nuclear fusion in stars tunneling
`);
  expanded('standard-model','astro','Standard Model Conservation Laws',
    'Check particle reactions by balancing charge, four-momentum and particle numbers.',
    'particle conservation|lepton number|baryon number|weak interactions|particle reaction kinematics',['relativity','spin-measurement'],
    classic('Griffiths, D. J.','Introduction to Elementary Particles, 2nd ed.','Ch. 2–3, Elementary Particle Dynamics and Relativistic Kinematics','https://pdg.lbl.gov/'),String.raw`
Charge & Four-Momentum Conservation|Reaction kinematics|ΣQᵢ = ΣQ_f, Σpᵘᵢ = Σpᵘ_f|\sum Q_i=\sum Q_f,\quad\sum p_i^\mu=\sum p_f^\mu|relativistic|An allowed isolated scattering or decay conserves charge and total four-momentum.|All outgoing particles must be included, including invisible particles inferred from missing momentum.|pdg||mit|Particle physics conservation laws four momentum
Quark Flavor in Weak Decay|Beta decay flavor|d → u + e⁻ + ν̄ₑ|d\to u+e^-+\bar\nu_e|quantum|A charged-current weak transition changes a down-type quark to an up-type quark in beta-minus decay.|Strong interactions conserve individual net quark flavors. Charged weak interactions can change them.|pdg||space|Beta decay quarks weak interaction
Baryon and Lepton Counting|Beta-decay bookkeeping|ΔB = 0, ΔL = 0|\Delta B=0,\quad\Delta L=0|quantum|Ordinary low-energy perturbative beta processes conserve total baryon and lepton counts.|Neutrino oscillations change flavor. B and L should not be assumed exact nonperturbatively.|pdg||mit|Baryon lepton number beta decay
`);
  expanded('spin-measurement','astro','Spin, Neutrinos & Flavor',
    'Explore spin projections and how neutrino flavor changes during propagation through vacuum or matter.',
    'spin half|stern gerlach|neutrino oscillations|msw effect|pauli matrices',['schrodinger','uncertainty'],
    classic('Griffiths & Schroeter','Introduction to Quantum Mechanics, 3rd ed.','Ch. 4, Quantum Mechanics in Three Dimensions; Spin','https://www.feynmanlectures.caltech.edu/III_06.html'),String.raw`
Spin-½ Projection|Spin observable|Sₙ = (ℏ/2)σ·n̂|S_{\hat n}=\frac{\hbar}{2}\boldsymbol\sigma\cdot\hat n|quantum|A spin-½ measurement along an axis yields one of two eigenvalues of the Pauli projection.|An electron’s magnetic moment is not simply its spin projection with the same sign.|Spin (physics)||mit|Spin half Pauli matrices Stern Gerlach
Two-Flavor Vacuum Oscillations|Vacuum oscillation probability|P(α→β) = sin²(2θ) sin²(Δm²L/(4E)), ℏ=c=1|P_{\alpha\to\beta}=\sin^2(2\theta)\sin^2\left(\frac{\Delta m^2L}{4E}\right),\quad\hbar=c=1|quantum|Relativistic neutrinos propagate coherently in vacuum under a two-flavor approximation.|The formula uses a mass-squared difference. Practical units require the proper conversion factor.|neutrino||space|Neutrino oscillation two flavor vacuum
Matter-Enhanced Flavor Conversion|MSW resonance|2E√2 Gꜰ nₑ = Δm² cos 2θ|2E\sqrt2G_F n_e=\Delta m^2\cos(2\theta)|quantum|Coherent forward scattering shifts electron-neutrino mixing in a medium with varying electron density.|The matter potential reverses for antineutrinos. Efficient conversion also depends on adiabaticity.|Mikheyev–Smirnov–Wolfenstein effect||mit|MSW effect neutrino matter resonance
`);

  // Keep the introductory mechanics routes stable. The fluids course develops
  // the pressure, flow measurement and viscous models in their own right.
  expanded('hydrostatics','fluids','Hydrostatics & Buoyancy',
    'Use pressure differences to explain how a hydraulic lift multiplies force and why objects float.',
    'hydrostatic pressure|Archimedes principle|upthrust|Pascal law|floating bodies|hydraulic jack|relative density',
    ['newton'],openstax(1,'14-1','fluids-density-and-pressure','Fluids, Density, and Pressure'),String.raw`
Pressure Variation with Depth|Hydrostatic pressure|p = p₀ + ρgh|p=p_0+\rho gh|continuum|A stationary liquid of uniform density supports a pressure increase at depth h below its surface.|Distinguish the pressure increase from absolute pressure.|Hydrostatics||khan|Hydrostatic pressure and depth
Pascal’s Principle & Hydraulic Lifts|Hydraulic lift|F₂/A₂ = F₁/A₁|\frac{F_2}{A_2}=\frac{F_1}{A_1}|continuum|Two ideal pistons at the same height share a pressure increment through confined liquid.|A force multiplier trades distance for force. It cannot multiply work.|Pascal%27s_law||khan|Pascals principle hydraulic lift
Archimedes’ Principle & Flotation|Buoyant force|Fᵦ = ρ𝒻gVᴅᵢₛₚ|F_b=\rho_f g V_{\rm disp}|continuum|A body displaces fluid at rest in a uniform gravitational field.|Use the displaced volume and the fluid density, even when the body floats partly above the surface.|Archimedes%27_principle||khan|Buoyant force Archimedes principle
`);
  expanded('continuity','fluids','Continuity & Incompressible Flow',
    'Track mass crossing a surface, splitting between pipes or moving through a small fluid element.',
    'mass conservation fluids|mass flux|continuity equation|incompressibility|divergence free velocity|volume discharge',
    ['hydrostatics','vector-calculus'],openstax(1,'14-5','fluid-dynamics','Fluid Dynamics'),String.raw`
Mass Flux through a Control Surface|Mass flow rate|ṁ = ρAūₙ|\dot m=\rho A\bar u_n|continuum|A section has uniform density and a known area-averaged normal flow velocity.|Volume flow and mass flow differ by density. Use the velocity component normal to the area.|Mass_flow_rate||mit|Control volume mass flow rate fluid mechanics
Incompressible Flow at a Junction|Junction flow|Qᵢₙ = ΣQₒᵤₜ  •  Q = Aū|Q_{in}=\sum Q_{out},\quad Q=A\bar u|continuum|A full junction has one inlet and several outlets carrying the same constant-density liquid without storage.|Add volume rates across branches. Adding speeds ignores their different areas.|Volumetric_flow_rate||khan|Continuity equation volume flow rate
Local Continuity & Velocity Divergence|Local continuity|∂ρ/∂t + ∇·(ρu) = 0  •  Dρ/Dt = 0 ⇒ ∇·u = 0|\partial_t\rho+\nabla\cdot(\rho\mathbf u)=0,\quad D_t\rho=0\Rightarrow\nabla\cdot\mathbf u=0|continuum|A fluid element conserves mass as it moves and deforms in a velocity field.|Steady flow can have spatial density gradients. Incompressibility constrains the material density derivative.|Continuity_equation||mit|Fluid mechanics differential continuity equation
`);
  expanded('flow-meters','fluids','Bernoulli’s Principle & Venturi/Pitot Applications',
    'Use pressure and elevation differences to predict exit speed, discharge and airspeed.',
    'Bernoulli head|Torricelli law|efflux|Venturi meter|Pitot static tube|stagnation pressure|dynamic pressure',
    ['continuity','work-energy'],openstax(1,'14-6','bernoullis-equation','Bernoulli’s Equation'),String.raw`
Bernoulli Head & Torricelli Efflux|Torricelli speed|p/(ρg) + v²/(2g) + z = H  •  vₑ = √(2gh)|\frac{p}{\rho g}+\frac{v^2}{2g}+z=H,\quad v_e=\sqrt{2gh}|continuum|A small opening drains a broad open tank with the same pressure at the free surface and exit.|Use the vertical drop from the free surface to the hole, independent of tank depth below the hole.|Torricelli%27s_law||khan|Bernoulli equation Torricelli fluid speed
Venturi Pressure Difference & Discharge|Venturi discharge|Q = A₂√[2(p₁−p₂)/(ρ(1−(A₂/A₁)²))]|Q=A_2\sqrt{\frac{2(p_1-p_2)}{\rho(1-(A_2/A_1)^2)}}|continuum|A horizontal converging meter uses the static pressure drop between inlet and throat to infer discharge.|The squared area ratio becomes a fourth power when expressed as a diameter ratio.|Venturi_effect||mit|Venturi meter Bernoulli pressure flow rate
Pitot–Static Speed Measurement|Pitot speed|p₀ − p = ½ρv²  •  v = √[2(p₀−p)/ρ]|p_0-p=\tfrac12\rho v^2,\quad v=\sqrt{\frac{2(p_0-p)}{\rho}}|continuum|A forward port brings a low-speed stream to rest while side ports measure static pressure.|The stagnation minus static pressure is dynamic pressure. Absolute stagnation pressure alone is insufficient.|Pitot_tube||mit|Pitot static tube stagnation pressure
`);
  expanded('viscous-flow','fluids','Viscous Laminar/Turbulent Flow & Reynolds Number',
    'Connect shear stress to velocity gradients and estimate when pipe flow becomes turbulent.',
    'viscosity|laminar flow|turbulence|Reynolds number|transition pipe|Darcy Weisbach friction factor|shear stress',
    ['continuity'],openstax(1,'14-7','viscosity-and-turbulence','Viscosity and Turbulence'),String.raw`
Newtonian Viscous Shear|Viscous shear|τₓᵧ = μ du/dy|\tau_{xy}=\mu\frac{du}{dy}|continuum|Parallel layers of a Newtonian fluid move at different speeds in simple shear.|Dynamic viscosity μ and kinematic viscosity ν = μ/ρ have different units.|Viscosity||mit|Newtonian fluid shear stress velocity gradient
Reynolds Number & Pipe Flow Transition|Pipe Reynolds number|Reᴰ = ρUD/μ = UD/ν|\mathrm{Re}_D=\frac{\rho UD}{\mu}=\frac{UD}{\nu}|continuum|In a circular pipe compare inertial and viscous effects using mean speed U and diameter D.|Pipe transition thresholds depend on disturbances. They cannot be applied unchanged to a flat plate.|Reynolds_number||mit|Reynolds number laminar turbulent pipe transition
Darcy–Weisbach Friction Loss|Pipe friction loss|Δp = fᴰ(L/D)ρU²/2|\Delta p=f_D\frac{L}{D}\frac{\rho U^2}{2}|continuum|Distributed friction causes a pressure drop along a straight horizontal constant-diameter pipe.|The Darcy factor is four times the Fanning factor. In general the factor changes with Reynolds number.|Darcy–Weisbach_equation||mit|Darcy Weisbach pipe friction Moody chart
`);
  expanded('creeping-flow','fluids','Hagen–Poiseuille & Stokes’ Drag',
    'Calculate viscous resistance in narrow tubes and drag on a slowly moving sphere.',
    'Poiseuille law|viscous resistance|capillary flow|Stokes law|creeping flow|terminal velocity|sphere drag',
    ['viscous-flow'],books.viscosity,String.raw`
Parabolic Velocity in a Circular Pipe|Poiseuille profile|u(r) = Δp(R²−r²)/(4μL)|u(r)=\frac{\Delta p}{4\mu L}(R^2-r^2)|continuum|A constant pressure gradient drives fully developed laminar flow in a circular tube with no slip.|The centerline speed is twice the cross-sectional mean.|Hagen–Poiseuille_equation||mit|Fully developed laminar pipe flow profile
Hagen–Poiseuille Hydraulic Resistance|Capillary resistance|Δp/Q = 8μL/(πR⁴)|\frac{\Delta p}{Q}=\frac{8\mu L}{\pi R^4}|continuum|A narrow cylindrical capillary resists steady laminar flow of a Newtonian liquid.|Resistance increases with length and decreases as the fourth power of radius.|Hagen–Poiseuille_equation||mit|Hagen Poiseuille hydraulic resistance
Stokes’ Drag & Terminal Settling|Stokes drag|Fᴅ = 6πμaU  •  Uₜ = 2a²(ρₛ−ρ𝒻)g/(9μ)|F_D=6\pi\mu aU,\quad U_t=\frac{2a^2(\rho_s-\rho_f)g}{9\mu}|continuum|An isolated rigid sphere settles slowly in a viscous fluid at very small particle Reynolds number.|Use the sphere radius a and the density difference. Buoyancy still acts at terminal speed.|Stokes%27_law||mit|Stokes drag terminal settling velocity creeping flow
`);
  expanded('navier-stokes','fluids','Navier–Stokes & Boundary Layers',
    'Balance inertia, pressure and viscosity to predict motion near walls and in boundary layers.',
    'Navier Stokes equations|material acceleration|viscous diffusion|Couette flow|no slip|Blasius boundary layer|flat plate flow',
    ['viscous-flow','vector-calculus'],books.viscosity,String.raw`
Incompressible Navier–Stokes Momentum Balance|Navier Stokes momentum|ρ(∂u/∂t + (u·∇)u) = −∇p + μ∇²u + ρg  •  ∇·u = 0|\rho(\partial_t\mathbf u+(\mathbf u\cdot\nabla)\mathbf u)=-\nabla p+\mu\nabla^2\mathbf u+\rho\mathbf g,\quad \nabla\cdot\mathbf u=0|continuum|A constant-density Newtonian fluid with constant viscosity responds to pressure, viscous and body forces.|Steady flow eliminates the local time derivative but may still have convective acceleration.|Navier–Stokes_equations||mit|Incompressible Navier Stokes momentum equation
No-Slip Walls & Plane Couette Flow|Plane Couette flow|u(y) = Uy/H  •  τ = μU/H|u(y)=\frac{Uy}{H},\quad\tau=\frac{\mu U}{H}|continuum|A moving plate shears a liquid above a stationary parallel wall without a streamwise pressure gradient.|No slip sets the fluid speed equal to the local wall speed, which can be nonzero.|Couette_flow||mit|Plane Couette flow moving plate
Blasius Laminar Boundary Layer|Blasius thickness|δ₉₉ ≈ 5x/√Reₓ = 5√(νx/U∞)|\delta_{99}\approx \frac{5x}{\sqrt{\mathrm{Re}_x}}=5\sqrt{\frac{\nu x}{U_\infty}}|continuum|A uniform external stream develops an attached laminar boundary layer on a smooth flat plate at zero pressure gradient.|Use distance from the leading edge for the local Reynolds number. The 99% thickness differs from displacement thickness.|Blasius_boundary_layer||mit|Blasius flat plate laminar boundary layer
`);

  // Parallel to the original case order. Explicit TeX keeps notation, units and grouping intentional.
  const legacyLatex = String.raw`
a\sin\theta=m\lambda,\quad\theta_1\simeq\frac{1.22\lambda}{D}|d\sin\theta=m\lambda|2d\sin\theta=n\lambda|F=\frac{a^2}{\lambda L}
\Delta y\simeq\frac{\lambda L}{d}|\Delta\phi=\frac{4\pi nt\cos\theta_t}{\lambda_0}+\Delta\phi_r|\Delta m=\frac{2\Delta L}{\lambda}
I=I_0\cos^2\theta|\tan\theta_B=\frac{n_2}{n_1}|\frac{E_y}{E_x}=\pm i
\theta_i=\theta_r|n_1\sin\theta_1=n_2\sin\theta_2|\sin\theta_c=\frac{n_2}{n_1}
\omega_0=\sqrt{\frac{k}{m}}|Q\simeq\frac{\omega_0}{\Delta\omega}|\omega_0=\frac{1}{\sqrt{LC}}
f_n=\frac{nv}{2L}|f_n=\frac{nv}{4L},\quad n=1,3,5,\ldots|f_{mn}=\frac{cj_{mn}}{2\pi R}
f'=f\frac{v+v_o}{v-v_s}|\frac{f_r}{f_e}=\sqrt{\frac{1-\beta}{1+\beta}}|\sin\mu=\frac{c}{v}=\frac{1}{M}
\Delta t=\gamma\Delta\tau|L=\frac{L_0}{\gamma},\quad\Delta t'=\gamma(\Delta t-\frac{v\Delta x}{c^2})|E^2=(pc)^2+(mc^2)^2
K_{\max}=hf-\phi|K_{\max}=e\lvert V_s\rvert|\Delta\lambda=\frac{h}{m_ec}(1-\cos\theta)
E_n\simeq-13.6\frac{Z^2}{n^2}\,\mathrm{eV}|\frac{1}{\lambda}=R_H\left(\frac{1}{n_f^2}-\frac{1}{n_i^2}\right)|\Delta\ell=\pm1,\quad\Delta m=0,\pm1
T\propto e^{-2\kappa a},\quad\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}|T\simeq\exp\left[-2\int\kappa(x)\,dx\right]|I\propto e^{-2\kappa s}
i\hbar\frac{\partial\psi}{\partial t}=\hat H\psi|E_n=\frac{n^2\pi^2\hbar^2}{2mL^2}|E_n=\hbar\omega(n+\tfrac12)
\sigma_x\sigma_p\ge\frac{\hbar}{2}|\sigma_x\sigma_k\ge\tfrac12,\quad p=\hbar k|\sigma_A\sigma_B\ge\tfrac12\lvert\langle[A,B]\rangle\rvert
\mathcal E=-N\,\frac{d\Phi_B}{dt}|\mathcal E=B\ell v|\frac{V_s}{V_p}=\frac{N_s}{N_p}
\nabla\cdot\vec{E}=\frac{\rho}{\varepsilon_0},\quad\nabla\cdot\vec{B}=0|\nabla\times\vec{B}=\mu_0\mathbf J+\mu_0\varepsilon_0\partial_t\vec{E}|c=\frac{1}{\sqrt{\mu_0\varepsilon_0}},\quad\mathbf S=\frac{\vec E\times\vec B}{\mu_0}
\mathbf F=\frac{kq_1q_2}{r^2}\hat{\mathbf r}|\oint\vec{E}\cdot d\mathbf A=\frac{Q_{\rm enc}}{\varepsilon_0}|V\simeq \frac{kp\cos\theta}{r^2}
\sum I_i=0|\sum\Delta V_i=0|V_C(t)=V_\infty+(V_0-V_\infty)e^{-\frac{t}{RC}}
C\simeq\frac{\varepsilon A}{d}|C_{\parallel}=\sum C_i,\quad\frac{1}{C_s}=\sum\frac{1}{C_i}|U=\frac{Q^2}{2C}=\frac{CV^2}{2}
\sum\mathbf F=m\mathbf a|f_s\le\mu_sN,\quad f_k\simeq\mu_kN|a_r=\frac{v^2}{r}
W_{\rm net}=\int\mathbf F_{\rm net}\cdot d\mathbf r=\Delta K|F_x=-\frac{dU}{dx}|\Delta(K+U)=W_{\rm nc}
\mathbf J=\int\mathbf F_{\rm ext}\,dt=\Delta\mathbf p|\sum\mathbf p_i=\sum\mathbf p_f,\quad K_i=K_f\ \text{only if elastic}|\Delta v=v_e\ln(\frac{m_0}{m_f})
\tau_v=I_v\alpha|v_{\rm cm}=R\omega,\quad K=\frac{mv_{\rm cm}^2}{2}+\frac{I_{\rm cm}\omega^2}{2}|\frac{d\mathbf L}{dt}=\boldsymbol\tau_{\rm ext}
g=\frac{GM}{r^2},\quad U=-\frac{GMm}{r}|T^2=\frac{4\pi^2a^3}{G(M+m)}|v_e=\sqrt{\frac{2GM}{r}}
p+\tfrac12\rho v^2+\rho gh=\text{constant}|A_1v_1=A_2v_2|Q=\frac{\pi R^4\Delta p}{8\eta L}
\frac{d}{dt}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}|\dot q=\frac{\partial H}{\partial p},\quad\dot p=-\frac{\partial H}{\partial q}|\frac{dA}{dt}=\frac{\partial A}{\partial t}+\{A,H\}
\Delta U=Q-W_{\rm by}|pV^\gamma=\text{constant}|\eta\le1-\frac{T_c}{T_h}
\Delta S=\int\frac{\delta Q_{\rm rev}}{T}|S=k_B\ln\Omega|S=-k_B\sum p_i\ln p_i
pV=Nk_BT=nRT|v_{\rm rms}=\sqrt{\frac{3k_BT}{m}}|[p+a\left(\frac{n}{V}\right)^2](V-nb)=nRT
B_\nu=\frac{2h\nu^3}{c^2}\frac{1}{e^{\frac{h\nu}{k_BT}}-1}|\lambda_{\max}T\simeq2.898\times10^{-3}\,\mathrm{m\,K}|M=\epsilon\sigma T^4
\dot Q=\frac{kA(T_h-T_c)}{L}|\dot Q=hA(T_s-T_\infty)|\dot Q=\epsilon\sigma A(T_s^4-T_r^4)
`.trim().split('\n');
  const legacyPrerequisites = {
    diffraction:['interference','refraction'], interference:['standing-waves'], polarization:['maxwell'], refraction:['standing-waves'],
    resonance:['newton','work-energy'], 'standing-waves':['resonance'], doppler:['standing-waves','relativity'], relativity:['momentum'],
    photoelectric:['blackbody'], bohr:['photoelectric','electrostatics'], 'quantum-tunneling':['schrodinger'],
    schrodinger:['bohr','uncertainty'], uncertainty:['fourier'], faraday:['electrostatics','vector-calculus'],
    maxwell:['faraday','electrostatics'], electrostatics:['vector-calculus'], kirchhoff:['electrostatics'],
    capacitance:['electrostatics','kirchhoff'], 'work-energy':['newton'], momentum:['newton'], rotation:['momentum'],
    gravitation:['newton','work-energy'], bernoulli:['work-energy'], hamiltonian:['work-energy','vector-calculus'],
    thermodynamics:['work-energy'], entropy:['thermodynamics','kinetic-theory'], 'kinetic-theory':['momentum'],
    blackbody:['thermodynamics'], 'heat-transfer':['thermodynamics']
  };
  catalog.slice(0,legacyLatex.length).forEach((topic,topicIndex) => {
    topic.prerequisites = legacyPrerequisites[topic.id] || [];
    topic.cases.forEach((section,index) => {
      section.latex = legacyLatex[topicIndex].split('|')[index];
      section.regime = {quantum:'quantum',thermo:'continuum'}[topic.domain] || 'classical';
      if (topic.id === 'relativity' || (topic.id === 'doppler' && index === 1) || (topic.id === 'photoelectric' && index === 2)) section.regime = 'relativistic';
      if (topic.id === 'bernoulli' || (topic.id === 'doppler' && index === 2)) section.regime = 'continuum';
    });
  });

  function replaceReading(topicId,index,reading) {
    const resource = catalog.find(topic => topic.id === topicId).cases[index].resources.find(item => item.kind === 'book');
    const [source,title,url,author] = reading;
    Object.assign(resource,{source,title,url,author,citation:author.replace(/\.$/,'') + '. ' + source + '. ' + title + '.'});
  }
  replaceReading('fission-fusion',0,openstax(3,'10-2','nuclear-binding-energy','Nuclear Binding Energy'));
  replaceReading('fission-fusion',2,openstax(3,'10-6','nuclear-fusion','Nuclear Fusion'));
  replaceReading('nuclear-decay',2,openstax(3,'10-4','nuclear-reactions','Nuclear Reactions'));
  replaceReading('interference',2,openstax(3,'3-5','the-michelson-interferometer','The Michelson Interferometer'));

  replaceReading('hydrostatics',1,openstax(1,'14-3','pascals-principle-and-hydraulics','Pascal’s Principle and Hydraulics'));
  replaceReading('hydrostatics',2,openstax(1,'14-4','archimedes-principle-and-buoyancy','Archimedes’ Principle and Buoyancy'));

  const openstaxDownloads = [
    'University_Physics_Volume_1_-_WEB.pdf',
    'University_Physics_Volume_2_-_WEB.pdf',
    'UniversityPhysicsVolume3-WEB.pdf'
  ].map((file,index) => ({
    label:'University Physics Vol. ' + (index + 1),
    url:'https://assets.openstax.org/oscms-prodcms/media/documents/' + file,
    publisher:'https://openstax.org/details/books/university-physics-volume-' + (index + 1)
  }));
  const mitNotes = [
    {label:'Quantum physics: Perturbation theory',url:'https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/a0889c5ca8a479c3e56c544d646fb770_MIT8_06S18ch1.pdf'},
    {label:'Signal processing: Kaiser windows',url:'https://ocw.mit.edu/courses/6-341-discrete-time-signal-processing-fall-2005/e3fd3fd602bd9a2c91b063ce4dc8607b_lec09.pdf'},
    {label:'Signal processing: Butterworth and Chebyshev filters',url:'https://ocw.mit.edu/courses/2-161-signal-processing-continuous-and-discrete-fall-2008/4dc3c856841a896bbcb8726c3dd4b41b_lecture_07.pdf'}
  ];

  for (const topic of catalog) {
    for (const [index,section] of topic.cases.entries()) {
      section.guide = guides[section.id];
      section.breakdown = window.PhysicsBreakdowns[topic.id][index];
      for (const resource of section.resources) {
        const volume = /openstax\.org\/books\/university-physics-volume-([123])\//.exec(resource.url)?.[1];
        if (volume) resource.fullBook = openstaxDownloads[Number(volume) - 1];
        resource.companion = resource.kind === 'book' && resource.source.includes('ed.');
        resource.openTextbook = resource.kind === 'book' && /(?:openstax\.org|feynmanlectures\.caltech\.edu)/.test(new URL(resource.url).hostname)
          && !resource.source.includes('ed.');
      }
    }
  }

  return {catalog, domains, summaries, levels, regimeNames, openstaxDownloads, mitNotes, resolveVideoLessonUrl, animationUrl, youtubeUrl, lessonEducator};
})();
