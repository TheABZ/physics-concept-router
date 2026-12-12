'use strict';

// Stable course and case keys keep the question numbers independent of library display order.
window.PhysicsQuestionBank = (() => {
  const {catalog} = window.PhysicsCatalog;
  const modules = [
    'Identify the regime', 'Physical principles', 'Limits & boundaries', 'Check the assumptions',
    'Choose the equation', 'Scaling & dimensions', 'Numerical applications', 'Solve for an unknown',
    'Changing two parameters', 'Sensitivity & uncertainty'
  ];
  const codes = {em:'EM',waves:'OW',quantum:'QM',mechanics:'CM',thermo:'TM',solid:'SS',math:'MM',geo:'GE',comp:'CN',fluids:'FD',astro:'AN'};
  const caseOrder = {
    em: 'changing-magnetic-flux motional-emf transformer-ratio divergence-laws displacement-current electromagnetic-waves point-charge-fields gaussian-surfaces dipole-fields node-currents loop-voltages rc-transients parallel-plates capacitor-networks capacitor-energy',
    waves: 'far-field-apertures gratings-spectra bragg-x-ray-diffraction fresnel-near-field double-slit thin-films interferometry linear-polarizers brewster-angle jones-vectors reflection refraction critical-angle mechanical-resonance damped-response electrical-resonance string-modes air-columns drum-modes acoustic-doppler light-doppler-shift mach-cone',
    quantum: 'threshold-frequency stopping-potential compton-scattering bohr-energy-levels spectral-series atomic-transitions barrier-transmission alpha-decay tunneling-microscopy time-evolution infinite-square-well oscillator-eigenstates position-momentum fourier-bandwidth spin-measurements',
    mechanics: 'time-dilation length-and-simultaneity energy-and-momentum force-balance friction-and-inclines centripetal-acceleration work-energy-theorem potential-energy energy-bookkeeping impulse collision-types rocket-equation fixed-axis-rotation rolling-constraint angular-momentum-balance gravitational-field kepler-s-third-law escape-speed bernoulli-equation venturi-flow laminar-pipe-flow action-and-variation hamiltonian-dynamics poisson-brackets',
    thermo: 'energy-conservation expansion-paths carnot-efficiency thermodynamic-entropy microstate-counting ensemble-entropy ideal-gas-law speed-distribution nonideal-gas planck-spectrum peak-wavelength total-radiant-flux thermal-conduction convective-cooling radiative-exchange',
    solid: 'reciprocal-basis cubic-plane-spacing structure-factor bloch-form nearly-free-electron-gap effective-mass built-in-voltage shockley-current junction-capacitance london-screening bcs-gap-ratio flux-quantum diamagnetic-susceptibility curie-susceptibility curie-weiss-response hall-coefficient integer-hall-conductance fractional-filling acoustic-dispersion optical-zero-wavevector-mode debye-low-temperature-law',
    math: 'gradient divergence-theorem stokes-theorem fourier-coefficients fourier-integral parseval-identity delta-source poisson-green-s-function causal-convolution legendre-equation bessel-equation bessel-zeros weighted-eigenproblem weighted-inner-product spectral-inverse index-contraction metric-transformation cauchy-stress analytic-contour residue-theorem jordan-semicircle',
    geo: 'wenner-array schlumberger-geometry dipole-geometry p-wave-speed s-wave-speed surface-wave-dispersion slab-gravity vertical-gravity-anomaly dipole-far-field darcy-discharge intrinsic-permeability groundwater-diffusion conductive-heat-flux thermal-penetration-length thermal-p-clet-number',
    comp: 'euler-step rk4-step euler-stability-test sample-mean importance-weights acceptance-probability cubic-restoring-force forced-nonlinear-motion duffing-equilibria lyapunov-exponent logistic-iteration lorenz-equations discrete-fourier-transform nyquist-condition bin-spacing symplectic-euler-step verlet-recurrence symplectic-condition',
    fluids: 'hydrostatic-pressure hydraulic-lift buoyant-force mass-flow-rate junction-flow local-continuity torricelli-speed venturi-discharge pitot-speed viscous-shear pipe-reynolds-number pipe-friction-loss poiseuille-profile capillary-resistance stokes-drag navier-stokes-momentum plane-couette-flow blasius-thickness',
    astro: 'stellar-pressure-gradient enclosed-mass-gradient luminosity-gradient cosmological-redshift redshifted-blackbody low-redshift-distance radioactive-half-life branching-fraction microscopic-cross-section mass-defect fission-q-value thermal-reaction-rate reaction-kinematics beta-decay-flavor beta-decay-bookkeeping spin-observable vacuum-oscillation-probability msw-resonance',
  };

  // Sets 2 and 3. Case number in the key above, prompt, correct response, three
  // distractors and reasoning. The answer positions are permuted once per ID.
  const conceptual = {
    em: `
1|Which change reverses the induced current in a closed loop as a magnet approaches it?|Reversing the magnet’s poles|Doubling the approach speed|Adding turns|Reducing resistance|Reversing the poles reverses the signed flux change. Faraday’s minus sign then reverses the emf and current.
3|What does an ideal step-up transformer trade for increased voltage at fixed transmitted power?|Lower secondary current|Higher frequency|More power|A constant magnetic flux|The input and output powers agree in an ideal transformer. For a resistive load, raising V requires lowering I to keep VI constant.
4|Why is net magnetic flux through a closed box zero in classical electromagnetism?|There are no magnetic monopoles|All fields vanish inside|The box is a conductor|Electric charge is conserved|Magnetic field lines have no isolated endpoints. Flux entering the box balances flux leaving it.
5|What completes the current balance across the gap of a charging vacuum capacitor?|Changing electric flux|Drifting ions|Static magnetic flux|Electrons crossing the dielectric|Conduction current stops at the plates. The changing electric flux contributes the matching displacement current.
6|In a plane electromagnetic wave in vacuum, which vector points along energy transport?|E × B|B × E|E + B|E − B|The Poynting vector is E × H. In vacuum H is parallel to B with a positive proportionality factor.
7|A positive test charge at rest accelerates west under an electric force alone. Which way is E?|West|East|North|South|Acceleration follows the net force. Positive q preserves the direction in F = qE.
9|Two equal opposite charges are separated by a small distance. Which way does their electric dipole moment point?|From negative to positive|From positive to negative|Along any perpendicular|It is always zero|The vector moment adds each charge times its position. For a neutral pair the result is q times the displacement toward the positive charge.
10|Which conservation law underlies the steady-state junction rule?|Charge|Momentum|Angular momentum|Mechanical energy|A steady node accumulates no net charge. Its incoming and outgoing charge rates must therefore balance.
11|A circuit loop is traversed in the direction of conventional current through a resistor. What potential change is recorded?|−IR|+IR|+I/R|Zero|A passive resistor dissipates electrical energy. Moving along the current gives a drop of magnitude IR.
14|Which quantity must be common to unequal ideal capacitors connected in parallel?|Voltage|Stored charge|Energy|Plate spacing|Each capacitor spans the same two nodes. Both therefore see the same potential difference even when their charges differ.
1|A stationary loop encloses a large time-independent magnetic flux. What is its induced emf?|Zero|The flux itself|The flux times the turn count|An increasing emf|Induction depends on the rate of change of flux linkage. Constant linkage has zero derivative.
2|A straight conductor translates parallel to a uniform B field. What is the magnetic contribution to its motional emf?|Zero|Bℓv|2Bℓv|Bℓv/2|Parallel velocity and field give v × B = 0. There is no magnetic force along the conductor to separate charge.
3|Steady DC maintains constant flux in a transformer core after all transients. What is the secondary induced voltage?|Zero|The primary voltage|The turns ratio times the input voltage|Unbounded|The secondary responds to dΦ/dt. Once flux stops changing this derivative vanishes.
8|A closed surface surrounds no charges but is near an external positive charge. Which statement is guaranteed?|Net electric flux is zero|E is zero everywhere on it|Flux is strictly positive|The potential is zero everywhere|Gauss’s law counts enclosed charge. External charges can produce local fields but their net closed-surface flux cancels.
9|Far from a neutral electric dipole of fixed moment, which leading field magnitude survives at a fixed angle?|Proportional to 1/r³|Proportional to 1/r|Constant|Proportional to 1/r²|The total charge vanishes, cancelling the monopole term. The first surviving field is the inverse-cube dipole term.
12|An initially uncharged capacitor is connected through R to a DC source V. What current flows just after connection?|V/R|Zero|V/(2R)|2V/R|The capacitor voltage cannot jump through a finite resistance. Initially all the source voltage is across R.
12|After many time constants in an ideal series RC circuit connected to DC, what does the capacitor approach?|An open circuit|A short circuit|A resistor of resistance R|A second battery opposing only half the source|Charging raises the capacitor voltage toward the supply voltage. The remaining resistor voltage and current approach zero.
13|When does the simple uniform-field parallel-plate approximation become unreliable?|Gap comparable to plate width|Gap much smaller than plate width|Vacuum between wide plates|Small applied voltage in vacuum|The approximation neglects fields near the edges. Fringing occupies a substantial part of the gap when separation approaches plate width.
14|A 1 μF capacitor is in series with a much larger capacitance. What does the equivalent approach?|1 μF from below|1 μF from above|Zero|Infinity|Series inverse capacitances add. The larger capacitor contributes a small positive reciprocal, leaving a value just under 1 μF.
15|A disconnected ideal parallel-plate capacitor has fixed charge. What happens to its energy if its gap doubles, neglecting fringing?|It doubles|It halves|It quadruples|It stays fixed|Doubling separation halves capacitance. At constant charge U = Q²/(2C), so the energy doubles.
`,
    waves: `
1|What causes the first dark fringe of a single slit?|Pairwise cancellation across the aperture|Absorption by the screen|Zero frequency|A change in polarization|At the first minimum the path difference across the slit is one wavelength. Rays separated by half the slit width arrive out of phase.
2|At fixed groove spacing and order, what does illuminating more grating grooves chiefly improve?|Resolving power|Light speed|Photon energy|Central-order angle|More coherent contributions sharpen the principal maxima. Narrower peaks distinguish more closely spaced wavelengths.
3|In Bragg’s law, from which reference is the angle θ measured?|The reflecting lattice planes|The normal to those planes|The detector axis only|The crystal edge regardless of orientation|The additional path is the sum of two projections of d onto the ray directions. Each projection is d sin θ for an angle measured from the plane.
5|Which property of two monochromatic beams keeps their interference fringes stationary?|A stable relative phase|Equal amplitudes alone|Different frequencies|Mutually perpendicular polarizations|The maxima are set by phase difference. If that difference drifts, the maxima move or wash out over time.
6|At normal incidence, what phase shift accompanies reflection from a lossless lower-index medium to a higher-index one?|π|0|π/2|π/4|The electric-field reflection coefficient has a negative numerator n₁ − n₂. The negative sign reverses the field phase by π.
7|Why does a Michelson mirror displacement change path length by twice that displacement?|The beam makes a round trip|The frequency doubles|The wavelength doubles|The beam splits into two colors|The outgoing path changes by the mirror displacement. The return path changes by the same amount.
8|An ideal polarizer receives unpolarized light. What fraction of its intensity is transmitted?|1/2|1|1/4|Zero|Each incident orientation contributes a cos² projection. Averaging over all orientations gives one half.
10|Which equal-amplitude perpendicular field components give circular polarization?|A quarter-cycle phase difference|Exactly in phase|Exactly opposite phase|A full-cycle phase difference|Quarter-cycle separation makes one component maximal when the other vanishes. Their squared sum stays constant as the field rotates.
17|What is a node on a standing string?|A point of permanent zero displacement|A point of maximum amplitude|Any instantaneous zero crossing|A traveling crest|Oppositely traveling waves cancel there at every time. A momentary zero elsewhere does not establish a node.
20|Why does an approaching subsonic source raise the observed pitch for a stationary listener?|Successive wavefronts arrive closer together|Sound travels faster in the same air|The observer emits additional waves|The source period must increase|The source advances between emissions. This shortens the wavelength ahead of it and increases the arrival rate.
4|Which Fresnel number a²/(λL) most strongly favors a far-field approximation?|0.001|1|10|100|The Fresnel number measures the scale of quadratic phase variation. A value much smaller than unity permits the far-field simplification.
9|At the Brewster angle between two transparent nonmagnetic dielectrics, which reflected component vanishes?|p polarization|s polarization|Both polarizations|Neither polarization|The reflected and refracted directions become perpendicular. The Fresnel coefficient for the in-plane electric field then vanishes.
11|A ray is normally incident on a plane mirror. What is the reflection angle from the normal?|0°|45°|90°|180°|The incidence angle is zero when measured from the normal. Reflection gives the same angle as the ray retraces its path.
12|Two transparent media have equal refractive indices at the light frequency. How does an oblique ray bend at their interface?|It keeps its direction|It bends to the normal|It becomes tangent|It reverses direction|Snell’s law reduces to equal sines of the incident and transmitted angles. The physical transmitted ray therefore continues straight.
13|What is the transmitted ray’s angle from the normal exactly at the critical angle?|90°|0°|45°|The incident angle|The transmitted sine reaches its maximum value of one. The limiting transmitted ray runs along the interface.
14|An ideal undamped oscillator is driven sinusoidally at its natural frequency from rest. What happens to the amplitude envelope?|It grows linearly in time|It approaches a finite steady value|It decays exponentially|It is always zero|The drive adds coherently each cycle. With no dissipation the resonant solution contains a term proportional to time.
15|For a lightly damped oscillator at fixed natural frequency, what happens as damping decreases toward zero?|The resonance narrows|The resonance broadens|The quality factor vanishes|The natural frequency diverges|Smaller damping allows motion to persist longer. The resonance bandwidth falls as the quality factor rises.
16|At resonance in a series RLC circuit with finite resistance, what is the impedance magnitude?|R|Zero|2R|Infinite|The inductive and capacitive reactances cancel. Only the resistance remains.
18|Which harmonics occur in an ideal pipe closed at one end and open at the other?|Only odd multiples of the fundamental|Only even multiples|All integer multiples|Only the fundamental|The closed end is a displacement node and the open end an antinode. An odd number of quarter wavelengths fits between them.
22|As a supersonic source slows toward Mach 1 from above, what does the Mach cone half-angle approach?|90°|0°|30°|45°|The cone obeys sin μ = 1/M. As M approaches one, the sine approaches unity.
`,
    quantum: `
1|Above threshold in single-photon photoemission, what determines the maximum electron energy for a fixed clean metal?|Light frequency|Illuminated area|Photon arrival rate|Exposure duration|Each electron takes energy hf from a single photon. Subtracting the fixed work function leaves a maximum set by frequency.
2|Which photoelectrons determine the stopping potential?|The most energetic emitted electrons along the retarding field axis|The slowest electrons|Only electrons at rest|The average electron regardless of direction|The retarding field removes e times the voltage magnitude from the available kinetic energy. Current stops once even the largest forward kinetic energy is exhausted.
3|What leaves a free-electron Compton scattering event in addition to the recoiling electron?|A scattered photon|A second electron|A neutron|Only a static field|Energy and momentum must both be conserved. The outgoing photon carries the part not transferred to the electron.
4|In the Bohr model, how does hydrogen binding energy magnitude vary with principal quantum number n?|As 1/n²|As n²|As 1/n|It is constant|Quantized angular momentum makes the radius grow as n². Coulomb binding energy magnitude varies inversely with this radius.
5|What identifies every hydrogen Balmer emission line?|Final n = 2|Initial n = 2|Final n = 1|A fixed initial n = 3|A spectral series groups transitions by a common lower level. For Balmer emission that level is n = 2.
6|An isolated atom drops between two sharp energy levels in one radiative transition. Neglect recoil. What sets the photon frequency?|Energy difference divided by h|Sum of level energies divided by h|Initial energy alone divided by h|Atomic mass alone|The lost internal energy is transferred to the photon. Setting ΔE = hf fixes the frequency.
8|How can a bound alpha particle escape a barrier above its energy?|Quantum tunneling|Creation of extra charge|Unlimited classical acceleration inside the barrier|A violation of energy conservation|The wavefunction penetrates the forbidden region. A finite amplitude outside permits escape without an energy increase.
9|Why can a tunneling microscope detect extremely small height changes?|Current depends exponentially on separation|Current is independent of separation|The tip must touch every atom|Electrons stop behaving as waves|The electron wavefunction decays in the vacuum gap. Squaring its amplitude gives a strongly distance-dependent current.
11|How many interior nodes does the third stationary state of a one-dimensional infinite well have?|Two|Three|One|Zero|Three half-wavelengths fit inside the well. Their two internal junctions are nodes.
13|Which spreads enter the position–momentum uncertainty relation?|Standard deviations in the same quantum state|Two mean values|Instrument display resolutions alone|Errors in two unrelated states|The bound concerns statistical spreads of noncommuting observables. Both distributions must refer to the same state preparation.
1|A metal receives photons below its work function. In the ideal single-photon regime, what does doubling intensity do?|Still no photoemission|Doubles electron kinetic energy|Halves the work function|Creates electrons at rest outside the metal|Each photon still carries less than the escape energy. More photons cannot overcome the threshold individually.
2|As photon energy approaches the work function from above, what happens to the ideal stopping voltage magnitude?|It approaches zero|It doubles|It diverges|It approaches the work function divided by e|The maximum kinetic energy hf − φ tends to zero. The stopping voltage magnitude is this energy divided by e.
3|At which scattering angle is the Compton wavelength shift largest?|180°|90°|45°|0°|The shift contains 1 − cos θ. This factor reaches two in backscattering.
4|As n tends to infinity, how does the Bohr energy approach the ionization edge at zero?|From below|From above|It goes to minus infinity|It stays at the ground energy|Bound-state energies are negative relative to a separated electron and proton. Their 1/n² magnitude tends to zero.
7|For fixed energy below a rectangular barrier, what happens to transmission as the width tends to infinity?|It tends to zero|It tends to one|It oscillates without decay|It approaches one half|The wave inside the barrier has a positive decay constant. The transmitted amplitude vanishes for an infinitely wide forbidden region.
10|For a single energy eigenstate of a time-independent Hamiltonian, what remains constant at every position?|Probability density|Complex phase for any energy|The imaginary part of ψ for any energy|The sign of the real part for any energy|Time evolution multiplies the eigenstate by a phase of unit magnitude. Taking the squared modulus removes it.
11|Which boundary condition holds at both walls of an infinite square well?|ψ vanishes|ψ must equal one|Its first derivative must vanish|ψ has a finite jump|The exterior infinite potential excludes the particle. Continuity at the walls forces the interior wavefunction to vanish there.
12|What is the lowest energy of a quantum harmonic oscillator with angular frequency ω and zero potential minimum?|ℏω/2|0|ℏω|3ℏω/2|The allowed energies are (n + ½)ℏω. The smallest nonnegative integer n gives the zero-point energy.
14|How does the minimum frequency bandwidth change as a transform-limited pulse becomes shorter?|It increases|It decreases|It stays fixed|It becomes exactly zero|A transform-limited pulse saturates its shape-dependent time–bandwidth relation. Reducing duration therefore requires greater bandwidth.
15|A spin-½ particle is prepared in a definite positive z state. What is the probability of positive x spin?|1/2|1|0|1/4|The z eigenstate has equal-magnitude components in the x basis. Squaring either amplitude gives one half.
`,
    mechanics: `
1|Which clock measures the proper time between two events separated by a timelike interval?|One present at both events|Any clock moving fastest|A clock at the spatial midpoint only|Any synchronized pair at different locations|Proper time belongs to a single worldline. A clock passing through both events directly records the interval along that path.
2|What must an observer do to measure the length of a moving rod in the observer’s frame?|Record both endpoints simultaneously in that frame|Measure one endpoint twice|Use only events simultaneous in the rod frame|Add the rod’s speed to its rest length|Length is a spatial separation at one time. The simultaneity condition must be imposed in the measuring frame.
4|A cart moves east but slows under a horizontal net force. Which way does that force point?|West|East|Up|There is no net force|Slowing eastward motion means westward acceleration. The net force points along that acceleration.
6|What changes continuously in uniform circular motion?|Velocity direction|Speed|Kinetic energy|The orbit radius|The tangent rotates as the particle moves around the circle. Velocity changes even though its magnitude stays fixed.
7|What does the net work on a point mass equal?|Change in kinetic energy|Change in momentum|Total potential energy|Net impulse|Project the net force along the displacement. Integrating m v dv yields the difference of the final and initial kinetic energies.
8|For a one-dimensional conservative force, what determines its sign?|The negative slope of potential energy|The sign of potential energy alone|The particle mass alone|The sign of velocity|Conservative work is minus the potential change. Dividing by displacement gives F = −dU/dx.
10|What is represented by the signed area under a force–time curve?|Impulse|Work|Power|Displacement|Force is the rate of change of momentum. Integrating it over time gives impulse.
13|Which property measures resistance to angular acceleration about a chosen fixed axis?|Moment of inertia|Angular velocity|Linear momentum|Mechanical power|The same applied torque produces less acceleration for larger I. This follows from τ = Iα.
17|Which length sets the period of a Kepler ellipse about a fixed central mass?|Semimajor axis|Minor axis alone|Periapsis distance alone|Instantaneous orbital radius|The orbit has varying radius but one period. Kepler’s third law uses the semimajor axis of the entire ellipse.
20|An incompressible liquid passes steadily through a narrower section of a full pipe. What increases?|Mean speed|Mass flow rate|Density|Volume flow rate|Continuity fixes the volume rate Av. Reducing the area requires greater mean speed.
3|For a massive particle with zero momentum, what is the relativistic total energy?|mc²|Zero|2mc²|mc²/2|Set p to zero in the energy–momentum relation. The positive root leaves the rest energy.
5|A block rests on a horizontal surface with no horizontal applied forces. What static friction is required?|Zero|Always μₛmg|Always mg|An arbitrarily large force|No other horizontal force needs balancing. Static friction adjusts to zero within its allowed range.
9|A sliding block stops by friction on an isolated rough surface. Where does the lost kinetic energy mainly go?|Internal energy of the contacting bodies|It is destroyed|Gravitational energy on a level surface|Momentum stored as heat with unchanged internal energy|Friction converts organized motion into microscopic motion and deformation. The total energy of the isolated system remains constant.
11|Two carts stick together in a collision with negligible external impulse. Which quantity is necessarily conserved?|Total linear momentum|Total kinetic energy|Each cart’s momentum|Relative speed|Internal impulses cancel in the system sum. Sticking removes relative motion but preserves total momentum.
12|What speed gain does the ideal rocket equation predict when the initial and final masses are equal?|Zero|The exhaust speed|Twice the exhaust speed|Infinite|The mass ratio becomes one. Its logarithm vanishes, so no ideal thrust increment remains.
14|For a wheel rolling without slipping on a stationary floor, what is the instantaneous speed of the contact point relative to the floor?|Zero|The center speed|Twice the center speed|Half the center speed|The rotational velocity at the bottom opposes translation. No slip makes the two magnitudes equal.
15|A skater pulls in both arms with zero external torque. Which quantity remains fixed?|Angular momentum|Angular velocity|Rotational kinetic energy|Moment of inertia|The time derivative of angular momentum equals external torque. Reducing inertia then raises angular speed.
16|Inside an ideal uniform thin spherical shell, what gravitational field does the shell produce?|Zero everywhere inside|Constant nonzero inward field|Inverse-square field from the center|Constant outward field|A concentric Gaussian sphere inside encloses no mass. Spherical symmetry makes a zero net flux imply zero field there.
18|At exactly escape speed in an isolated Newtonian gravitational field, what speed remains at infinity?|Zero|The launch speed|Half the launch speed|Infinite|The threshold trajectory has zero total energy with U at infinity set to zero. At infinity no kinetic energy remains.
19|Along a steady inviscid incompressible horizontal streamline, what happens to pressure where speed rises?|It falls|It rises|It stays fixed|It must reach zero|Height is fixed, so the gravitational term cancels. A larger kinetic term leaves less static pressure in Bernoulli’s sum.
`,
    thermo: `
1|Using work done by the gas as positive, which process raises internal energy with zero heat transfer?|Doing work on the gas|Expansion doing positive work|No work at all|Free expansion with no work|With Q = 0, the first law gives ΔU = −Wᵦᵧ. Compression by an external agent makes Wᵦᵧ negative.
2|What makes an expansion adiabatic?|No heat exchange|Fixed temperature|Fixed pressure|No work performed|Adiabatic describes the absence of heat transfer across the boundary. Work can still change the gas temperature.
3|Why must an ordinary cyclic heat engine reject heat to a colder reservoir?|To export entropy|To create energy|To increase the hot reservoir temperature|To cancel every unit of work|The working substance returns to its initial entropy. Entropy taken from the source must be delivered elsewhere to satisfy the second law.
4|Which quantity is independent of the reversible path between fixed equilibrium states?|Entropy change|Heat transferred|Work performed|Process duration|Entropy is a state function. Integrating δQᵣₑᵥ/T along either reversible path gives the same endpoint difference.
5|Two statistically independent systems have multiplicities Ω₁ and Ω₂. What is their combined multiplicity?|Ω₁Ω₂|Ω₁ + Ω₂|Ω₁ − Ω₂|The larger multiplicity only|Each microstate of one system pairs with every microstate of the other. Counting all pairs gives the product.
7|What microscopic mechanism produces pressure in a dilute ideal gas?|Molecular momentum transfer at walls|Molecular gravitational attraction only|Permanent sticking to walls|The gas having zero kinetic energy|Collisions change molecular momentum. Their average reaction force per wall area is pressure.
8|At the same temperature, which species has the larger root-mean-square speed in an ideal gas mixture?|The lighter species|The heavier species|Both always have the same speed|Neither moves|Mean translational kinetic energy is common at equilibrium. Smaller mass requires a larger mean square speed.
10|Which feature prevents the ultraviolet catastrophe in Planck’s law?|Discrete energy quanta hf|A fixed maximum frequency cutoff|Zero emission at every wavelength|Increasing energy per mode independent of temperature|High-frequency quanta cost more energy than the typical thermal scale. Their occupation is exponentially suppressed.
13|What sets the direction of spontaneous conductive heat flow in an isotropic solid?|The negative temperature gradient|The absolute pressure alone|The positive temperature gradient|The solid’s volume alone|Fourier’s law multiplies the gradient by a negative conductivity factor. Heat flows toward lower temperature.
14|Which heat-transfer mechanism is described by hA(Tₛ − T∞) at a fluid–solid interface?|Convection|Blackbody radiation|Latent heat alone|Electrical heating|The coefficient h summarizes heat transfer at a fluid boundary. Multiplying by area and the surface-to-bulk temperature difference gives convective power.
1|What is the net internal-energy change of the working fluid over a complete cycle?|Zero|Equal to all heat absorbed|Always positive|Always negative|The final state equals the initial state. Internal energy therefore returns to its original value.
2|An ideal gas expands freely into vacuum in an insulated rigid container. What happens to its equilibrium temperature?|It is unchanged|It doubles|It falls to absolute zero|It necessarily decreases|There is no heat transfer or external work. Ideal-gas internal energy depends only on temperature and stays fixed.
3|For a reversible engine, what does efficiency approach as the cold temperature rises to the hot temperature?|Zero|One|One half|Infinity|The reservoir temperature ratio approaches unity. Subtracting it from one eliminates the possible work fraction.
4|What is the entropy change of an isolated system in an ideal reversible process?|Zero|Strictly positive|Strictly negative|Undefined|Isolation removes entropy transfer. Reversibility removes internal entropy production.
6|Which distribution over four accessible states has maximum Gibbs entropy?|Equal probability for all four|One certain state|Equal probability for just two|Equal probability for just three|A uniform distribution maximizes entropy for a fixed number of accessible states. Using all four gives kᴮ ln 4.
9|In which limit does a van der Waals gas most closely approach an ideal gas at fixed positive temperature?|Very low density|Volume approaching the excluded volume|Strong attraction at high density|Near condensation|Large molar volume makes excluded volume relatively small. The attraction correction falls quadratically with density.
11|If absolute temperature doubles, where does the wavelength peak of a blackbody move?|To half the wavelength|To twice the wavelength|To four times the wavelength|It stays fixed|Wien’s law holds λₘₐₓT constant. Twice the temperature needs half the peak wavelength.
12|At zero absolute temperature, what thermal flux is predicted for an ideal blackbody?|Zero|σ|Infinite|A finite value set by its area|Thermal radiant exitance is σT⁴. Its limit at T = 0 is zero.
14|A surface is cooler than the surrounding fluid. What is the sign of the outward convective heat rate for positive h?|Negative|Positive|Zero regardless of temperature|Undefined|The surface-minus-fluid temperature difference is negative. The outward convention therefore gives a negative rate, meaning heat enters.
15|Two facing ideal black surfaces have the same positive temperature. What is the net radiative exchange?|Zero with both still emitting|Zero because neither emits|Twice one surface’s emission|Flow only toward the larger surface|Each surface emits thermal radiation. At equilibrium the exchanged powers balance exactly.
`,
    solid: `
1|Which space naturally represents wavevectors satisfying crystal translation symmetry?|Reciprocal space|Velocity space only|Real-space time histories|Thermodynamic state space|Translation introduces a phase k·R. Reciprocal vectors make that phase an integer multiple of 2π for all lattice translations.
2|In a cubic crystal, which plane family has the greatest spacing at fixed lattice constant?|{100}|{110}|{111}|{200}|The spacing is inversely proportional to the square root of the sum of squared indices. The smallest nonzero sum here is one.
3|Why may an allowed lattice reflection vanish in a crystal with a basis?|Scattered amplitudes from the basis cancel|All atoms stop scattering|The incident wavelength becomes zero|The crystal must melt|The structure factor sums complex scattering amplitudes. Opposite phases of equal contributions give a zero sum.
4|Under a lattice translation, how does a Bloch state of definite k transform?|It acquires a phase factor|Its probability doubles|Its energy always changes|Its amplitude vanishes|The cell-periodic factor repeats under translation. The plane-wave part contributes a phase of unit magnitude.
5|What opens a gap at a free-electron degeneracy near a zone edge?|Coupling by the periodic potential|Removing the lattice entirely|Changing only the origin of coordinates|Choosing a different energy zero|The periodic potential mixes degenerate plane waves. The two standing-wave combinations split in energy.
6|Which property determines effective mass in a one-dimensional band?|Energy curvature with respect to k|Absolute energy zero|Sample thickness alone|Total atom count|Group velocity depends on the first derivative of energy. Its change under force introduces the second derivative and hence the effective mass.
7|What balances carrier diffusion at equilibrium in a p–n junction?|Drift in the built-in field|Persistent net external current|Uniform doping everywhere|Continuous optical pumping|Diffusion leaves ionized dopants in the depletion region. Their field creates an opposing drift current.
10|Which length describes weak magnetic-field decay into a bulk superconductor in London theory?|Penetration depth|Lattice constant by definition|Wire circumference|Optical wavelength in vacuum|The London equation admits an exponentially decaying interior solution. Its e-folding distance defines the penetration depth.
12|Why is the superconducting magnetic flux quantum h/(2e)?|The condensate carriers have charge magnitude 2e|The electron charge halves|Planck’s constant doubles|Only one unpaired electron circles the loop|Condensate phase must be single-valued around a loop. The pair charge sets the quantum h divided by 2e.
19|What characterizes a long-wavelength acoustic mode of a monatomic lattice?|Neighboring atoms move nearly in phase|Every neighboring pair moves exactly oppositely|All atoms remain at rest|Its frequency must diverge at k = 0|The phase difference across one cell is ka. Long wavelength makes that difference small.
3|Two identical scattering amplitudes differ in phase by π. What is their combined intensity?|Zero|Twice one intensity|Four times one intensity|Half one intensity|The two complex amplitudes are negatives of each other. Their sum and its squared magnitude vanish.
6|Near a smooth parabolic band maximum, what is the sign of the electron effective mass along that direction?|Negative|Positive|Always zero|Always undefined|At a parabolic maximum the second derivative of energy is negative. The effective mass has the same sign as its reciprocal.
8|In the ideal Shockley model at zero applied bias, what is the net current?|Zero|The positive saturation current|The negative saturation current|Infinite|Zero bias makes the exponential equal one. Subtracting one cancels the net current.
9|In reverse bias the depletion width grows. What happens to the depletion capacitance at fixed area?|It decreases|It increases|It becomes negative|It stays fixed|The depleted layer behaves like a larger dielectric gap. Its capacitance is inversely proportional to width.
11|Which value is approached by 2Δ(0)/(kᴮT꜀) in weak-coupling isotropic BCS theory?|3.53|1.76|0.50|6.28|The zero-temperature gap is approximately 1.765 kᴮT꜀. Doubling it gives the requested ratio.
13|In a weak applied field, which direction does the magnetization of a simple diamagnet take?|Opposite the field|Parallel to the field|Always perpendicular|Random with no induced component|Diamagnetic susceptibility is negative. Multiplying H by this susceptibility reverses its direction.
14|What does ideal Curie susceptibility approach as temperature becomes very large?|Zero from above|Infinity|A negative constant|One exactly|Curie susceptibility is C/T with positive C. Increasing T suppresses the response.
16|What sign does the one-carrier Hall coefficient have if electrons alone conduct, using Rᴴ = 1/(nq)?|Negative|Positive|Zero at all densities|Undetermined by charge|Density is positive while the electron charge is negative. Their reciprocal product is negative.
20|In an alternating-mass spring chain, what happens to optical-mode frequency at k = 0 for finite positive masses and coupling?|It stays finite and nonzero|It vanishes by translation symmetry|It becomes imaginary|It diverges|In the optical mode the two sublattices move relative to each other. This still stretches springs even at zero wavevector.
21|At temperatures far below the Debye temperature, what happens to the lattice heat capacity when T is halved?|It falls to one eighth|It halves|It doubles|It stays constant|The three-dimensional low-temperature phonon contribution scales as T³. Halving T multiplies it by (1/2)³.
`,
    math: `
1|At a regular point of a scalar field, which direction gives its largest directional derivative?|Along the gradient|Opposite the gradient|Tangent to a level surface|Any unit direction|A directional derivative is a dot product with a unit vector. It is largest when the vectors point the same way.
2|What does the volume integral of divergence measure for a smooth field?|Total outward boundary flux|Boundary circulation|Field magnitude at the center|Area of a level set|Divergence measures local outward flux per volume. Integrating cancels internal contributions and leaves the exterior flux.
3|In Stokes’ theorem, what fixes the positive circulation direction for a given surface normal?|The right-hand rule|The largest field component|The direction of gravity|The surface area|The normal and boundary orientation form a linked pair. Point the right thumb along the normal and curl the fingers around the positive boundary.
4|Which property lets one isolate a Fourier coefficient by integrating against a single basis function?|Orthogonality|Causality|Isotropy|Translation of the coordinate origin|Integrating the product over a full period eliminates the other harmonics. Dividing by the remaining basis norm isolates the coefficient.
5|With transform kernel exp(−ikx), what does a shift f(x − a) do to the transform?|Multiplies by exp(−ika)|Multiplies by exp(ika)|Adds a constant a|Doubles every frequency|Substitute u = x − a in the integral. The kernel splits into exp(−iku) times the constant phase exp(−ika).
6|What does Parseval’s identity preserve for an orthonormal expansion?|Squared norm|Peak value of every coefficient|Number of zero crossings|Sign of every sample|Expand the squared norm as an inner product. Orthogonality removes cross terms and leaves the sum of squared coefficient magnitudes.
7|A Green function for a linear boundary problem gives the response to what source?|A unit point source|An arbitrary unknown boundary displacement|A spatially uniform field only|An infinite constant everywhere|A delta distribution localizes a unit source. The Green function solves the operator equation for that delta with specified boundary conditions.
9|For a causal linear time-invariant system, which input times can contribute to the output at t?|Times at or before t|Only times after t|All future times equally|Only the final time of observation|A causal impulse response vanishes at negative delay. In the convolution this removes inputs later than t.
16|What is the tensor rank of the full contraction AⁱBᵢ of a vector and covector?|Zero|One|Two|Three|The repeated upper and lower index is summed. No free index remains, so the result is a scalar.
18|Which quantity results from applying the Cauchy stress tensor to a unit surface normal?|Traction vector|Total force on any finite surface|Strain energy density|A moment of inertia|Stress gives directional force per unit area. Contracting one tensor index with the normal leaves one free vector index.
1|A unit direction is perpendicular to a nonzero gradient. What is the directional derivative?|Zero|The gradient magnitude|Minus the gradient magnitude|Infinite|The dot product contains cos 90°. Its vanishing means no first-order change along that tangent.
3|If a loop’s orientation reverses with the vector field fixed, what happens to its circulation?|Its sign reverses|It doubles|It is always unchanged|It becomes singular|The oriented line element changes sign. By linearity the integral changes sign too.
10|Which Legendre solution of degree zero is regular at both endpoints and normalized to one at x = 1?|1|x|x²|1 − x²|For degree zero the derivative of (1 − x²)y′ vanishes. Regularity excludes the logarithmic solution, leaving the normalized constant.
11|For an ordinary axisymmetric membrane containing its center, which order-zero Bessel solution is regular at the origin?|J₀|Y₀|H₀ of the first kind|H₀ of the second kind|The Y₀ solution diverges logarithmically at the center. Removing that component leaves J₀.
12|A circular membrane of radius R has radial profile Jₘ(kr) and a fixed rim. Which equation selects k?|Jₘ(kR) = 0|Jₘ(kR) = 1|Jₘ′(kR) = 0|kR must equal m|A fixed rim must have zero displacement. Evaluating the radial profile at r = R gives the zero condition.
14|For distinct eigenvalues of a regular self-adjoint Sturm–Liouville problem, what is the weighted overlap of eigenfunctions?|Zero|One|The sum of eigenvalues|Always infinite|Self-adjointness makes the eigenvalue difference times the overlap vanish. A nonzero difference forces zero overlap.
15|For a zero eigenvalue and nonzero forcing in that mode, what does λₙuₙ = fₙ imply?|No solution for that forcing|A unique zero solution|Any finite coefficient works|A unique normalized solution|The left side is zero for every finite coefficient. It cannot equal a nonzero forcing component.
19|What is the closed integral of a function analytic on and throughout a simple closed contour?|Zero|2πi|The contour length|The area enclosed|Analyticity throughout the interior excludes singularities. Cauchy’s integral theorem makes the closed integral vanish.
20|A positively oriented simple contour encloses exactly one pole of residue 1. What is the integral?|2πi|−2πi|π|Zero|The residue sum is one. Positive orientation multiplies that sum by 2πi.
21|For real k greater than zero, where does exp(ikz) decay as the imaginary part grows in magnitude?|Upper half-plane|Lower half-plane|Both half-planes|Only along the real axis|Writing z = x + iy gives magnitude exp(−ky). Positive y suppresses the exponential when k is positive.
`,
    geo: `
1|What distinguishes the standard Wenner four-electrode line?|Equal adjacent spacings|All electrodes coincide|Only two electrodes are used|The current electrodes touch|The two potential electrodes lie between the current electrodes. Equal successive distances a give the geometric factor 2πa.
2|In a symmetric Schlumberger sounding, which separation is normally increased first to probe greater depths?|Outer current-electrode separation|Only the potential-electrode separation|Vertical burial depth only|Cable diameter|The current electrodes control the broad current pattern. Spreading them samples a greater depth range while the inner pair can remain close.
3|Why does dipole–dipole voltage often become small at large separation for fixed current and uniform ground?|The geometric factor grows rapidly|The source current must reverse|Resistivity always becomes zero|The electrodes become superconductors|Apparent resistivity equals the geometric factor times resistance. Larger factors imply a smaller measured voltage at fixed resistivity and current.
4|Which deformation occurs in a plane P wave in an isotropic solid?|Longitudinal compression and dilation|Transverse shear only|Rigid-body rotation only|No particle motion|P waves displace particles parallel to propagation. Neighboring regions consequently compress and expand.
5|Which elastic property supplies the restoring force for a bulk S wave?|Shear modulus|Bulk modulus alone|Thermal conductivity|Porosity alone|Transverse displacements produce shear strain. Elastic shear stress restores the distorted material.
6|What does a surface-wave phase speed that depends on frequency indicate?|Dispersion|A frequency-independent medium response|Zero attenuation by definition|No propagation|Each frequency travels with phase speed ω/k. A frequency dependence means the phase components advance at different rates.
7|In the infinite-slab gravity model, what combination sets the anomaly magnitude apart from constants?|Absolute density contrast times thickness|Thickness divided by density contrast|Horizontal span only|Depth to the slab alone|Each layer contributes in proportion to its excess mass per area. Summing the layers gives the product of density contrast and thickness in magnitude.
9|Which source property sets the strength of the far field of a small magnetized body in the dipole approximation?|Magnetic dipole moment|Electric charge alone|Surface temperature alone|Topographic elevation alone|At long distances fine source structure becomes unresolved. The leading magnetic dipole term is proportional to its magnetic moment.
10|In isotropic saturated ground, where does Darcy flow point?|Toward lower hydraulic head|Toward higher hydraulic head|Always vertically down|Always along a head contour|Positive hydraulic conductivity multiplies the negative head gradient. The resulting flux points downhill in head.
11|Which property belongs to the pore geometry independently of the flowing Newtonian fluid?|Intrinsic permeability|Hydraulic conductivity|Dynamic viscosity|Fluid density|Intrinsic permeability describes connected pore structure. Fluid density and viscosity enter when converting it into hydraulic conductivity.
1|In an ideal homogeneous isotropic half-space, what happens to apparent resistivity as Wenner spacing grows?|It stays equal to true resistivity|It grows linearly|It falls to zero|It reverses sign|Measured resistance falls inversely with spacing. The geometric factor cancels that dependence for a uniform half-space.
2|With fixed AB in the ideal symmetric Schlumberger formula, what happens to the geometric factor as MN tends to zero?|It diverges|It vanishes|It tends to one|It changes sign|The numerator tends to a finite positive multiple of AB². Dividing by a vanishing positive MN makes the factor diverge.
4|In the fluid limit μ = 0 with bulk modulus K and density ρ positive, what is the P-wave speed?|√(K/ρ)|Zero|√(ρ/K)|Infinite|Removing shear stiffness leaves bulk compression as the restoring effect. Substituting μ = 0 in the longitudinal speed gives √(K/ρ).
5|What happens to a bulk elastic S wave in an ideal fluid with zero shear modulus?|It cannot propagate|It travels at P-wave speed|Its speed diverges|Its speed doubles|A fluid in this limit has no elastic shear restoring force. The transverse speed √(μ/ρ) vanishes.
8|Above a buried positive point mass at fixed depth, where is the downward anomaly largest on a horizontal profile?|Directly above the mass|One depth to either side|At infinite offset|Two depths away|The numerator GMz is fixed. The denominator (x² + z²)³ᐟ² is smallest at x = 0.
10|What steady Darcy flux follows from spatially uniform hydraulic head and finite conductivity?|Zero|Unit flux|Infinite flux|Flux equal to conductivity|Uniform head has zero gradient. Darcy’s law then gives no driven flow.
12|If transmissivity stays fixed and storativity doubles, what happens to hydraulic diffusivity?|It halves|It doubles|It quadruples|It stays fixed|Dividing the groundwater equation by storativity gives diffusivity T/S. Doubling the denominator halves it.
13|In a homogeneous isotropic medium with uniform temperature, what conductive heat flux is present?|Zero|A finite upward flux|A finite downward flux|An infinite flux|Fourier conduction requires a temperature gradient. Uniform temperature removes the driving term.
14|For periodic surface heating at fixed diffusivity, what happens to penetration depth when angular frequency quadruples?|It halves|It doubles|It quadruples|It is unchanged|The decay length is √(2κ/ω). Increasing frequency by four reduces the length by √4.
15|In the limit Pe ≪ 1 on the chosen length scale, which heat transport dominates?|Diffusion|Advection|Both equally|Neither can occur|The Péclet number compares advective transport to diffusion. A small ratio means diffusion wins on that scale.
`,
    comp: `
1|Which slope is used in an explicit Euler step?|The slope at the start of the step|Only the unknown endpoint slope|The exact average over the interval|A random slope|Evaluate the differential equation at the known initial point. Euler extrapolates along that tangent for one step.
2|Which relative weights combine the four classical RK4 slopes?|1, 2, 2, 1|1, 1, 1, 1|1, 3, 3, 1|2, 1, 1, 2|Classical RK4 samples two midpoint slopes. Each receives twice the endpoint weight, with the weighted sum divided by six.
3|What is the one-step amplification factor of explicit Euler for y′ = λy?|1 + hλ|exp(hλ)|1 − hλ|1/(1 − hλ)|Insert λy into the Euler increment. Factoring out y leaves 1 + hλ.
4|For independent samples with finite variance, what does the standard error of their mean quantify?|Sampling spread of the estimated mean|Largest observation|Systematic bias alone|The population mean itself|Averages vary across repeated samples. Their standard deviation is the population standard deviation divided by √N.
5|Which factor corrects sampling from proposal density q instead of target p in ordinary importance sampling?|p/q|q/p|p + q|pq|The proposal supplies a factor q in the expectation integral. Multiplication by p/q replaces it with the desired p.
6|Why does the Metropolis acceptance formula contain a minimum with one?|To bound the acceptance probability|To force every proposal to fail|To normalize the sample mean|To remove all autocorrelation|The target and proposal ratio can exceed one. Such moves are accepted with certainty, so the probability is capped at one.
8|Which observation signals bistability in a driven Duffing oscillator?|Two stable responses at the same drive settings|A unique linear response|Exclusively zero motion|No dependence on initial state|Nonlinear restoring forces can support distinct attractors. Different starting conditions can then settle on different responses under the same drive.
10|What does a positive largest Lyapunov exponent indicate for nearby generic trajectories in a bounded chaotic system?|Initial exponential separation|Guaranteed periodicity|Permanent coincidence|Linear decay only|The exponent measures growth of small perturbations. A positive value amplifies a generic infinitesimal separation before saturation.
13|What does the zero-frequency bin of an unnormalized forward DFT equal?|Sum of the samples|Maximum sample|Sum of squared samples|Last sample only|For bin zero every complex exponential equals one. The transform therefore adds the samples without phase weighting.
18|What does a canonical symplectic map preserve by definition?|The symplectic two-form|Exact energy of every Hamiltonian|All Euclidean distances|Each phase-space coordinate|The Jacobian obeys JᵀΩJ = Ω. This preserves the canonical two-form even if the numerical energy oscillates.
1|For y′ = c constant, what is the explicit Euler truncation error in exact arithmetic?|Zero|Always h|Always h²|Infinite|The exact solution is linear in time. Euler’s tangent coincides with that line for the entire step.
2|In the asymptotic fourth-order regime, how does halving h change global classical RK4 error over fixed time?|Approximately divides it by 16|Divides it by 2|Divides it by 4|Multiplies it by 16|The leading global error is proportional to h⁴. Halving h multiplies this term by 1/16.
3|For y′ = −2y and Euler step h = 1, what happens from a nonzero initial value?|Sign alternates with unchanged magnitude|The sequence vanishes immediately|Magnitude doubles each step|Monotone exponential decay|The multiplier is 1 − 2 = −1. This lies on the stability boundary and reverses sign without damping.
5|What fails when q vanishes on a region contributing positively to the desired integral?|The proposal cannot sample that contribution|The estimator becomes exact|All weights become one|Variance necessarily vanishes|Drawing from q never visits that region. Reweighting visited points cannot restore missing support.
7|What remains when the cubic coefficient vanishes in the unforced undamped Duffing equation with α positive?|A linear harmonic oscillator|A free particle|A driven oscillator|An exponential instability|Setting β = 0 removes the nonlinear term. The remaining equation is ẍ + αx = 0 with positive stiffness.
9|For potential V = −x²/2 + x⁴/4, how is the equilibrium at x = 0 classified?|Unstable maximum|Stable minimum|Flat neutral point|No equilibrium|The first derivative vanishes at zero. The second derivative there is −1, so a small displacement grows away from the maximum.
11|For the logistic map x′ = r x(1 − x), where does x = 1 go on the next step?|0|1|r for every r|1/2|At x = 1 the factor 1 − x vanishes. The next state is zero for any finite r.
14|A 70 Hz sinusoid is sampled at 100 Hz. Which positive baseband frequency aliases it?|30 Hz|70 Hz|100 Hz|170 Hz|The Nyquist frequency is 50 Hz. Folding around it gives 100 − 70 = 30 Hz.
15|At fixed sampling rate, what happens to DFT bin spacing when the record length in samples doubles?|It halves|It doubles|It quadruples|It stays fixed|Bin spacing equals sampling rate divided by sample count. Doubling the count halves that spacing.
17|With zero acceleration, what does position Verlet predict for successive displacements at equal time steps?|They are equal|They double|They alternate in sign|They must vanish|The acceleration term drops out of the recurrence. Rearranging gives xₙ₊₁ − xₙ = xₙ − xₙ₋₁.
`,
    fluids: `
1|Which quantity determines the extra pressure at a point in still water of fixed density under uniform gravity?|Vertical depth below the free surface|Volume of water in the tank|Width of the container|Length of the sloping wall|A vertical column balances its weight against the pressure difference across it. Dividing by area leaves ρgh, independent of vessel shape.
2|An ideal hydraulic lift multiplies the input force by five. How far does the output piston move when the input travels 10 cm?|2 cm|50 cm|10 cm|5 cm|A fivefold force gain requires five times the output piston area relative to the input. Equal displaced volumes reduce the travel to 10/5 = 2 cm.
3|A block floats freely in still water. Which force balances its weight?|The weight of the displaced water acting as buoyancy|The weight of all water in the tank|A downward buoyant force|The horizontal pressure force|Submerged surfaces experience an upward resultant equal to the displaced liquid’s weight. Floating at rest requires that resultant to balance gravity.
4|Which speed belongs in the uniform-density mass flow expression through an opening with a nonuniform velocity profile?|Area-averaged normal velocity|Maximum speed anywhere|Speed parallel to the opening|Speed at its edge alone|Only normal velocity transports fluid through the area. Integrating this component and dividing by area gives the required mean.
5|A steady water junction receives 9 L/s and sends 6 L/s into one of two exits. What is the other discharge?|3 L/s|15 L/s|9 L/s|1.5 L/s|With no storage or leaks, the outlet volume rates sum to the inlet rate. Subtract 6 from 9 to find 3 L/s.
6|Which local condition expresses incompressibility of a differentiable velocity field?|Zero velocity divergence|Zero velocity curl|Uniform velocity everywhere|Zero material acceleration|Divergence measures fractional volume expansion. A material element keeping constant volume must have zero divergence.
7|Why can a jet from a tank accelerate even with atmospheric pressure at both surface and exit?|Gravitational head becomes kinetic head|The atmosphere supplies extra pressure only at the surface|Density must increase|The outlet creates energy|The pressure terms cancel in the streamline energy balance. The drop in elevation supplies the exit kinetic energy.
8|An ideal horizontal Venturi throat has half the inlet area. How does its static pressure compare with the inlet?|Lower|Higher|Equal|Necessarily zero|At fixed flow the speed doubles in the throat. Bernoulli’s equation requires a lower static pressure to supply the larger kinetic term.
9|Which two pressures are compared to infer speed in a low-Mach-number Pitot–static probe?|Stagnation and local static|Two identical stagnation readings|Vapor and atmospheric|Static and vapor|The forward port stops the fluid while the side ports sense static pressure. Subtraction isolates the dynamic pressure ρv²/2.
10|On a plot of Newtonian shear stress against velocity gradient, what does the slope represent?|Dynamic viscosity|Kinematic viscosity|Density|Volume flow rate|Simple shear obeys τ = μ du/dy. Dividing the change in stress by the change in gradient yields μ.
3|A rigid sealed sphere is fully immersed and moved deeper in a uniform incompressible liquid. How does buoyancy change?|It stays constant|It doubles at twice the depth|It drops to zero|It rises with absolute pressure|The pressure rises on all sides but the displaced volume stays fixed. Archimedes’ force depends on that volume and the unchanged liquid density.
6|A steady incompressible planar velocity field has ∂u/∂x = 4 s⁻¹. What must ∂v/∂y equal?|−4 s⁻¹|4 s⁻¹|0 s⁻¹|2 s⁻¹|The two planar derivatives must sum to zero. The y contribution must cancel the positive x derivative.
8|As throat area approaches inlet area at fixed discharge in an ideal horizontal Venturi, what happens to the static pressure difference?|It approaches zero|It tends to infinity|It must become negative|It tends to the inlet dynamic pressure|Continuity makes the two speeds approach equality. Their kinetic energy difference and hence the pressure drop vanish.
11|Which pipe Reynolds number is most consistent with ordinary fully developed laminar water flow?|500|5000|15000|80000|Typical pipe transition starts near Reynolds number 2300. Only 500 lies far below the transition range.
12|At fixed pipe geometry and fixed Darcy friction factor, what happens to friction loss if mean speed doubles?|It quadruples|It doubles|It halves|It stays fixed|The specified friction factor and length ratio remain unchanged. The kinetic pressure factor increases as the square of speed.
13|In fully developed laminar circular-pipe flow, where is the radial derivative of axial speed zero?|On the centerline|At the wall only|Halfway to the wall only|Everywhere|The axial speed is proportional to R² − r². Differentiating gives a slope proportional to −r that vanishes on the axis.
14|Which change halves hydraulic resistance in an ideal Poiseuille tube with all other parameters fixed?|Halving its length|Halving its radius|Doubling its length|Doubling its viscosity|Resistance varies directly with length and viscosity and inversely with the fourth power of radius. Only the shorter tube reduces resistance by exactly half.
15|At terminal settling speed in the Stokes regime, what is the net force on a falling sphere?|Zero|Its weight|The drag force alone|Its weight plus buoyancy magnitudes|Terminal speed means acceleration has vanished. Viscous drag and buoyancy together balance the weight.
16|In steady incompressible flow, which term can still produce material acceleration when velocity varies along a streamline?|Convective acceleration|The local time derivative|A change in parcel density|A uniform pressure with no gradient|Steadiness removes the partial time derivative. A moving parcel still samples spatial changes through (u·∇)u.
17|Both walls of a steady plane Couette flow move together at speed U with no pressure gradient. What is the shear stress?|Zero|μU/H|2μU/H|Infinite|No slip sets equal velocities at the two walls. A uniform profile has zero gradient and therefore zero Newtonian shear stress.
`,
    astro: `
1|What balances gravity inside a nonrotating star in hydrostatic equilibrium?|An outward force from the pressure gradient|Uniform pressure alone|Orbital recession|Neutrino oscillations|Gravity pulls matter inward. Pressure decreasing outward produces the opposing force per volume.
2|Why does the spherical mass equation contain 4πr²?|It is the area of the shell|It is the enclosed volume|It is a gravitational constant|It is the central density|A thin shell has volume equal to surface area times thickness. Multiplying by density gives its contribution to enclosed mass.
3|In dL/dr = 4πr²ρε, what does ε denote?|Net energy generation rate per unit mass|Energy per unit volume|Total luminosity|Mass density|The factor 4πr²ρ dr is shell mass. Multiplying by power per mass gives the power added in the shell.
4|For comoving observers, what increases in proportion to the cosmic scale factor along a photon’s journey?|Photon wavelength|Photon frequency|Photon energy|Speed of light in vacuum|Cosmic expansion stretches the wavelength. The ratio of observed to emitted wavelengths equals the expansion factor.
5|Why can a freely redshifting blackbody spectrum remain Planckian?|All photon frequencies scale by the same factor|Photon speed falls to zero|New hot photons must be added|Only the spectral peak changes|Planck occupation depends on the ratio hf/(kᴮT). Scaling frequency and temperature together preserves this ratio.
7|What property of independent radioactive nuclei produces exponential survival?|Constant decay probability per unit time for each survivor|A fixed number must decay each second|Increasing lifetime with age|A synchronized decay clock|Each surviving nucleus has the same hazard rate. The loss rate is proportional to the remaining population, giving exponential decay.
8|What is the sum of branching fractions for all mutually exclusive decay channels?|One|Zero|The half-life|The number of channels|Partial decay rates add to the total rate. Dividing that sum by the total gives unity.
10|Why is a bound nucleus lighter than its separated constituents at rest?|Energy is released in forming the bound state|Its charge disappears|Its nucleons have no rest mass|Gravity removes all proton mass|The bound system has lower rest energy. Dividing its binding energy by c² gives the mass deficit.
14|Which quark change converts a neutron to a proton in ordinary beta-minus decay?|Down to up|Up to down|Strange to charm|Up to strange|A neutron has quark content udd while a proton has uud. One down quark must become an up quark.
15|Which neutral lepton accompanies the electron in ordinary neutron beta-minus decay?|Electron antineutrino|Electron neutrino|Muon neutrino|Tau neutrino|The emitted electron contributes lepton number +1. An electron antineutrino supplies −1 to keep the initial total zero.
1|For a regular spherical star of finite central density, what does dP/dr approach at its center?|Zero|Negative infinity|Positive infinity|A universal nonzero constant|Near the center enclosed mass scales as r³. Dividing by r² in hydrostatic balance leaves a gradient proportional to r.
3|In a steady spherical shell with no net energy production or absorption, how does luminosity change across the shell?|It remains constant|It halves|It grows as r²|It must vanish|Setting the net source ε to zero gives dL/dr = 0. The same total power crosses each concentric surface.
4|What cosmological redshift corresponds to equal emission and observation scale factors, ignoring local motion and gravity?|0|1|−1|2|The scale-factor ratio equals 1 + z. A ratio of one gives zero redshift.
6|Why can the linear redshift distance estimate be unreliable for a very nearby galaxy?|Peculiar motion may rival the expansion signal|Light stops propagating locally|The galaxy must be outside the universe|Redshift is always exactly zero nearby|The expansion velocity H₀d becomes small at short distances. Local velocity can then dominate the measured line shift.
7|What fraction of a large initial radioactive population is expected to survive three half-lives?|1/8|1/3|3/4|1/6|Each half-life multiplies survival by one half. Three successive factors give (1/2)³.
9|Why does the thin-target rate formula fail for strong attenuation?|Incident flux changes substantially inside the target|Cross sections lose dimensions|All nuclei become identical|The incident flux must be zero|The thin-target sum assigns the same flux to every target center. Attenuation requires integrating the depth-dependent flux instead.
12|Why is the reaction rate divided by two for identical reacting particles in a dilute gas?|To avoid counting each pair twice|To halve each particle’s mass|To change the temperature scale|To double the collision energy|The ordered pairs (i,j) and (j,i) describe one encounter. Dividing by two converts the count to unordered pairs.
16|A spin-½ particle prepared spin-up along z is immediately measured along z again without disturbance. What is the result?|+ℏ/2 with certainty|−ℏ/2 with certainty|Zero with certainty|Equal probabilities for both signs|The prepared state is a z-spin eigenstate. Projecting onto that same axis preserves the eigenvalue with probability one.
17|In two-flavor vacuum oscillations, what is the conversion probability for vanishing mixing angle?|Zero|One|One half|It grows without bound|The oscillating term is multiplied by sin²(2θ). At θ = 0 this amplitude vanishes at every baseline.
18|At exact two-flavor MSW resonance with nonzero vacuum mixing, what happens to the effective mixing amplitude sin²(2θₘ)?|It reaches one|It vanishes|It becomes negative|It diverges|The matter potential cancels the diagonal splitting in the flavor basis. The resulting maximal mixing makes the amplitude unity.
`
  };

  // Each row defines one physical setup for five different tasks in sets 6–10.
  // case | setup | output, first input, second input (name, optional unit, value)
  // | coefficient | input exponents | governing relation. Inputs vary independently.
  const models = {
    em: `
1|A stationary coil links the same linearly changing flux in each turn.|emf magnitude,V|flux change per turn,mWb,6|elapsed time,ms,3|20|1,-1|For 20 turns, ∣EMF∣ = 20 ΔΦ/Δt
2|A rod of length 0.5 m moves perpendicular to its length and to a uniform transverse field. The rod lies along v × B.|motional voltage,V|magnetic field,T,0.4|rod speed,m/s,5|0.5|1,1|ℰ = Bℓv = 0.5 Bv
3|An ideal transformer has 100 primary turns and a sinusoidal input.|secondary rms voltage,V|primary rms voltage,V,12|secondary turn count,,200|0.01|1,1|Vₛ = Vₚ Nₛ/100
5|A uniform electric field rises linearly across a fixed vacuum gap. Use ε₀ = 8.85 × 10⁻¹² F/m.|displacement current,pA|plate area,m²,0.2|electric field ramp rate,V/(m s),50|8.85|1,1|Iᴅ = ε₀ A dE/dt, or 8.85 A dE/dt in pA
7|An isolated positive point charge is in vacuum. Use k = 9 × 10⁹ N m²/C².|electric field magnitude,N/C|source charge,nC,8|radial distance,m,2|9|1,-2|E = kq/r² = 9 q(nC)/r²
9|Observe a short electric dipole on its axis far from the source. Use k = 9 × 10⁹ N m²/C².|axial field magnitude,N/C|dipole moment,nC m,12|observation distance,m,3|18|1,-3|E ≈ 2kp/r³ = 18 p(nC m)/r³
11|An ohmic resistor is connected directly across an ideal DC supply.|current,A|supply voltage,V,24|resistance,Ω,8|1|1,-1|V − IR = 0, so I = V/R
12|An ideal capacitor charges through a single series resistor.|time constant,ms|resistance,kΩ,4|capacitance,μF,5|1|1,1|τ = RC, with kΩ × μF giving ms
13|A vacuum capacitor has broad parallel plates with negligible fringing. Use ε₀ = 8.85 pF/m.|capacitance,pF|overlap area,m²,0.04|plate separation,mm,2|8850|1,-1|C = ε₀ A/d = 8850 A/d(mm) in pF
15|A linear capacitor is charged to a DC voltage.|stored energy,μJ|potential difference,V,6|capacitance,μF,10|0.5|2,1|U = ½ V²C
`,
    waves: `
1|A single slit forms a far-field pattern at small angles.|first-minimum angle,mrad|wavelength,nm,500|slit width,mm,0.2|0.001|1,-1|θ ≈ λ/a = 0.001 λ(nm)/a(mm) in mrad
2|Light hits a transmission grating normally in first order. Consider only propagating orders.|sine of the diffraction angle,,|wavelength,nm,450|groove spacing,μm,4.5|0.001|1,-1|sin θ = λ/d = 0.001 λ(nm)/d(μm)
3|Consider first-order Bragg reflection from parallel planes.|sine of the Bragg angle,,|X-ray wavelength,nm,0.1|plane spacing,nm,0.4|0.5|1,-1|sin θ = λ/(2d)
5|Two narrow slits illuminate a distant screen 2 m away in the small-angle regime.|fringe spacing,mm|wavelength,nm,600|slit separation,mm,0.4|0.002|1,-1|Δy = λL/d = 0.002 λ(nm)/d(mm) in mm
7|Translate one mirror of a Michelson interferometer along the light path. Count fractional cycles too.|fringe shift,cycles|mirror displacement,μm,3|wavelength,nm,500|2000|1,-1|Δm = 2ΔL/λ = 2000 ΔL(μm)/λ(nm)
14|A lightly damped mass on a spring oscillates at nearly its undamped frequency.|natural angular frequency,rad/s|spring constant,N/m,80|mass,kg,0.8|1|0.5,-0.5|ω₀ = √(k/m)
15|A resonance peak has a narrow half-power bandwidth.|quality factor,,|center frequency,Hz,1200|bandwidth,Hz,20|1|1,-1|Q ≈ f₀/Δf
16|An ideal series RLC circuit is driven at current resonance.|resonant angular frequency,rad/s|inductance,H,0.25|capacitance,μF,4|1000|-0.5,-0.5|ω₀ = 1/√(LC) = 1000/√(L C(μF))
17|A uniform stretched string is fixed at both ends.|fundamental frequency,Hz|wave speed,m/s,160|string length,m,2|0.5|1,-1|f₁ = v/(2L)
18|A pipe has one closed and one open end. Neglect end corrections.|third harmonic frequency,Hz|sound speed,m/s,340|pipe length,m,0.75|0.75|1,-1|f₃ = 3v/(4L)
`,
    quantum: `
1|In single-photon photoemission, the frequency is a positive amount above threshold. Use h = 4.14 × 10⁻¹⁵ eV s.|maximum kinetic energy,eV|threshold frequency,THz,500|fractional frequency excess,,0.4|0.00414|1,1|K = h(f − f₀) = 0.00414 f₀(THz) × fractional excess
2|Compare stopping experiments for nonrelativistic charged particles of mass m moving along a retarding field axis.|kinetic energy,aJ|speed,10⁶ m/s,1.2|mass,10⁻³¹ kg,9.11|0.05|2,1|K = mv²/2 = 0.05 v²m in the indicated units
3|A photon scatters from a free stationary massive particle. Set u = 1 − cos θ and measure mass in electron masses.|Compton wavelength shift,pm|angular factor u,,0.6|mass ratio m/mₑ,,2|2.426|1,-1|Δλ = hu/(mc) = 2.426 u/(m/mₑ) pm
4|Use the nonrelativistic Bohr model of a one-electron ion with a heavy nucleus.|binding energy magnitude,eV|nuclear charge number Z,,4|principal quantum number n,,2|13.6|2,-2|B = 13.6 Z²/n² eV
6|An ensemble emits identical photons in independent atomic transitions. Use h = 6.63 × 10⁻³⁴ J s.|total emitted energy,fJ|photon frequency,THz,500|photon count,,10000|6.63e-7|1,1|E = hfN = 6.63 × 10⁻⁷ f(THz) N in fJ
7|Inside a rectangular forbidden region, transmission is approximated by T ≈ exp(−2κa).|attenuation exponent −ln T,,|decay constant,nm⁻¹,5|barrier width,nm,1.5|2|1,1|−ln T ≈ 2κa
9|A tunneling junction follows I(s) = I₀ exp(−2κs) at constant bias within each scan.|logarithmic current drop ln(I₁/I₂),,|tip retraction,nm,0.15|decay constant,nm⁻¹,10|2|1,1|ln(I₁/I₂) = 2 Δs κ
11|An electron occupies a one-dimensional infinite square well. Use h²/(8mₑ) = 0.376 eV nm².|energy,eV|well width,nm,2|state number n,,4|0.376|-2,2|Eₙ = 0.376 n²/L² eV
12|Consider a quantum harmonic oscillator with spring constant k and mass m.|adjacent level spacing divided by ℏ,rad/s|spring constant,N/m,32|mass,kg,2|1|0.5,-0.5|ΔE/ℏ = ω = √(k/m)
13|A packet has uncertainty product ΔxΔp = bℏ/2 with b ≥ 1.|momentum spread in units of ℏ per nm,,|position spread,nm,0.5|factor b,,4|0.5|-1,1|Δp/ℏ = b/(2Δx)
`,
    mechanics: `
4|A particle accelerates in one dimension in an inertial frame.|acceleration,m/s²|net force,N,18|mass,kg,3|1|1,-1|a = F/m
6|A vehicle follows a circular track at constant speed.|centripetal acceleration,m/s²|speed,m/s,12|radius,m,24|1|2,-1|aᵣ = v²/r
7|A cart accelerates from rest under a net force without relativistic effects.|net work,J|final speed,m/s,6|cart mass,kg,4|0.5|2,1|W = ΔK = v²m/2
10|A force pulse has a triangular force–time graph starting and ending at zero.|impulse,N s|peak force,N,80|pulse duration,s,0.4|0.5|1,1|J = Fₚₑₐₖ Δt/2
13|A rigid flywheel rotates about a fixed axis.|angular acceleration,rad/s²|net torque,N m,48|moment of inertia,kg m²,6|1|1,-1|α = τ/I
14|A wheel rolls without slipping on a stationary floor.|center speed,m/s|wheel radius,m,0.3|angular speed,rad/s,20|1|1,1|v = Rω
16|A small test mass lies outside a spherical planet. Use μ = GM.|field magnitude,m/s²|gravitational parameter μ,10¹² m³/s²,400|distance from center,10⁶ m,10|1|1,-2|g = μ/r² in these units
17|A test body orbits a star. Use solar masses, astronomical units and years, neglecting the orbiting mass.|orbital period,yr|semimajor axis,AU,4|stellar mass,solar masses,2|1|1.5,-0.5|P² = a³/M, so P = a^(3/2)/√M
20|A steady incompressible flow passes through an inlet of area 10 cm² and a narrower throat.|throat speed,m/s|inlet speed,m/s,3|throat area,cm²,2|10|1,-1|v₂ = A₁v₁/A₂ = 10 v₁/A₂
21|A Newtonian liquid flows steadily through a circular pipe in the laminar regime. Use π/(8ηL) = 0.1 in SI units.|volume flow,m³/s|pipe radius,m,0.02|pressure drop,Pa,50|0.1|4,1|Q = 0.1 R⁴ Δp
`,
    thermo: `
3|A reversible heat engine operates between two reservoirs. Consider the rejected fraction of incoming heat.|rejected fraction,,|cold temperature,K,200|hot temperature,K,1200|1|1,-1|Q꜀/Qₕ = 1 − η = T꜀/Tₕ
4|A system absorbs heat reversibly at fixed temperature.|entropy gain,J/K|heat absorbed,J,600|temperature,K,300|1|1,-1|ΔS = Qᵣₑᵥ/T
5|A collection has N independent units, each with multiplicity Ω. Let w denote ln Ω.|entropy in units of kᴮ,,|number of units,,100|log multiplicity per unit w,,2|1|1,1|S/kᴮ = ln(Ωᴺ) = Nw
7|One mole of ideal gas is in equilibrium. Use R = 8.314 J/(mol K).|pressure,kPa|temperature,K,300|volume,L,25|8.314|1,-1|p = RT/V = 8.314 T/V(L) in kPa
8|A classical ideal gas has mean-square speed 3RT/M. Use R = 8.314 J/(mol K).|rms speed,m/s|temperature,K,320|molar mass,kg/mol,0.032|4.994196632|0.5,-0.5|vᵣₘₛ = √(3RT/M) ≈ 4.9942 √(T/M)
11|The wavelength peak of a blackbody is measured with a spectrometer. Its reading equals true wavelength times a positive calibration factor c. Use Wien constant 2898 μm K.|indicated peak wavelength,μm|temperature,K,600|factor c,,1.05|2898|-1,1|λᵣₑₐd = 2898 c/T in μm
12|An ideal black surface emits into cold space. Use σ = 5.67 × 10⁻⁸ W/(m² K⁴).|emitted power,W|absolute temperature,K,400|surface area,m²,2|5.67e-8|4,1|P = σT⁴A
13|A homogeneous wall of area 2 m² and conductivity 0.4 W/(m K) conducts heat steadily.|heat rate,W|temperature difference,K,12|wall thickness,m,0.2|0.8|1,-1|P = kA ΔT/L = 0.8 ΔT/L
14|A plate of area 0.5 m² loses heat to cooler air.|convective power,W|heat transfer coefficient,W/(m² K),12|temperature excess,K,30|0.5|1,1|P = hA ΔT = 0.5 h ΔT
15|A small gray surface faces very large black surroundings. Let D = Tₛ⁴ − Tₑ⁴ and take σ = 5.67 × 10⁻⁸ in SI units. The surface area is 1 m².|net radiative loss,W|emissivity,,0.3|fourth-power difference D,10⁸ K⁴,80|5.67|1,1|P = εσAD = 5.67 ε D in these units
`,
    solid: `
1|A one-dimensional lattice has repeat distance a. Use 2π ≈ 6.283.|reciprocal vector magnitude,nm⁻¹|repeat distance,nm,0.4|positive order m,,2|6.283|-1,1|G = 2πm/a
2|In a cubic material, consider planes of the form (h00).|interplanar spacing,nm|lattice constant,nm,0.64|positive Miller index h,,2|1|1,-1|d = a/√(h²) = a/h
3|At a fixed scattering vector, N identical scatterers contribute exactly in phase with positive amplitude f. Use a unit intensity scale.|peak intensity,arb. units|single amplitude f,,3|scatterer count N,,100|1|2,2|I = (Nf)²
5|In the weak periodic potential limit, a film has gap 2V at a zone boundary, with V = sU a positive Fourier amplitude.|energy gap,meV|potential scale U,meV,8|modulation factor s,,0.2|2|1,1|ΔE = 2sU
6|A carrier near a parabolic band minimum has k measured relative to that minimum. Use ℏ²/(2mₑ) = 38.1 meV nm².|energy above minimum,meV|wavevector magnitude,nm⁻¹,0.4|mass ratio m*/mₑ,,0.2|38.1|2,-1|E − Eₘᵢₙ = 38.1 k²/(m*/mₑ)
9|A depletion region has permittivity 104 pF/m. Ignore fringing.|junction capacitance,pF|junction area,mm²,2|depletion width,μm,4|104|1,-1|C = εA/W = 104 A(mm²)/W(μm) in pF
10|A weak field penetrates a London superconductor.|log field attenuation ln(B₀/B),,|depth,nm,120|penetration length,nm,40|1|1,-1|ln(B₀/B) = x/λᴸ
14|An ideal paramagnet follows Curie’s law.|susceptibility,,|Curie constant,K,0.8|temperature,K,320|1|1,-1|χ = C/T
16|A uniform single-carrier slab has fixed carrier density 10²² m⁻³ and charge magnitude 1.6 × 10⁻¹⁹ C.|Hall field magnitude,V/m|current density,A/m²,800|magnetic field,T,0.4|0.000625|1,1|Eᴴ = JB/(n∣q∣) = JB/1600
21|In the low-temperature Debye regime, lattice heat capacity is βT³.|heat capacity,mJ/K|temperature,K,4|coefficient β,mJ/K⁴,0.2|1|3,1|Cᵥ = βT³
`,
    math: `
1|A unit direction makes angle θ with a nonzero gradient. Set u = cos θ positive.|directional derivative,K/m|temperature gradient magnitude,K/m,12|projection factor u,,0.3|1|1,1|DᵤT = ∣∇T∣ cos θ
2|A velocity field has constant positive divergence throughout a closed region.|outward volume flux,m³/s|divergence,s⁻¹,0.8|enclosed volume,m³,20|1|1,1|Flux = ∫ div v dV = (div v)V
3|A circular loop bounds a disk with uniform positive normal vorticity. Use π ≈ 3.142.|circulation,m²/s|disk radius,m,2|normal vorticity,s⁻¹,3|3.142|2,1|Circulation = πR² (curl v)ₙ
4|A real even function is expanded with period 2L. Let I be the positive integral of f(x)cos(nπx/L) from 0 to L for fixed n ≥ 1.|cosine coefficient,arb. units|half-period L,s,4|projection integral I,arb. units s,12|2|-1,1|aₙ = 2I/L
5|A rectangular pulse is positive and constant over its support. Use the unnormalized continuous Fourier transform.|zero-frequency amplitude,V s|pulse height,V,5|pulse width,s,0.2|1|1,1|F(0) = ∫ f(t) dt = height × width
6|An orthonormal expansion has N nonzero coefficients, all of the same positive magnitude c.|squared norm,,|magnitude c,,3|mode count N,,8|1|2,1|∥f∥² = N c² by Parseval
12|A membrane mode has a fixed radial Bessel zero of approximately 2.405.|angular frequency,rad/s|wave speed,m/s,20|membrane radius,m,0.4|2.405|1,-1|ω = vk = 2.405 v/R
15|A linear spectral problem has one selected positive eigenvalue and a positive forcing projection.|solution coefficient,,|forcing coefficient,,24|eigenvalue,,6|1|1,-1|uₙ = fₙ/λₙ
17|In a Euclidean plane, a circular arc has constant polar radius and a positive angular span in radians.|squared arc length,m²|radius,m,4|angular span,rad,0.25|1|2,2|s² = r²(Δθ)² since gθθ = r²
18|Under uniaxial tension along x, a cut has a positive direction cosine nₓ.|x component of traction,MPa|tensile stress,MPa,80|direction cosine nₓ,,0.25|1|1,1|tₓ = σₓₓ nₓ
`,
    geo: `
1|A Wenner array measures homogeneous ground. Use 2π = 6.283.|apparent resistivity,Ω m|electrode spacing,m,5|measured resistance,Ω,8|6.283|1,1|ρₐ = 2πaR
2|A Schlumberger array has fixed MN = 2 m. Let D = (AB/2)² − (MN/2)². Use π = 3.142.|apparent resistivity,Ω m|geometric difference D,m²,24|measured resistance,Ω,4|1.571|1,1|ρₐ = πDR/MN = 1.571 DR
4|An isotropic elastic medium has longitudinal modulus M = K + 4μ/3.|P-wave speed,km/s|longitudinal modulus,GPa,75|density,10³ kg/m³,3|1|0.5,-0.5|vₚ = √(M/ρ) in these units
5|Consider a plane transverse wave in a homogeneous isotropic solid.|S-wave speed,km/s|shear modulus,GPa,24|density,10³ kg/m³,2.5|1|0.5,-0.5|vₛ = √(μ/ρ) in these units
6|Compare phase measurements of monochromatic surface waves on different paths.|phase speed,km/s|angular frequency,rad/s,6|wavenumber,rad/km,2|1|1,-1|vₚₕ = ω/k
7|A wide uniform slab has positive density contrast. Use 2πG ≈ 4.19 × 10⁻¹⁰ in SI units and 1 mGal = 10⁻⁵ m/s².|gravity anomaly,mGal|density contrast,kg/m³,500|slab thickness,m,100|0.0000419|1,1|Δg = 2πGρh = 4.19 × 10⁻⁵ ρh in mGal
8|Measure the vertical anomaly directly above a buried point mass. Use G = 6.67 × 10⁻¹¹ in SI units and 1 mGal = 10⁻⁵ m/s².|vertical anomaly,mGal|buried mass,10⁹ kg,3|depth,m,100|6670|1,-2|Δg = GM/z² = 6670 M/z² in these units
10|Saturated isotropic ground carries steady groundwater flow.|Darcy flux magnitude,mm/s|hydraulic conductivity,mm/s,2|head gradient magnitude,,0.04|1|1,1|∣q∣ = K ∣∇h∣
12|A confined aquifer has constant coefficients.|hydraulic diffusivity,m²/day|transmissivity,m²/day,40|storativity,,0.02|1|1,-1|D = T/S
14|In a uniform half-space, surface temperature varies sinusoidally. Use π = 3.142.|thermal penetration length,m|diffusivity,m²/day,0.08|period,days,360|0.56415301|0.5,0.5|δ = √(κP/π)
`,
    comp: `
1|An explicit Euler step starts with a positive slope.|increment in y,,|step size,s,0.2|initial slope,s⁻¹,3|1|1,1|Δy = h fₙ
2|In a fourth-order asymptotic regime, fixed-interval global error is dominated by a coefficient C times h⁴.|leading absolute error,,|step size h,,0.1|coefficient C,,4|1|4,1|E ≈ C h⁴
3|For y′ = −ay with a positive, use the explicit Euler multiplier g. Consider its decrement from unity.|decrement 1 − g,,|decay rate a,s⁻¹,2|step size,s,0.2|1|1,1|1 − g = ah
4|A Monte Carlo estimator averages independent samples with finite standard deviation.|standard error,,|population standard deviation,,6|sample count N,,400|1|1,-0.5|SE = σ/√N
5|At a single sample, both target and proposal densities are positive in identical units.|importance weight,,|target density,,0.24|proposal density,,0.08|1|1,-1|w = p/q
7|Consider only the cubic restoring term of a Duffing oscillator with positive β.|cubic acceleration magnitude,m/s²|displacement magnitude,m,0.5|coefficient β,m⁻² s⁻²,16|1|3,1|∣a₃∣ = β∣x∣³
9|In a double-well Duffing potential set A = −α positive and β positive.|positive equilibrium coordinate,,|coefficient A,,8|coefficient β,,2|1|0.5,-0.5|x* = √(A/β)
10|A small perturbation grows exponentially at constant positive Lyapunov exponent before saturation.|log separation ratio ln(δ/δ₀),,|Lyapunov exponent,s⁻¹,0.4|elapsed time,s,5|1|1,1|ln(δ/δ₀) = λt
15|A uniformly sampled signal has N samples, with no zero padding.|DFT bin spacing,Hz|sampling frequency,Hz,2400|sample count N,,600|1|1,-1|Δf = fₛ/N
17|Position Verlet advances a particle under constant positive acceleration. Consider the second difference xₙ₊₁ − 2xₙ + xₙ₋₁.|position second difference,m|time step,s,0.1|acceleration,m/s²,8|1|2,1|Δ²x = h²a
`,
    fluids: `
1|A stationary liquid column is subject to g = 9.81 m/s².|gauge pressure,Pa|liquid density,kg/m³,1000|depth,m,3|9.81|1,1|p − p₀ = ρgh
2|An ideal hydraulic lift has input piston area 5 cm² with both pistons at equal height.|output force,N|input force,N,50|output area,cm²,40|0.2|1,1|F₂ = F₁A₂/A₁ = F₁A₂/5 for areas in cm²
3|A submerged object displaces liquid under g = 9.81 m/s².|buoyant force,N|displaced volume,L,4|liquid density,kg/m³,800|0.00981|1,1|Fᵦ = ρgV = 0.00981 V(L)ρ in newtons
4|A uniform stream crosses a 0.02 m² opening normally.|mass flow rate,kg/s|speed,m/s,3|fluid density,kg/m³,900|0.02|1,1|ṁ = ρUA = 0.02 Uρ
9|A correctly aligned Pitot tube samples a low-speed incompressible stream.|dynamic pressure,Pa|stream speed,m/s,10|density,kg/m³,1.2|0.5|2,1|p₀ − p = ρv²/2
11|Water of kinematic viscosity 10⁻⁶ m²/s flows in a circular pipe.|Reynolds number,,|mean speed,m/s,0.1|pipe diameter,m,0.02|1000000|1,1|Re = UD/ν = 10⁶ UD
14|A circular capillary carries fully developed laminar flow at fixed pressure drop and viscosity. Use πΔp/(8μ) = 100 s⁻¹.|volume flow rate,m³/s|tube radius,m,0.002|tube length,m,0.4|100|4,-1|Q = πΔp R⁴/(8μL) = 100 R⁴/L
15|A sphere moves slowly through a viscous liquid of dynamic viscosity 1 Pa s at particle Reynolds number much less than one. Use π ≈ 3.1416.|Stokes drag,N|sphere radius,m,0.001|slip speed,m/s,0.002|18.8496|1,1|Fᴅ = 6πμaU = 18.8496 aU
17|A steady simple shear flow has one stationary plate, no pressure gradient and viscosity 0.05 Pa s.|wall shear stress,Pa|moving plate speed,m/s,0.6|plate gap,m,0.003|0.05|1,-1|τ = μU/H = 0.05 U/H
18|Air with kinematic viscosity 1.5 × 10⁻⁵ m²/s flows over a smooth flat plate in the Blasius regime.|99% thickness,m|downstream distance,m,0.3|free stream speed,m/s,5|0.01936491673|0.5,-0.5|δ₉₉ ≈ 5√(νx/U∞) ≈ 0.019365 √(x/U∞)
`,
    astro: `
1|A shell in hydrostatic balance has fixed enclosed mass parameter Gm = 2 × 10¹⁸ m³/s².|pressure gradient magnitude,Pa/m|radius,10⁹ m,2|density,kg/m³,40|2|-2,1|∣dP/dr∣ = Gmρ/r² = 2ρ/r² in these units
2|Consider a thin spherical stellar shell. Use 4π ≈ 12.57.|mass gradient,10¹⁸ kg/m|radius,10⁹ m,3|local density,kg/m³,5|12.57|2,1|dm/dr = 4πr²ρ
3|A thin shell has positive net energy generation at uniform rate per unit mass.|added luminosity,10²⁰ W|shell mass,10²⁰ kg,6|energy generation per mass,W/kg,8|1|1,1|ΔL = Δm ε
4|A spectral line propagates between comoving galaxies. Let a be the positive emission scale factor with today’s value equal to one.|observed wavelength,nm|emitted wavelength,nm,500|emission scale factor a,,0.4|1|1,-1|λₒᵦₛ = λₑₘ/a
5|Freely streaming blackbody radiation redshifts without distortion. Let R = 1 + z.|earlier radiation temperature,K|present temperature,K,2.73|expansion factor R,,5|1|1,1|T(z) = T₀R
6|A nearby comoving galaxy has small positive redshift. Use c = 300000 km/s and neglect peculiar motion.|distance,Mpc|redshift,,0.007|Hubble constant,km/s/Mpc,70|300000|1,-1|d ≈ cz/H₀
7|A large radioactive population has a constant decay probability per unit time for each nucleus.|initial activity,Bq|decay constant,s⁻¹,0.002|initial population,,60000|1|1,1|A₀ = λN₀
8|A short observation samples a steady source. Count expected events in one decay channel.|channel rate,s⁻¹|total decay rate,s⁻¹,800|branching fraction,,0.2|1|1,1|Rᵢ = R bᵢ
16|A stream of independent spin-½ particles meets an ideal analyzer. Each has the same probability p for spin up.|expected spin-up count,,|spin-up probability p,,0.3|number measured,,400|1|1,1|Mean count = pN
17|In a coherent two-flavor vacuum model with fixed mass splitting, use Δm²/4 = 0.6 in consistent natural units.|oscillation phase,rad|baseline,,8|energy,,4|0.6|1,-1|φ = (Δm²/4)L/E = 0.6 L/E
`
  };

  // Unit checks interleaved with the scaling problems of set 6.
  const dimensions = {
    em: [
      '1|Which combination has the SI dimensions of magnetic flux?|V s|V/s|A s|T/m|Induced emf measures the rate of flux change per turn. Multiply voltage by time to recover the weber.',
      '12|Which unit is equivalent to an ohm multiplied by a farad?|s|s⁻¹|J|A|Resistance has units V/A and capacitance C/V. Their product is C/A, which is a second.'
    ],
    waves: [
      '2|In d sin θ = mλ, which dimensions must the grating spacing d have?|Length|Inverse length|Time|Dimensionless|Sine and order m are dimensionless factors. The spacing must therefore have the same dimensions as wavelength.',
      '15|What are the units of Q when both center frequency and bandwidth are expressed in hertz?|Dimensionless|Hz|Hz²|s|For a narrow peak divide the central frequency by the bandwidth. The same frequency unit cancels between numerator and denominator.'
    ],
    quantum: [
      '1|Which unit must multiply frequency in hertz to give photon energy in joules?|J s|J/s|J m|J/m|Frequency carries inverse seconds. The action unit J s cancels that inverse time to leave energy.',
      '7|In the tunneling factor exp(−2κa) with width a in meters, what unit does κ have?|m⁻¹|m|m²|s⁻¹|An exponential needs a dimensionless argument. The decay constant must cancel the length unit of the barrier width.'
    ],
    mechanics: [
      '10|Which SI combination is equivalent to impulse in N s?|kg m/s|kg m²/s²|kg m/s²|kg m²/s|A newton equals kg m/s². Multiplication by time leaves the unit of linear momentum.',
      '13|What unit must I have in τ = Iα if radians are dimensionless?|kg m²|kg m|kg m²/s|kg/s²|Torque has units kg m²/s². Dividing by angular acceleration in s⁻² leaves mass times length squared.'
    ],
    thermo: [
      '4|What unit follows for the total thermodynamic entropy change from reversible heat transfer?|J/K|J K|W/K|K/J|Heat transfer is measured in joules. Dividing by absolute temperature gives joules per kelvin.',
      '14|In the convection law for power hAΔT, which SI unit belongs to h?|W/(m² K)|W/(m K)|J/K|K/W|Solve for h by dividing power by area and temperature difference. The result is watts per square meter per kelvin.'
    ],
    solid: [
      '1|The scalar product of direct and reciprocal primitive vectors gives 2π for matching indices. What is the SI unit of the reciprocal vector?|m⁻¹|m|m²|kg m/s|The dot product must be dimensionless. Multiplying by a direct vector in meters requires reciprocal meters.',
      '16|For a three-dimensional conductor, which SI unit follows for Rᴴ = 1/(nq)?|m³/C|C/m³|m²/C|C m³|Number density is measured per cubic meter and charge in coulombs. Inverting their product gives cubic meters per coulomb.'
    ],
    math: [
      '1|A scalar potential is measured in volts with Cartesian coordinates in meters. What unit does its directional derivative along a unit vector have?|V/m|V m|V/m²|V|Take a potential difference and divide by spatial distance. Projection onto a unit vector introduces no extra dimensions.',
      '3|A velocity field has units m/s. Which unit does its circulation around a closed path have?|m²/s|m/s²|s⁻¹|m³/s|The line integral multiplies a tangential velocity by a length element. Integrating retains the resulting area per time unit.'
    ],
    geo: [
      '1|A Wenner reading ΔV/I is in ohms. What is the unit of apparent resistivity after the geometric correction?|Ω m|Ω/m|Ω m²|S/m|The geometric factor is 2π times electrode spacing. Multiplication by this length gives ohm meters.',
      '12|Which unit must hydraulic diffusivity have in ∂h/∂t = D∇²h?|m²/s|m/s|s/m²|m³/s|The Laplacian divides the head unit by length squared. The coefficient must restore those two lengths and supply inverse time.'
    ],
    comp: [
      '10|In δ(t) = δ₀ exp(λt) with time measured in seconds, which unit belongs to λ?|s⁻¹|s|s²|m/s|The separation ratio is an exponential with dimensionless argument. Multiplying λ by seconds must cancel the time unit.',
      '15|A record lasts T seconds and contains N equally spaced samples covering N sample intervals. Which expression has dimensions of frequency and gives DFT bin spacing?|1/T|T/N|T|N²|The sample rate is N/T. Dividing by the sample count gives 1/T with units of hertz.'
    ],
    fluids: [
      '7|Which SI unit is common to every term of Bernoulli’s equation when expressed as head?|m|Pa|m/s|N|Divide pressure by specific weight to obtain length. The velocity head v²/(2g) and elevation also have units of length.',
      '10|Which SI unit does dynamic viscosity carry in a Newtonian shear law?|Pa s|m²/s|Pa/s|N m|Shear stress is in pascals and the velocity gradient has units of inverse seconds. Dividing stress by the gradient gives pascal seconds.'
    ],
    astro: [
      '6|In the low-redshift relation cz = H₀d, what are the dimensions of H₀?|Inverse time|Speed|Length|Inverse length|Redshift is dimensionless, so cz is a speed. Dividing by distance cancels length and leaves inverse time.',
      '9|For a thin target, incident flux is measured in particles per square meter per second. Which unit must the microscopic cross section have to yield reactions per second per target nucleus?|m²|m|m⁻²|s⁻¹|Multiply incident flux by the effective area of one target. The area cancels inverse square meters and leaves the event rate.'
    ]
  };

  const rows = text => text.trim().split('\n').map(line=>line.split('|'));
  const superscript = n=>String(n).replace(/[-+0-9]/g,ch=>'⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹'['-+0123456789'.indexOf(ch)]);
  const format = n=>String(Number(n.toPrecision(5))).replace(/e([+-]?\d+)/,(_,exp)=>' × 10'+superscript(Number(exp)));
  const measure = (n,unit) => format(n) + (unit ? ' ' + unit : '');
  function variable(spec) {
    const [name,unit,value] = spec.split(',');
    return {name,unit,value:Number(value),count:/count|number n|number Z|number of units|order m|index h|population$|number measured/.test(name)};
  }
  function power(x,p) {
    if (p === 1) return x;
    if (Number.isInteger(p)) return x + superscript(p);
    if (p === 0.5) return '√(' + x + ')';
    if (p === -0.5) return '1/√(' + x + ')';
    return '(' + x + ')^(' + p + ')';
  }
  function numeric(answer,unit,alternatives) {
    const values = [answer,...alternatives,answer*2,answer/2,answer*4,answer/4];
    return [...new Set(values.filter(Number.isFinite).map(n=>measure(n,unit)))].slice(0,4);
  }

  // Each setup is a power law c x^a y^b in the stated units. Use exact values
  // for the key, rounding only the displayed measures, including distractors.
  function problems(row,i) {
    const [number,setup,out,first,second,factor,exponents,law] = row;
    const result = variable(out);
    const x = variable(first);
    const y = variable(second);
    const [a,b] = exponents.split(',').map(Number);
    const c = Number(factor);
    const value = (u,v)=>c*u**a*v**b;
    const output = value(x.value,y.value);
    const given = v=>v.name + ' = ' + measure(v.value,v.unit);
    const formula = law + '.';
    const question = (prompt,choices,...steps)=>({number,prompt:setup+' '+prompt,choices,steps:[formula,...steps]});

    const scale = x.count ? 2 : [2,0.5,1.5,2,0.5][i%5];
    const ratio = scale**a;
    const scaling = question('Multiply the ' + x.name + ' by ' + scale + ' while holding the ' + y.name +
      ' fixed. What is the new ' + result.name + ' divided by its original value?',
      numeric(ratio,'',[1/ratio,1,scale,1/scale,scale**2]),
      'The fixed factors cancel in the ratio. Only the power ' + a + ' of the ' + x.name + ' matters.',
      'New / original = ' + power(scale,a) + ' ≈ ' + format(ratio) + '.');

    const direct = question('Given ' + given(x) + ' and ' + given(y) + ', which value is closest to the ' + result.name + '?',
      numeric(output,result.unit,[value(x.value,1),value(1,y.value),value(x.value,1/y.value),output*10]),
      'Substitute in the specified units. Evaluate ' + format(c) + ' × ' + power(format(x.value),a) + ' × ' + power(format(y.value),b) + '.',
      'The ' + result.name + ' is approximately ' + measure(output,result.unit) + '.');

    const unknown = i%2 ? y : x;
    const known = i%2 ? x : y;
    const exponent = i%2 ? b : a;
    const fixed = c * known.value**(i%2 ? a : b);
    const target = unknown.value * (unknown.count ? 2 : 0.75);
    const measured = fixed * target**exponent;
    const inverse = question('In another trial, ' + given(known) + ' and the ' + result.name + ' is ' +
      measure(measured,result.unit) + '. Which positive ' + unknown.name + ' best fits the result?',
      numeric(target,unknown.unit,[target**exponent,target**(-1),target*3]),
      'Collect the known factors to obtain ' + format(measured) + ' ≈ ' + format(fixed) + ' × ' + power('('+unknown.name+')',exponent) + '.',
      'Divide by ' + format(fixed) + (exponent===1 ? '' : exponent===-1 ? ' and take the reciprocal' :
        ' and raise the result to the power ' + format(1/exponent)) + '. This gives approximately ' + measure(target,unknown.unit) + '.');

    const sx = x.count ? 2 : [0.5,2,1.5,0.5][i%4];
    const sy = y.count ? 3 : [1.5,0.5,2][i%3];
    const joint = sx**a * sy**b;
    const combined = question('Compare two trials within this regime. The ' + x.name + ' is multiplied by ' +
      sx + ' and the ' + y.name + ' by ' + sy + '. What is the ratio of final to initial ' + result.name + '?',
      numeric(joint,'',[sx**a,sy**b,1/joint,sx*sy,1]),
      'The first change contributes a factor ' + power(sx,a) + ' and the second contributes ' + power(sy,b) + '.',
      'Multiply the factors to get ' + format(sx**a) + ' × ' + format(sy**b) + ' ≈ ' + format(joint) + '.');

    // Discrete labels like quantum numbers are exact, never fractionally perturbed.
    const dx = x.count ? 0 : 1 + i%3;
    const dy = y.count ? 0 : 2 + i%4;
    const independent = i%2 === 0;
    const ax = Math.abs(a)*dx;
    const by = Math.abs(b)*dy;
    const error = independent ? Math.hypot(ax,by) : ax + by;
    const advanced = !dx && !dy ?
      question('An observer uses Z = 4 and n = 3 instead of the actual Z = 4 and n = 2. What is the fractional underestimate of binding energy?',
        ['5/9','4/9','1/3','1/2'],'With Z fixed the predicted to true energy ratio is (2/3)² = 4/9.',
        'Subtract this ratio from unity to obtain a fractional shortfall of 5/9.') :
      question('For ' + x.name + ' and ' + y.name + ' respectively, the ' +
        (independent ? 'independent relative standard uncertainties' : 'maximum relative errors') + ' are ' +
        dx + '% and ' + dy + '%. Treat other factors as exact. To first order, what is the ' +
        (independent ? 'relative standard uncertainty' : 'worst-case relative error') + ' in the ' + result.name + '?',
        numeric(error,'%', [independent ? ax+by : Math.hypot(ax,by),Math.abs(ax-by),dx+dy,Math.hypot(dx,dy)]),
        'Logarithmic differentiation weights the input percentages by the absolute exponents. The contributions are ' +
        absProduct(a,dx) + ' and ' + absProduct(b,dy) + '.',
        (independent ? 'Combine independent standard uncertainties in quadrature. √(' + ax + '² + ' + by + '²)' :
          'For the worst case, add the magnitudes. ' + ax + ' + ' + by) + ' ≈ ' + format(error) + '%.');
    return [scaling,direct,inverse,combined,advanced];
  }
  function absProduct(exponent,percent) {
    return Math.abs(exponent) + ' × ' + percent + '% = ' + Math.abs(exponent)*percent + '%';
  }

  // Use the catalog directly for identification, scope and equation matching.
  // Distractors stay in the same course and come from different concepts.
  function match(items,index,field) {
    const {section,topic} = items[index];
    const {intuition,limit} = section.breakdown;
    const extract = s=>field === 'limit' ? s.breakdown.limit : s[field];
    const choices = [extract(section)];
    const seen = new Set([topic.id]);
    for (let offset = 1; choices.length < 4 && offset < items.length; offset++) {
      const other = items[(index+offset)%items.length];
      if (seen.has(other.topic.id) || choices.includes(extract(other.section))) continue;
      choices.push(extract(other.section));
      seen.add(other.topic.id);
    }
    const question = {number:index+1,choices};
    if (field === 'title') return {...question,
      prompt:'Which physical case best fits this description? '+section.condition,
      steps:[intuition,'Use the model for ' + section.short + '. The corresponding relation is ' + section.equation + '.']};
    if (field === 'limit') return {...question,
      prompt:'For '+section.title+', which modeling condition or caution applies most directly to '+section.equation+'?',
      steps:[section.condition,limit,section.trap]};
    return {...question,prompt:'Which equation describes '+section.title+' in the following regime? '+section.condition,
      steps:[intuition,'Apply ' + section.equation + '.',section.trap]};
  }

  function written([number,prompt,answer,b,c,d,why]) {
    return {number,prompt,choices:[answer,b,c,d],steps:why.split(/(?<=\.) (?=[A-Z])/)};
  }

  function buildCourse(courseId) {
    const topics = catalog.filter(t=>t.domain===courseId);
    const items = caseOrder[courseId].split(' ').map(id=>{
      const topic = topics.find(t=>t.cases.some(s=>s.id===id));
      return {topic,section:topic.cases.find(s=>s.id===id)};
    });
    const ten = fn=>Array.from({length:10},(_,i)=>fn(i));
    const exercises = rows(models[courseId]).map(problems);
    dimensions[courseId].forEach((line,i)=>{
      exercises[2+5*i][0] = written(line.split('|'));
    });
    const drafts = [
      ...ten(i=>match(items,Math.floor(i*items.length/10),'title')),
      ...rows(conceptual[courseId]).map(written),
      ...ten(i=>match(items,items.length-1-i,'limit')),
      ...ten(i=>match(items,(i+1)%items.length,'equation')),
      ...[0,1,2,3,4].flatMap(task=>ten(i=>exercises[(i+task*3)%10][task]))
    ];
    return drafts.map(({number,prompt,choices,steps},i)=>{
      const {topic,section} = items[number-1];
      const moduleNumber = 1 + Math.floor(i/10);
      const id = codes[courseId] + '-' + String(i+1).padStart(3,'0');
      // Deterministic shuffle: answer keys survive reloads and course shuffling.
      let seed = [...id].reduce((n,ch)=>Math.imul(n ^ ch.charCodeAt(0),16777619),2166136261);
      const order = [0,1,2,3];
      for (let j=3;j>0;j--) {
        seed = Math.imul(seed ^ (seed>>>16),0x45d9f3b);
        const k = (seed>>>0)%(j+1);
        [order[k],order[j]] = [order[j],order[k]];
      }
      return {
        id,courseId,moduleNumber,number:i+1,conceptId:topic.id,subCaseId:section.id,
        difficulty:moduleNumber<=3?'Foundational':moduleNumber<=8?'Undergraduate':'Advanced',
        prompt,options:order.map(index=>choices[index]),answerIndex:order.indexOf(0),
        solution:steps.join('\n'),
        abstractRoute:section.breakdown.intuition.split(/(?<=\.) /)[0]+' Explore '+section.title+' in the resource workspace.',
        route:'case/'+topic.id+'/'+section.id
      };
    });
  }
  const courses = Object.fromEntries(Object.keys(codes).map(id=>[id,buildCourse(id)]));
  return {courses,modules};
})();
