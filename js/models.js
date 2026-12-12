'use strict';

// Compact, offline equation experiments for cases without a linked applet.
// Each model specifies input, bounds, output, response, observation and optional step count.
window.PhysicsModels = (() => {
  const {PI,sqrt,cos,sin,log,exp,abs} = Math;
  const models = {
    'bragg-x-ray-diffraction':['Wavelength (nm)',0,0.4,'First Bragg angle (°)',x=>180*Math.asin(x/.4)/PI,
      'Increase the wavelength for planes spaced 0.2 nm apart. The first reflection approaches normal incidence at θ = 90° at the longest allowed wavelength.'],
    'thin-films':['Optical thickness nt / λ',0,2,'Relative brightness',x=>sin(2*PI*x)**2,
      'Vary the thickness at normal incidence with one phase reversal and equal reflected amplitudes. Bright and dark reflections alternate every quarter wavelength.'],
    interferometry:['Mirror travel (μm)',0,2,'Fringes passed',x=>4*x,
      'Move one mirror with 500 nm light. The round trip doubles the path change, so each 250 nm of motion shifts one fringe.'],
    'damped-response':['Bandwidth Δω (rad/s)',1,10,'Quality factor',x=>100/x,
      'Widen the resonance at a natural frequency of 100 rad/s. Broader peaks correspond to lower quality factors.'],
    'air-columns':['Pipe length (m)',.1,2,'Fundamental (Hz)',x=>343/(4*x),
      'Lengthen a pipe closed at one end in air at 343 m/s. Doubling its length halves the fundamental frequency.'],
    'acoustic-doppler':['Approach speed (m/s)',-200,200,'Observed frequency (Hz)',x=>440*343/(343-x),
      'Move a 440 Hz source past a stationary listener in air at 343 m/s. Positive speeds compress the arriving wavefronts and raise the pitch.'],
    'light-doppler-shift':['Recession speed β',-.9,.9,'Frequency ratio',x=>sqrt((1-x)/(1+x)),
      'Sweep the source velocity from approach to recession. The frequency ratio crosses unity at rest and falls below one for redshift.'],
    'energy-and-momentum':['Momentum p / mc',0,5,'Energy E / mc²',x=>sqrt(1+x*x),
      'Increase the momentum of a massive particle from rest. Its energy starts at one rest energy and approaches the straight line E = pc at high momentum.'],
    'threshold-frequency':['Photon energy (eV)',0,6,'Maximum energy (eV)',x=>Math.max(x-2,0),
      'Raise photon energy across a work function of 2 eV. No electrons emerge below threshold and excess energy becomes kinetic energy above it.'],
    'stopping-potential':['Maximum kinetic energy (eV)',0,6,'Stopping voltage magnitude (V)',x=>x,
      'Give the fastest electron more kinetic energy. Each extra electronvolt requires another volt to stop it.'],
    'compton-scattering':['Angle (°)',0,180,'Wavelength shift (pm)',x=>2.426*(1-cos(x*PI/180)),
      'Rotate the scattered photon from forward to backward. Backscattering gives the largest wavelength increase.'],
    'alpha-decay':['Barrier integral',1,6,'WKB transmission estimate',x=>exp(-2*x),
      'Increase the integrated decay constant across the forbidden region. Even small increases sharply suppress escape probability.'],
    'tunneling-microscopy':['Extra gap (nm)',0,.3,'Relative current',x=>exp(-20*x),
      'Retract the tip with κ fixed at 10 per nanometer. Atomic-scale shifts cause large changes in current.'],
    'spin-measurements':['Spin tilt from z toward x (°)',0,180,'σx σy in units of ℏ²/4',x=>abs(cos(x*PI/180)),
      'Tilt a pure spin in the xz plane. The uncertainty product follows the magnitude of the mean z projection.'],
    'centripetal-acceleration':['Speed (m/s)',0,10,'Radial acceleration (m/s²)',x=>x*x/5,
      'Increase the speed around a circle of radius 5 m. Twice the speed requires four times the inward acceleration.'],
    'rocket-equation':['Initial / final mass',1,10,'Speed change (km/s)',x=>3*log(x),
      'Vary the mass ratio at a fixed exhaust speed of 3 km/s. Each doubling adds the same speed increment in free space.'],
    'fixed-axis-rotation':['Inertia (kg m²)',1,10,'Acceleration (rad/s²)',x=>12/x,
      'Increase inertia at fixed torque of 12 N m. A more spread-out mass accelerates more slowly.'],
    'rolling-constraint':['Angular speed (rad/s)',0,20,'Center speed (m/s)',x=>.3*x,
      'Spin a wheel of radius 30 cm faster without slipping. Its forward speed rises in proportion to the spin rate.'],
    'angular-momentum-balance':['Time (s)',0,6,'Angular momentum (kg m²/s)',x=>4*x,
      'Apply a constant torque of 4 N m from rest. Equal time intervals add equal angular momentum.'],
    'bernoulli-equation':['Water speed (m/s)',0,10,'Static pressure (kPa)',x=>120-.5*x*x,
      'Speed up ideal water in a horizontal pipe with total pressure 120 kPa. The pressure drops as kinetic energy density rises.'],
    'venturi-flow':['Throat area / inlet area',.1,1,'Throat speed (m/s)',x=>2/x,
      'Narrow the throat with incompressible flow entering at 2 m/s. Halving its area doubles the speed there.'],
    'laminar-pipe-flow':['Radius ratio',.5,2,'Flow ratio',x=>x**4,
      'Change the radius at fixed pressure drop in laminar flow. Doubling it multiplies discharge by sixteen.'],
    'action-and-variation':['Trial amplitude A',-1,1,'Action',x=>.5+PI**2*x*x/4,
      'Bend the unit-mass free path q = t + A sin(πt) between times zero and one. The straight path at A = 0 minimizes this action.'],
    'hamiltonian-dynamics':['Time',0,2*PI,'Momentum',x=>-sin(x),
      'Advance a unit harmonic oscillator starting at rest at q = 1. Momentum reaches its largest magnitude when the oscillator passes the center.'],
    'poisson-brackets':['Position q',-3,3,'Bracket {p,H}',x=>-x,
      'Change position for H = (p² + q²)/2. The momentum bracket is the restoring force and reverses at the origin.'],
    'carnot-efficiency':['Hot reservoir (K)',300,1200,'Maximum efficiency (%)',x=>100*(1-300/x),
      'Heat the source while keeping the sink at 300 K. Efficiency increases but never reaches unity at finite temperature.'],
    'thermodynamic-entropy':['Temperature (K)',100,600,'Entropy gain (J/K)',x=>600/x,
      'Transfer 600 J reversibly at different constant temperatures. The same heat produces a larger entropy gain in a colder system.'],
    'ensemble-entropy':['Probability of state one',0,1,'Entropy / kᴮ',x=>x===0||x===1?0:-x*log(x)-(1-x)*log(1-x),
      'Vary one probability in a two-state system. Entropy peaks when neither outcome is favored.'],
    'nonideal-gas':['Molar volume',1,10,'Pressure',x=>2/(x-.5)-1/(x*x),
      'Compress a model gas with RT = 2, a = 1 and b = ½ in scaled units. Excluded volume steepens the pressure rise at small volumes.'],
    'convective-cooling':['Surface temperature (°C)',0,80,'Heat loss (W)',x=>10*(x-20),
      'Change the surface temperature with ambient air at 20 °C and hA = 10 W/K. The heat flow reverses when the surface becomes colder than the air.'],

    gradient:['Direction angle (°)',0,180,'Directional derivative',x=>3*cos(x*PI/180),
      'Rotate a unit direction away from a gradient of magnitude three. The slope vanishes at right angles and reverses beyond them.'],
    'stokes-theorem':['Disk radius',0,3,'Circulation',x=>PI*x*x,
      'Expand a disk in a field with unit normal curl. Circulation grows like enclosed area.'],
    'delta-source':['Position',0,1,'Green function',x=>Math.min(x,1-x)/2,
      'Scan a unit string fixed at both ends with a central unit point load and unit tension. The slope jumps at the source.'],
    'causal-convolution':['Time',0,6,'Step response',x=>1-exp(-x),
      'Advance time after switching on a unit input with kernel exp(−t). Contributions accumulate toward a steady response.'],
    'legendre-equation':['Position x',-1,1,'P₂(x)',x=>(3*x*x-1)/2,
      'Trace the regular solution for degree two. Its two zeros separate three lobes of alternating sign.'],
    'weighted-eigenproblem':['Position',0,1,'Second mode',x=>sin(2*PI*x),
      'Trace the second mode with unit weight and fixed ends. A central node separates lobes of opposite sign.'],
    'spectral-inverse':['Eigenvalue',.1,5,'Response coefficient',x=>1/x,
      'Reduce the eigenvalue for a unit forcing coefficient. Small eigenvalues strongly amplify the response.'],
    'index-contraction':['Angle (°)',0,180,'Contraction',x=>cos(x*PI/180),
      'Rotate one of two Euclidean unit vectors. Their contraction changes from one to minus one through zero.'],
    'metric-transformation':['Radius r',0,4,'Angular metric gθθ',x=>x*x,
      'Move outward in plane polar coordinates. The squared length per squared radian increases as r².'],
    'cauchy-stress':['Normal angle to x (°)',0,180,'Traction along x (MPa)',x=>10*cos(x*PI/180),
      'Rotate a cut under 10 MPa uniaxial tension along x. The traction vanishes for a perpendicular normal.'],
    'analytic-contour':['Interior point x',-.9,.9,'Integral divided by 2πi',x=>x*x,
      'Move the evaluation point inside the unit circle for f(z) = z². The normalized Cauchy integral follows the value of f at that point.'],
    'residue-theorem':['Residue',-2,2,'Imaginary part of integral',x=>2*PI*x,
      'Vary the real residue of one enclosed simple pole with counterclockwise orientation. The imaginary part scales with the residue and reverses sign with it.'],
    'jordan-semicircle':['Height Im z',0,5,'Magnitude',x=>exp(-x),
      'Move upward in the complex plane with k = 1. The exponential magnitude decays with distance from the real axis.'],

    'reciprocal-basis':['Spacing (nm)',.1,1,'Reciprocal spacing (nm⁻¹)',x=>2*PI/x,
      'Stretch a simple cubic lattice. Reciprocal points move closer together as real-space spacing grows.'],
    'cubic-plane-spacing':['Cell edge (nm)',.1,1,'Spacing (nm)',x=>x/sqrt(3),
      'Expand a cubic cell while keeping the (111) orientation. Plane spacing stays proportional to the lattice constant.'],
    'structure-factor':['Phase difference (°)',0,360,'Intensity',x=>2+2*cos(x*PI/180),
      'Change the phase between two equal unit scatterers. Destructive interference extinguishes the reflection at 180°.'],
    'nearly-free-electron-gap':['Potential amplitude (eV)',0,1,'Gap (eV)',x=>2*x,
      'Strengthen one weak periodic Fourier component. The zone-edge splitting grows at twice the amplitude.'],
    'effective-mass':['Band curvature in ℏ²/mₑ',.1,3,'Effective mass / mₑ',x=>1/x,
      'Flatten a parabolic band near its minimum. A smaller curvature implies a heavier carrier.'],
    'built-in-voltage':['log₁₀(NᴬNᴰ/nᵢ²)',2,14,'Voltage (V)',x=>.02585*x*log(10),
      'Raise the doping product by decades at 300 K. Each decade adds roughly 60 mV.'],
    'junction-capacitance':['Width ratio',.2,3,'Capacitance ratio',x=>1/x,
      'Widen the depletion layer at fixed area. Twice the width gives half the capacitance.'],
    'london-screening':['Depth / λᴸ',0,5,'Field ratio',x=>exp(-x),
      'Move inward from the surface of a bulk superconductor. Only about 37% of the surface field remains after one penetration depth.'],
    'bcs-gap-ratio':['Critical temperature (K)',0,20,'Zero-temperature gap Δ (meV)',x=>1.765*.08617*x,
      'Increase the transition temperature in weak-coupling BCS theory. The energy gap rises in direct proportion.'],
    'flux-quantum':['Number of flux quanta',0,10,'Flux (fWb)',x=>2.068*x,
      'Add flux quanta one at a time. Each step contributes the same magnetic flux.',10],
    'diamagnetic-susceptibility':['Field H (A/m)',-500,500,'Magnetization (A/m)',x=>-1e-5*x,
      'Sweep the field through zero for χ = −10⁻⁵. The induced magnetization always opposes the field.'],
    'curie-susceptibility':['Temperature (K)',50,500,'Susceptibility',x=>1/x,
      'Warm an ideal paramagnet with Curie constant 1 K. Thermal disorder cuts the susceptibility in half each time temperature doubles.'],
    'curie-weiss-response':['Temperature (K)',310,600,'Susceptibility',x=>1/(x-300),
      'Cool toward a Weiss temperature of 300 K with Curie constant 1 K. The predicted response grows sharply from above.'],
    'hall-coefficient':['Density (10²² m⁻³)',1,10,'Hall coefficient (cm³/C)',x=>-624.15/x,
      'Add carriers to an electron-only conductor. The negative Hall coefficient shrinks in magnitude.'],
    'integer-hall-conductance':['Filled levels',0,8,'Conductance (μS)',x=>38.74*x,
      'Increase the number of filled levels in integer steps. Each adds one conductance quantum e²/h.',8],
    'fractional-filling':['Magnetic field (T)',2,12,'Filling factor',x=>4/x,
      'Raise the field at fixed sheet density chosen so nh/e = 4 T. The filling falls through one half at 8 T.'],
    'optical-zero-wavevector-mode':['Second mass',.25,5,'Frequency ω',x=>sqrt(2*(1+1/x)),
      'Vary one mass with unit spring stiffness and unit first mass. A heavier partner lowers the optical frequency toward a finite limit.'],
    'debye-low-temperature-law':['Temperature (K)',1,10,'Heat capacity relative to 1 K',x=>x**3,
      'Warm a solid far below its Debye temperature. Doubling temperature multiplies the lattice heat capacity by eight.'],

    'wenner-array':['Spacing (m)',1,20,'Apparent resistivity (Ω m)',x=>2*PI*x,
      'Change the array spacing while holding the measured resistance at one ohm. The geometric conversion grows linearly with spacing.'],
    'schlumberger-geometry':['Half-spacing AB/2 (m)',2,30,'Geometric factor (m)',x=>PI*(x*x-1)/2,
      'Separate the current electrodes with the inner pair held two meters apart. The geometric factor grows quadratically.'],
    'dipole-geometry':['Separation index n',1,10,'Factor magnitude (m)',x=>PI*x*(x+1)*(x+2),
      'Move unit-length dipoles apart in one-meter steps. The rapidly growing geometric factor helps explain weak voltages at large offsets.',9],
    'p-wave-speed':['Bulk modulus (GPa)',10,100,'Wave speed (km/s)',x=>sqrt((x+40)/3),
      'Increase bulk stiffness with shear modulus 30 GPa and density 3000 kg/m³. Compression waves travel faster through the stiffer material.'],
    'surface-wave-dispersion':['Wavenumber (m⁻¹)',.1,2,'Phase speed (m/s)',x=>sqrt(9.81/x),
      'Vary wavenumber in the illustrative deep-water gravity wave model ω² = gk. Shorter waves move more slowly in this dispersive example.'],
    'slab-gravity':['Thickness (m)',0,200,'Gravity anomaly (mGal)',x=>.04194*x,
      'Thicken an infinite slab with density contrast 1000 kg/m³. Its gravity anomaly grows directly with thickness.'],
    'vertical-gravity-anomaly':['Horizontal offset / depth',-4,4,'Relative anomaly',x=>(1+x*x)**(-1.5),
      'Cross a buried point mass at a constant elevation. The vertical anomaly peaks directly above the source.'],
    'dipole-far-field':['Distance ratio',1,4,'Field ratio',x=>x**-3,
      'Move away along the dipole axis in the far field. Doubling distance reduces field strength eightfold.'],
    'darcy-discharge':['Head gradient',-.1,.1,'Flux (mm/s)',x=>-2*x,
      'Reverse the hydraulic gradient for a conductivity of 2 mm/s. The flow always points down the head gradient.'],
    'intrinsic-permeability':['Viscosity ratio',.25,3,'Conductivity ratio',x=>1/x,
      'Change fluid viscosity without changing density or rock permeability. A more viscous fluid lowers hydraulic conductivity.'],
    'groundwater-diffusion':['Time (days)',0,10,'Diffusion scale (m)',x=>sqrt(100*x),
      'Advance time for hydraulic diffusivity 100 m² per day. The scale √(Tt/S) doubles when elapsed time quadruples.'],
    'thermal-p-clet-number':['Speed (μm/s)',0,5,'Péclet number',x=>x,
      'Change flow speed over one meter with diffusivity 10⁻⁶ m²/s. Advection overtakes diffusion as the ratio passes one.'],

    'euler-step':['Step h',0,2,'Next y',x=>1-x,
      'Advance y′ = −y from y = 1 in one Euler step. Beyond h = 1 the numerical value becomes negative despite positive exact decay.'],
    'rk4-step':['Step h',0,3,'Next y',x=>1-x+x*x/2-x**3/6+x**4/24,
      'Take one RK4 step for y′ = −y from y = 1. Very large steps eventually predict growth instead of decay.'],
    'euler-stability-test':['Step h',0,3,'Amplification magnitude',x=>abs(1-x),
      'Increase step size with λ = −1. Beyond h = 2 perturbations grow from step to step.'],
    'sample-mean':['Sample size',1,101,'Standard error',x=>1/sqrt(x),
      'Increase the number of independent samples with unit standard deviation. Four times as many samples halve the standard error.',100],
    'importance-weights':['Proposal probability',.05,1,'Weight',x=>.5/x,
      'Vary the proposal probability for an event of target probability one half. Rare proposals produce large weights.'],
    'acceptance-probability':['Target density ratio',0,3,'Acceptance probability',x=>Math.min(x,1),
      'Change the target ratio with symmetric proposals. Moves to higher density are always accepted.'],
    'cubic-restoring-force':['Position',-2,2,'Restoring acceleration',x=>-x-x**3,
      'Displace an oscillator with unit linear and cubic stiffness. The restoring acceleration grows steeply at large displacements.'],
    'forced-nonlinear-motion':['Drive phase (rad)',0,2*PI,'Instantaneous acceleration',x=>2*cos(x)-2,
      'Vary the drive phase at unit displacement and zero velocity with unit stiffness coefficients and drive amplitude two. The drive alternately offsets and reinforces the restoring force.'],
    'duffing-equilibria':['Linear stiffness α',-4,0,'Positive equilibrium',x=>sqrt(-x),
      'Raise the linear coefficient toward zero at unit cubic stiffness. The positive equilibrium merges with the origin.'],
    'lyapunov-exponent':['Time',0,6,'Separation',x=>.001*exp(x),
      'Advance time with initial separation 0.001 and exponent one. Equal time steps multiply the separation before saturation.'],
    'logistic-iteration':['Current population fraction',0,1,'Next fraction',x=>3.8*x*(1-x),
      'Change the initial population at r = 3.8. Crowding reduces the next value once the starting fraction exceeds one half.'],
    'lorenz-equations':['State z',0,50,'Rate dy/dt',x=>27-x,
      'Vary z with x = y = 1 and ρ = 28. The y component switches direction at z = 27.'],
    'symplectic-euler-step':['Step h',0,1,'New position',x=>1-x*x,
      'Step a unit harmonic oscillator from q = 1 and p = 0. The updated momentum moves the position immediately.'],
    'symplectic-condition':['Position stretch',.25,4,'Momentum stretch',x=>1/x,
      'Stretch one coordinate in a diagonal phase-plane map. The conjugate coordinate must contract reciprocally to preserve area.'],

    'stellar-pressure-gradient':['Radius fraction',0,1,'Scaled pressure gradient',x=>-x,
      'Move outward through a constant-density star with surface gradient normalized to −1. Enclosed mass grows cubically and the gradient magnitude grows linearly.'],
    'enclosed-mass-gradient':['Radius fraction',0,1,'Mass gradient / surface value',x=>x*x,
      'Move a thin shell outward at constant density. Equal thickness contains more mass as the shell area grows.'],
    'luminosity-gradient':['Radius fraction',0,1,'Scaled luminosity gradient',x=>x*x,
      'Vary the shell radius with uniform density and energy production per mass. Doubling radius quadruples luminosity added per unit thickness.'],
    'cosmological-redshift':['Redshift z',0,4,'Observed wavelength (nm)',x=>500*(1+x),
      'Increase redshift for light emitted at 500 nm. At z = 1 the observed wavelength has doubled.'],
    'low-redshift-distance':['Redshift z',0,.05,'Distance (Mpc)',x=>299792*x/70,
      'Increase a small cosmological redshift at H₀ = 70 km/s/Mpc. Estimated distance grows nearly linearly in this limit.'],
    'radioactive-half-life':['Elapsed half-lives',0,6,'Remaining (%)',x=>100*2**(-x),
      'Advance the decay clock one half-life at a time. Each interval removes half the nuclei still present.'],
    'branching-fraction':['Partial rate (s⁻¹)',0,10,'Branch fraction',x=>x/(1+x),
      'Raise one decay rate while the other remains one per second. The share of decays in the first channel approaches one.'],
    'microscopic-cross-section':['Cross section (barn)',0,5,'Events per second',x=>100*x,
      'Vary the cross section for 10¹⁸ thin-target nuclei under a flux of 10¹² per square meter per second. Doubling cross section doubles the event rate.'],
    'mass-defect':['Mass defect (u)',0,.3,'Binding energy (MeV)',x=>931.494*x,
      'Increase the mass missing from a bound nucleus relative to free nucleons. A small mass defect represents a large binding energy.'],
    'fission-q-value':['Mass difference (u)',0,.3,'Energy release (MeV)',x=>931.494*x,
      'Vary the difference between initial and final rest masses. A loss near one fifth of a mass unit releases nearly 200 MeV.'],
    'thermal-reaction-rate':['Density ratio',0,3,'Reaction rate ratio',x=>x*x,
      'Scale both reactant densities equally with the thermal average fixed. Doubling both densities quadruples the reaction rate per volume.'],
    'reaction-kinematics':['First product momentum',-4,4,'Second product momentum',x=>-x,
      'Vary one momentum component in a two-body decay at rest. The other product must recoil with the opposite component.'],
    'beta-decay-flavor':['Fraction of available energy to electron',0,1,'Antineutrino fraction',x=>1-x,
      'Split the available kinetic energy after a neutron converts to a proton, neglecting recoil and neutrino mass. The electron and antineutrino share a fixed energy budget.'],
    'beta-decay-bookkeeping':['Beta-minus decays',0,10,'Antineutrino lepton number sum',x=>-x,
      'Count emitted electron antineutrinos in successive decays. Their negative lepton numbers cancel the electrons’ positive contributions.',10],
    'spin-observable':['Analyzer angle (°)',0,180,'Spin-up probability',x=>cos(x*PI/360)**2,
      'Rotate the analyzer away from the prepared spin direction. The probability halves at 90° and vanishes at 180°.'],
    'vacuum-oscillation-probability':['Propagation phase (rad)',0,2*PI,'Transition probability',x=>sin(x)**2,
      'Change the propagation phase at maximal mixing. Flavor conversion cycles between zero and complete conversion.'],
    'msw-resonance':['Energy ratio',.2,4,'Resonance density ratio',x=>1/x,
      'Vary energy for fixed mass splitting and positive cos 2θ. Higher energy shifts the resonance to lower electron density.']
  };

  const format = value=>Number(value.toPrecision(4)).toString();
  function launch(section) {
    const [input,min,max,output,response,guide,steps=200] = models[section.id];
    const values = Array.from({length:steps+1},(_,i)=>min+(max-min)*i/steps);
    const result = values.map(response);
    const low = Math.min(0,...result);
    const high = Math.max(0,...result);
    const x = i=>44+302*i/steps;
    const y = v=>153-136*(v-low)/(high-low);
    const points = result.map((v,i)=>x(i).toFixed(2)+','+y(v).toFixed(2)).join(' ');
    const pane = document.querySelector('#model-content');
    document.querySelector('#model-title').textContent = section.title;
    pane.innerHTML = '<p></p><label>'+input+' <span></span><input type="range" min="0" max="'+steps+'"></label>'+
      '<output></output><svg viewBox="0 0 360 175" aria-hidden="true" fill="none" stroke="currentColor">'+
      '<path opacity=".45" d="M44 12V158M44 '+y(0)+'H346"/>'+
      '<g font-size="12" stroke="none" fill="currentColor" text-anchor="end">'+
      '<text x="39" y="21">'+format(high)+'</text><text x="39" y="154">'+format(low)+'</text>'+
      '<text x="44" y="172" text-anchor="middle">'+format(min)+'</text><text x="346" y="172">'+format(max)+'</text></g>'+
      (steps<30 ? result.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="2"/>').join('') :
        '<polyline points="'+points+'" stroke-width="2"/>')+
      '<circle class="marker" fill="currentColor" r="5"/></svg><p></p>';
    pane.firstChild.textContent = guide;
    pane.lastChild.textContent = section.equation;
    const slider = pane.querySelector('input');
    const marker = pane.querySelector('.marker');
    slider.oninput = ()=>{
      const i = slider.valueAsNumber;
      pane.querySelector('span').textContent = '= ' + format(values[i]);
      slider.setAttribute('aria-valuetext',format(values[i]));
      pane.querySelector('output').textContent = output+' = '+format(result[i]);
      marker.setAttribute('cx',x(i));
      marker.setAttribute('cy',y(result[i]));
    };
    slider.oninput();
    document.querySelector('#model-dialog').showModal();
    slider.focus();
  }
  return {guide:section=>models[section.id][5],launch};
})();
