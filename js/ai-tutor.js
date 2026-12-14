'use strict';

// Each row supplies a dimensional check and the missing mathematical step
// between the catalog's physical intuition and its governing equation.
window.PhysicsTutor = (() => {
  const notes = new Map(`
far-field-apertures|a, D and λ are lengths in m. The angles in radians have dimension 1.|For the slit the phase span is 2πa sin θ/λ. An integer number of full cycles cancels the amplitude except at order zero. For a disk the first Bessel zero gives 3.832/π ≈ 1.22.
gratings-spectra|d and λ are lengths in m. Order m is dimensionless.|Project the gap d onto the outgoing ray. Adjacent rays reinforce when the path difference d sin θ adds 2πm in phase.
bragg-x-ray-diffraction|d and λ are in m, so their ratio is dimensionless.|The deeper ray travels d sin θ extra on the way in and again on the way out. Set the sum equal to n wavelengths.
fresnel-near-field|a² and λL are both in m², so F has dimension 1.|Expand √(L²+a²) to L+a²/(2L). Multiply the excess by 2π/λ to get the edge phase πF.
double-slit|λL/d is in m²/m = m, a length.|For consecutive bright orders d Δsin θ = λ. Use sin θ ≈ y/L and isolate Δy.
thin-films|nt/λ₀ is dimensionless. Phase is measured in rad.|The round-trip optical path difference is 2nt cos θₜ. Multiply by 2π/λ₀ and add the relative reflection phase.
interferometry|ΔL and λ are in m. Fringe count has dimension 1.|A mirror shift ΔL changes the round trip by 2ΔL. Divide by the distance per cycle λ.
linear-polarizers|Intensity is W/m² = kg s⁻³. The cosine has dimension 1.|Project the field onto the transmission axis to get E₀ cos θ. Intensity scales with squared field.
brewster-angle|Both refractive indices and their ratio have dimension 1.|At zero p reflection the transmitted and reflected rays are perpendicular. Replace sin θₜ by cos θᴮ in Snell’s law and divide.
jones-vectors|Both fields are V/m, so their complex ratio has dimension 1.|Equal amplitudes give a ratio of modulus one. A quarter-cycle phase lag or lead supplies exp(±iπ/2).
reflection|Both angles are in rad, dimension 1.|Matching phase along the surface preserves tangential wave number. Cancel equal wave number magnitudes to equate the sines.
refraction|n and sin θ are dimensionless.|Match tangential wave numbers k₁ sin θ₁ and k₂ sin θ₂. Substitute k = nω/c and cancel ω/c.
critical-angle|Index ratio and sine have dimension 1.|Set the refracted angle to 90° in Snell’s law. Divide through by the incident index.
mechanical-resonance|k/m is (N/m)/kg = s⁻², giving rad/s.|Insert x = A cos ωt into mẍ = −kx. Cancel the displacement amplitude and solve mω² = k.
damped-response|Both frequencies are rad/s, so Q has dimension 1.|Near resonance a weakly damped linear response falls to half power at offsets ±b/(2m). The width b/m divides the central frequency to give Q.
electrical-resonance|H times F gives s², so angular frequency is rad/s.|Balance the inductive and capacitive reactances ωL = 1/(ωC). Multiply by ω and take the positive root.
string-modes|v/L is (m/s)/m = Hz.|Fit n half wavelengths between the fixed nodes. Substitute λ = 2L/n in f = v/λ.
air-columns|v/L is in Hz = s⁻¹.|A node and antinode require an odd number of quarter wavelengths. Solve L = nλ/4 and use f = v/λ.
drum-modes|Bessel zeros are dimensionless and c/R is in s⁻¹.|The fixed rim requires Jₘ(kR)=0. Replace kR by its nth zero and use f = ck/(2π).
acoustic-doppler|All speeds are m/s. Their ratio multiplies a frequency in Hz.|During one period the advancing source shortens crest spacing to (v−vₛ)/f. Divide the receiver’s encounter speed by that spacing.
light-doppler-shift|β = v/c and the ratio of frequencies are dimensionless.|For recession the Lorentz transformation gives a frequency factor γ(1−β). Insert γ and factor 1−β².
mach-cone|The Mach number is a ratio of speeds, dimension 1.|Over time t the disturbance radius is ct while the source moves vt. Divide the opposite side by the hypotenuse.
time-dilation|Both intervals are in s. γ has dimension 1.|Insert Δx = vΔt into c²Δτ² = c²Δt²−Δx². Factor Δt² and take the positive root.
length-and-simultaneity|L is in m and vΔx/c² is in s.|Transform both endpoint events. For simultaneous lab measurements Δt = 0, so Δx′ = γΔx equals the proper length. Transform the time difference separately.
energy-and-momentum|pc and mc² are both in J = kg m² s⁻².|Square E = γmc² and pc = γmvc. Subtract and use γ²(1−v²/c²)=1.
threshold-frequency|h is J s and f is Hz, giving J.|Balance a photon’s energy hf against the work function plus the fastest electron’s kinetic energy. Subtract the work function.
stopping-potential|C times V gives J, an energy.|At cutoff the electric barrier removes all of the fastest electron’s kinetic energy. Equate that loss to charge magnitude times stopping voltage magnitude.
compton-scattering|h/(mₑc) is a length in m.|Conserve energy and momentum. Square the recoil momentum vector and eliminate electron energy using its mass shell to get 1/E′−1/E = (1−cos θ)/(mₑc²). Insert E = hc/λ.
bohr-energy-levels|Energy is in J. One eV equals 1.602176634 × 10⁻¹⁹ J.|Balance Coulomb attraction with mv²/r and impose mvr = nℏ. Then r scales as n²/Z and total energy is half the negative Coulomb potential magnitude.
spectral-series|Rᴴ and 1/λ are in m⁻¹.|Subtract the final bound energy from the initial one. Equate the released energy to hc/λ and divide by hc.
atomic-transitions|Angular momentum quantum numbers are dimensionless. The angular momentum unit ℏ is J s.|An electric dipole is an odd-parity vector. Vector coupling allows a change of at most one in ℓ, parity excludes zero, and the three vector components give the allowed changes in m.
barrier-transmission|κ is m⁻¹. The exponent and probability have dimension 1.|In a constant forbidden region the wave equation gives ψ″ = 2m(V₀−E)ψ/ℏ². Take the decaying exponential and square its amplitude.
alpha-decay|κ dx and the transmission probability have dimension 1.|Split the forbidden region into thin slices. Multiply their exponential amplitude losses, convert the summed exponent to an integral and square.
tunneling-microscopy|I is A and κs is dimensionless.|The vacuum amplitude decays as exp(−κs). At fixed bias and density of states the current follows its squared magnitude.
time-evolution|ℏ is J s, so both sides have units J times those of ψ.|For an energy eigenstate differentiate exp(−iEt/ℏ). Multiplication by iℏ restores E, and linear superposition extends this to the Hamiltonian postulate.
infinite-square-well|ℏ²/(mL²) has energy units J.|Zero wavefunction at both walls fixes k = nπ/L. Insert p = ℏk into p²/(2m).
oscillator-eigenstates|ℏω is J s times s⁻¹ = J.|Factor the Hamiltonian with ladder operators as ℏω(a†a+½). The number operator has nonnegative integer eigenvalues.
position-momentum|m times kg m/s equals J s.|Apply the variance bound to x and p. Substitute their commutator iℏ and take its absolute expectation.
fourier-bandwidth|σₓ is m and σₖ is m⁻¹, so their product has dimension 1.|For the angular wave number convention p = ℏk. Substitute σₚ = ℏσₖ in the position–momentum bound and cancel ℏ.
spin-measurements|Both sides carry the product of the two observable units. Two angular momenta give (J s)².|Apply Cauchy–Schwarz to the two centered operator states. Retain the imaginary part of their inner product, which is the commutator expectation divided by 2i.
changing-magnetic-flux|Wb/s = V = kg m² s⁻³ A⁻¹.|Sum the signed flux through all identical turns. Apply Faraday’s circulation law to the time derivative of the flux linkage, with Lenz’s sign.
motional-emf|T m²/s = V.|The magnetic force per charge is v × B. Integrate along a rod aligned with that force and perpendicular to the velocity and field.
transformer-ratio|Both voltage and turn ratios have dimension 1.|Apply Faraday’s law to both windings sharing the same flux. Divide the induced voltages to cancel the common rate.
divergence-laws|Electric divergence is V/m² and magnetic divergence is T/m.|Convert each closed-surface flux to a volume integral of divergence. Replace enclosed charge by the integral of ρ and compare integrands for arbitrary volumes.
displacement-current|J and ε₀∂E/∂t are A/m². Multiplication by μ₀ gives T/m.|Take the divergence of the proposed current term. Charge conservation gives −∂ρ/∂t, so Gauss’s law supplies the compensating derivative of ε₀E.
electromagnetic-waves|μ₀ε₀ is s²/m². Energy flux S is W/m².|Take the curl of Faraday’s law and use the vacuum Ampère–Maxwell law. Match the wave equation coefficient to 1/c². Energy balance identifies E × H as the flux.
point-charge-fields|k has units N m²/C², giving force in N.|Spherical symmetry spreads the source flux over 4πr². Divide by ε₀ and multiply the radial field by the test charge.
gaussian-surfaces|Electric flux is V m, equal to C divided by F/m.|Integrate ∇·E = ρ/ε₀ over the enclosed volume. Apply the divergence theorem to convert it to a surface flux.
dipole-fields|p is C m. Potential is J/C = V.|Subtract the potentials of equal opposite charges. Expand their inverse distances to first order in separation over range and collect charge times separation.
node-currents|Each current is A = C/s.|Write rate of charge accumulation as inflow minus outflow. Set accumulation to zero and use signed branch currents.
loop-voltages|Every signed change is in V = J/C.|Follow a charge around the loop. With no changing linked flux it returns to the same potential, so the differences telescope to zero.
rc-transients|Ω F = s, so t/RC is dimensionless. Voltage is in V.|Use I = C dV/dt and I = (V∞−V)/R. Separate variables and integrate the voltage difference from its initial value.
parallel-plates|ε is F/m. Multiplying by area over gap gives F.|Gauss’s law gives E = Q/(εA) between the plates. Use V = Ed in C = Q/V.
capacitor-networks|Capacitances add in F. Their reciprocals add in F⁻¹.|For parallel branches add charges at common voltage. For series elements add voltages at common charge. Substitute Q = CV in each sum.
capacitor-energy|Coulomb times volt equals J.|Charge in increments dq against voltage q/C. Integrate q dq/C from zero to Q and substitute Q = CV.
force-balance|N = kg m s⁻².|Start from the momentum law ΣF = dp/dt. Differentiate p = mv with constant mass.
friction-and-inclines|The coefficients have dimension 1. Normal and tangential forces are in N.|Resolve force balance normal to the surface to find N. Use the measured maximum static ratio or sliding ratio of friction to N. These ratios are empirical.
centripetal-acceleration|Speed squared divided by radius gives m/s².|A small turn Δθ changes the velocity vector by magnitude v Δθ. Divide by Δt and use angular speed v/r.
work-energy-theorem|N m = J = kg m² s⁻².|Dot ma with dr = v dt. Integrate m v·dv to obtain the difference in ½mv².
potential-energy|J/m = N.|For a conservative force dU = −F·dr. Hold the other coordinates fixed and divide by dx.
energy-bookkeeping|Work, potential and kinetic energy are all in J.|Split total work into conservative and other contributions. Replace conservative work by −ΔU and move it to the kinetic energy side.
impulse|N s = kg m/s.|Integrate the rate of change of momentum over the force interval. Internal action–reaction pairs cancel for the full system.
collision-types|Momentum is kg m/s and kinetic energy is J.|Integrate the external force during impact. Negligible external impulse leaves total momentum unchanged. Impose equal kinetic energies only for elastic impact.
rocket-equation|The mass ratio is dimensionless and exhaust speed is m/s.|Balance momentum for a mass loss −dm. Integrate dv = −vₑ dm/m between the initial and final masses.
fixed-axis-rotation|Torque is N m and I is kg m², giving α in rad/s².|Multiply each tangential force mrα by its lever arm r. Sum over particles and collect Σmr².
rolling-constraint|Rω has units m/s. Both kinetic terms are in J.|Set the contact point velocity v꜀ₘ−Rω to zero. Split kinetic energy into center motion and rotation about the center.
angular-momentum-balance|L is kg m²/s. Its derivative is N m.|Differentiate r × p about a fixed inertial origin. The v × p term vanishes, leaving r × F summed over external forces.
gravitational-field|GM/r² is m/s². Multiplying by mass and length gives J.|Divide Newton’s force by test mass for field magnitude. Integrate the negative radial force from infinity to r for the potential energy.
kepler-s-third-law|G(M+m) is m³/s². Dividing a³ by this gives s².|For an ellipse use specific angular momentum √[G(M+m)a(1−e²)]. Divide area πa²√(1−e²) by half that angular momentum and square.
escape-speed|GM/r is m²/s².|For marginal escape set the final energy at infinity to zero. Solve ½mv²−GMm/r = 0 for positive speed.
bernoulli-equation|Each term is Pa = kg m⁻¹ s⁻².|Along a streamline integrate dp + ρv dv + ρg dh = 0 at constant density. Collect the three antiderivatives.
venturi-flow|Area times speed gives volume flow in m³/s.|Conserve mass through two sections. Cancel the common density from ρA₁v₁ = ρA₂v₂.
laminar-pipe-flow|Pa m⁴ divided by Pa s times m gives m³/s.|Balance the pressure gradient with viscous stress to obtain u(r)=Δp(R²−r²)/(4ηL). Integrate u times 2πr dr across the pipe.
action-and-variation|Both terms have units of energy per generalized coordinate, N for a length coordinate.|Vary the action with fixed endpoints. Integrate the velocity variation by parts. The coefficient of every interior variation must vanish.
hamiltonian-dynamics|For linear coordinates ∂H/∂p is m/s and ∂H/∂q is N.|Differentiate H = Σp q̇−L. Use p = ∂L/∂q̇ to cancel velocity differentials, then compare the coefficients of dp and dq.
poisson-brackets|Both terms have the units of A per second.|Expand the total derivative by the chain rule in q, p and t. Substitute Hamilton’s equations and group the two phase-space terms.
energy-conservation|Heat, work and internal energy are in J.|Count heat entering the system as a gain and work done by the system as a loss. Equate net transfer to stored energy change.
expansion-paths|Pressure is Pa and volume m³. Use dimensionless ratios p₂/p₁ and V₂/V₁ when taking logarithms.|Set nCᵥ dT = −p dV. Insert the ideal gas law, integrate dT/T = −(γ−1)dV/V, and eliminate T.
carnot-efficiency|Temperatures must be in K. Their ratio and efficiency have dimension 1.|Use η = 1−Q꜀/Qₕ for positive heat magnitudes. The entropy inequality Q꜀/T꜀ ≥ Qₕ/Tₕ gives the bound.
thermodynamic-entropy|Entropy is J/K = kg m² s⁻² K⁻¹.|Connect the states by a reversible path. Sum δQ/T over small steps, then take the continuum limit.
microstate-counting|Ω is a pure count. kᴮ supplies J/K.|Independent multiplicities multiply but entropies add. A logarithm turns the product into a sum and Boltzmann’s constant sets the scale.
ensemble-entropy|Each probability is dimensionless. Entropy is J/K.|Assign each outcome information −ln pᵢ. Average with weights pᵢ and multiply by Boltzmann’s constant.
ideal-gas-law|Pa m³ = J. R has units J/(mol K).|Use pV = Nm⟨v²⟩/3 from momentum transfer. Equipartition gives m⟨v²⟩ = 3kᴮT. Replace N by n times Avogadro’s constant.
speed-distribution|J/kg = m²/s². Take a square root for m/s.|Equate mean translational energy ½m⟨v²⟩ to 3kᴮT/2. Solve for the root of the mean square.
nonideal-gas|a is Pa m⁶/mol² and b is m³/mol. The product on the left is J.|Subtract excluded volume nb from V and correct pressure for pair attractions proportional to squared molar density. Insert these empirical corrections into the ideal law.
planck-spectrum|Spectral radiance is W m⁻² sr⁻¹ Hz⁻¹. hν/kᴮT has dimension 1.|Multiply mode density 8πν²/c³ by mean photon energy per mode hν/(exp(hν/kᴮT)−1). Convert isotropic energy density to radiance with c/(4π).
peak-wavelength|λT has units m K.|Differentiate the wavelength spectrum. With x = hc/(λkᴮT), the maximum solves 5(1−exp(−x)) = x. Use x ≈ 4.965.
total-radiant-flux|σ is W m⁻² K⁻⁴ and exitance is W/m².|Integrate Planck radiance over the outward hemisphere and frequency. Substitution x = hν/(kᴮT) leaves a T⁴ factor. Apply gray emissivity.
thermal-conduction|k is W/(m K). Area times temperature gradient gives m K, producing W.|Start with Fourier’s heat flux −k dT/dx. Insert a linear temperature profile and multiply by area.
convective-cooling|h is W/(m² K), so heat rate is W.|Define the convection coefficient as heat flux per surface-to-fluid temperature difference. Multiply the flux by the uniform area.
radiative-exchange|σA times K⁴ gives W = J/s.|Subtract absorbed enclosure radiation from emitted surface radiation. Use equal gray absorptivity and emissivity.
gradient|A spatial derivative has field units per m. The direction vector is dimensionless.|Set position to r+sû. Differentiate f along s and collect the coordinate derivatives by the chain rule.
divergence-theorem|Both sides have field units times m². One derivative cancels one length factor.|Sum outward flux through tiny boxes. Opposite faces produce component derivatives and internal faces cancel.
stokes-theorem|Both sides have field units times m.|Sum oriented circulation around small surface tiles. Internal edge integrals cancel and circulation per area approaches normal curl.
fourier-coefficients|dt/T has dimension 1. Coefficients share the signal units.|Multiply the Fourier series by the conjugate nth mode and integrate over a period. Orthogonality leaves only T times the selected coefficient.
fourier-integral|ωt is dimensionless. The transform has signal units times s.|Start from the period integral T cₙ. Let T grow while nω₀ approaches the desired frequency, turning the integral into a whole-line projection.
parseval-identity|Both sides have squared signal units times s. dω has units s⁻¹.|Insert the inverse transform into one factor of the signal energy. The other factor integrates to its conjugate spectrum, leaving the inverse normalization.
delta-source|For x in m the one-dimensional delta has units m⁻¹. G has those units divided by the operator units.|Define the response to a unit point source. Apply the linear operator to the Green integral and use the delta sampling property to recover the input.
poisson-green-s-function|1/r has units m⁻¹. Its Laplacian and the three-dimensional delta are m⁻³.|Solve the radial Laplace equation away from zero to obtain A/r. Its normal gradient integrates to −4πA. Set this to one.
causal-convolution|For time in s, G has output units per input unit per s.|Split the input into weighted impulses f(s)ds. Shift each response by s and add only earlier inputs by causality.
legendre-equation|x = cos θ and ℓ are dimensionless.|Set x = cos θ in the axisymmetric angular Laplacian. Expand d[(1−x²)y′]/dx and impose regular endpoint eigenvalues ℓ(ℓ+1).
bessel-equation|x = kr is dimensionless with k in m⁻¹.|Separate the angular mode in the cylindrical Helmholtz equation. Multiply the radial equation by r² and write x = kr.
bessel-zeros|k is m⁻¹ and R is m, so kR has dimension 1.|Select the solution regular at the center. A zero boundary value at R requires Jₘ(kR)=0, fixing kR at a root.
weighted-eigenproblem|With x in m, q and λw have the units of p per m².|Write the self-adjoint operator as a negative flux derivative plus qy. Equate it to the weighted eigenvalue term and impose the endpoint conditions.
weighted-inner-product|The integral has units of weight times both mode units times the coordinate unit.|Multiply each eigenvalue equation by the other real mode and subtract. Integrate and cancel the boundary term. Divide by the nonzero eigenvalue difference.
spectral-inverse|The coefficient uₙ has the units of fₙ divided by the eigenvalue unit.|Expand the unknown in eigenmodes. Project the equation onto mode n to get λₙuₙ = fₙ and divide for nonzero λₙ.
index-contraction|Each summand has the product of the paired component units.|Pair one upper with one lower index. The inverse basis transformations cancel when summed, leaving a scalar.
metric-transformation|Metric components carry squared length per product of coordinate units for a spatial line element.|Insert dxᵃ = (∂xᵃ/∂x′ⁱ)dx′ⁱ into both differentials in ds². Read off the new metric coefficients.
cauchy-stress|The normal is dimensionless. Stress and traction are Pa = N/m².|Resolve an oriented area into projected areas nⱼdA. Sum the forces from the stress columns and divide by dA.
analytic-contour|dz cancels z−z₀ dimensionally, leaving the units of f.|Deform the contour onto a small circle about z₀. Parameterize it so dz/(z−z₀)=i dθ. Shrink the radius and integrate.
residue-theorem|Residues have the same units as f times z.|Deform the path into small positive circles around poles. Only the inverse first power in each Laurent series contributes, giving 2πi times its coefficient.
jordan-semicircle|k has inverse units of z. The exponential has dimension 1.|Write z = x+iy, expand ikz = ikx−ky and take the modulus. The oscillatory factor has unit modulus.
reciprocal-basis|a is m and b is m⁻¹. Their dot product has dimension 1.|Require exp(iG·R)=1 on lattice translations. Choose dual vectors normal to the other primitive directions and normalize the remaining dot product to 2π.
cubic-plane-spacing|Indices are pure numbers. Spacing d and cell edge a are m.|Calculate the cubic reciprocal vector magnitude (2π/a)√(h²+k²+l²). Divide 2π by this magnitude.
structure-factor|G·r is dimensionless. F shares the scattering amplitude units of fⱼ.|Translate each scatterer to its basis position, which adds phase G·rⱼ. Superpose amplitudes before taking the squared modulus.
bloch-form|k is m⁻¹. The plane wave factor has dimension 1, leaving wavefunction units unchanged.|Lattice translations commute with the periodic Hamiltonian. Factor their eigenphase exp(ik·r) from the state to leave a periodic function.
nearly-free-electron-gap|Gap and potential matrix element are energies in J.|At degeneracy diagonalize the two coupled plane waves. Their levels shift by opposite amounts equal to the coupling magnitude. Subtract the levels.
effective-mass|Energy curvature has units J m². Dividing by ℏ² gives kg⁻¹.|Differentiate group velocity (1/ℏ)dE/dk in time. Insert ℏ dk/dt = F and compare acceleration with F/m*.
built-in-voltage|kᴮT/q is J/C = V. Density units cancel inside the logarithm.|Use equilibrium Boltzmann carrier ratios across the junction. Replace the minority density using np = nᵢ², take the logarithm and isolate voltage.
shockley-current|qV and nkᴮT are J. The current scale is A.|Forward bias multiplies the injected minority concentration by a Boltzmann factor. Subtract the equilibrium contribution and allow for the measured ideality factor.
junction-capacitance|F/m times m² divided by m gives F.|An incremental depletion charge dQ changes the voltage by W dQ/(εA). Invert this small-signal slope.
london-screening|x and λᴸ are m. B is T = kg s⁻² A⁻¹.|Solve B″ = B/λᴸ². Reject the growing exponential in a semi-infinite sample and fix the remaining amplitude at the surface.
bcs-gap-ratio|Both Δ and kᴮT꜀ are in J, so the ratio has dimension 1.|Use the weak-coupling BCS result Δ(0) ≈ 1.764 kᴮT꜀. Double the single-particle gap and divide by the thermal scale.
flux-quantum|J s/C = V s = Wb.|Single-valued pair phase requires whole turns of 2π. In a current-free contour equate the magnetic phase 2eΦ/ℏ to 2πn.
diamagnetic-susceptibility|M and H are A/m, so SI volume susceptibility has dimension 1.|Take the linear slope of magnetization versus applied field. Induced response opposing the field makes the slope negative.
curie-susceptibility|For dimensionless volume susceptibility the Curie constant has units K.|Expand the weak-field thermal orientation factor to first order in magnetic energy over kᴮT. Divide magnetization by field and collect constants.
curie-weiss-response|T, θ and the volume Curie constant are in K.|Insert the mean field H+λM into Curie’s law. Collect terms in M and identify θ = Cλ.
hall-coefficient|Dividing V/m by (A/m²) T gives m³/C.|Balance transverse electric and magnetic forces, then eliminate drift velocity using Jₓ = nqvₓ with signed q.
integer-hall-conductance|C²/(J s) = A/V = S.|Each filled spin-resolved channel carries e times the energy window eV divided by h. Sum the channels and divide current by voltage.
fractional-filling|n₂ᴰ and eB/h are both m⁻². Filling is dimensionless.|Count the flux quanta per area as B/(h/e). Divide the carrier density by this orbital degeneracy.
acoustic-dispersion|K/m is s⁻². Angular frequency is rad/s.|Insert a traveling wave into the nearest-neighbor spring equation. Replace 2−2cos(ka) by 4sin²(ka/2) and take the positive root.
optical-zero-wavevector-mode|K times inverse mass is s⁻².|At zero wave number each atom has two neighbors of the other type. Subtract their acceleration equations to obtain a relative spring constant 2K with the reduced mass.
debye-low-temperature-law|Heat capacity is J/K. The cubic coefficient is J/K⁴.|A three-dimensional acoustic density of states scales as ω². Integrating thermal energy gives T⁴ at low temperature. Differentiate with respect to T.
wenner-array|ΔV/I is Ω. Multiplying by spacing gives Ω m.|Superpose the two surface source potentials at equal electrode spacing. The four signed inverse distances combine to 1/a, giving ΔV = ρI/(2πa).
schlumberger-geometry|Squared separations over a separation give K in m. Apparent resistivity is Ω m.|Write current and potential half-spacings as A and b. Combine the two symmetric pairs of inverse distances to get 4b/(A²−b²), then divide 2π by this factor.
dipole-geometry|Array index n is dimensionless. K is in m.|Combine the four signed inverse spacings. The magnitude of 1/n−2/(n+1)+1/(n+2) is 2/[n(n+1)(n+2)]. Restore 1/a and invert with 2π.
p-wave-speed|Pa divided by kg/m³ gives m²/s².|Longitudinal strain samples modulus K+4μ/3. Divide the elastic wave equation by density and identify the coefficient of spatial curvature as speed squared.
s-wave-speed|μ/ρ has units m²/s².|A transverse displacement produces shear stress μ times strain. Its gradient drives acceleration. Divide by density and take the square root.
surface-wave-dispersion|ω is rad/s and k is rad/m, giving m/s.|Hold phase kx−ωt constant. Differentiate in time at fixed frequency and solve for crest speed.
slab-gravity|Gρh gives m/s².|Use a symmetric Gaussian pillbox through the slab. Each of two faces contributes gA to the inward flux, totaling 4πGρhA.
vertical-gravity-anomaly|GMz divided by distance cubed is m/s².|Use distance r = √(x²+z²). Project GM/r² onto the vertical by multiplying by z/r.
dipole-far-field|The moment is A m² and μ₀ is T m/A, giving T.|Take the negative gradient of the dipole scalar potential proportional to (m·r)/r³. The product rule supplies a moment term and a radial term.
darcy-discharge|Head gradient is dimensionless. K and discharge per area are m/s.|Use the empirical linear flow law for a head drop per length. Orient the gradient toward increasing head, so the flow carries a minus sign.
intrinsic-permeability|K in m/s times viscosity in Pa s divided by ρg in Pa/m gives m².|Convert a pressure gradient to a head gradient by dividing by ρg. Equate the two Darcy forms and isolate permeability.
groundwater-diffusion|S has dimension 1. Transmissivity is m²/s. Both sides are m/s.|Balance storage change against negative divergence of depth-integrated flow. Substitute −T∇h for that flow and take constant T outside the derivative.
conductive-heat-flux|W/(m K) times K/m gives W/m².|Apply the local Fourier law along z. Positive conductivity means heat flows down the temperature gradient.
thermal-penetration-length|Diffusivity in m²/s times seconds gives m².|Balance temperature change over time t against κ times temperature change over length squared in the diffusion equation. Solve for the length scale.
thermal-p-clet-number|UL and κ are m²/s. Their ratio has dimension 1.|Estimate advection as UΔT/L and diffusion as κΔT/L². Divide and cancel the temperature scale.
euler-step|For time in s, f has state units per s and h is s.|Taylor expand y(t+h) about t. Keep the constant and first derivative terms and replace the derivative by f.
rk4-step|Each slope has state units per time. Multiplying by h restores state units.|Estimate the integral of the slope using the initial point, two trial midpoints and a trial endpoint. Weight them 1, 2, 2, 1 and divide by six to match the fourth-order expansion.
euler-stability-test|λ has inverse time units. hλ and amplification have dimension 1.|Apply forward Euler to y′ = λy. Factor out yₙ. Repeated steps avoid growth if the multiplier has modulus at most one.
sample-mean|Mean and standard error share the sampled quantity’s units. N is a count.|Add independent variances to obtain Nσ² for the sum. Divide by N² for the mean and take the square root.
importance-weights|Density units cancel in p/q. The weighted mean has the units of f.|Insert q/q into the target integral wherever p contributes. Group q with the integration measure and p/q with the observable.
acceptance-probability|Forward and reverse density products have identical units. The probability is dimensionless.|Write detailed balance for the two proposal directions. Divide reverse by forward probability flux and cap the acceptance probability at one.
cubic-restoring-force|For x in m and t in s, α is s⁻² and β is m⁻² s⁻².|Differentiate potential per unit mass αx²/2+βx⁴/4 and reverse its sign. Equate that force per mass to acceleration.
forced-nonlinear-motion|For displacement in m, δ and ω are s⁻¹ and γ is m/s².|Add linear drag and periodic drive to the cubic oscillator force balance. Divide by mass and move damping and restoring terms to the left.
duffing-equilibria|For displacement in m, α/β is m².|Set velocity and acceleration to zero in the unforced model. Factor x(α+βx²)=0 and keep only real roots.
lyapunov-exponent|The separation ratio is dimensionless. λ is s⁻¹ for time in s.|Approximate small separation growth by dδ/dt = λδ. Integrate dδ/δ over time and exponentiate.
logistic-iteration|Both the normalized population and growth parameter are dimensionless.|Normalize population by capacity. Model next-generation abundance as current fraction times reproduction rate times remaining capacity fraction.
lorenz-equations|Standard Lorenz variables, time and parameters are nondimensional.|Keep a convection amplitude and two temperature modes. Linear driving and decay give the single-variable terms, while mode coupling contributes −xz and xy in the reduced model.
discrete-fourier-transform|The exponent is dimensionless. Unscaled coefficients have sample units.|Project the N samples onto the conjugate kth complex sinusoid. At sample n the phase is 2πkn/N. Sum these products.
nyquist-condition|Both sampling rate and signal frequency are in Hz.|Sampling repeats the spectrum every fₛ. A baseband extends from −fₘₐₓ to fₘₐₓ. Separate adjacent copies by more than this width.
bin-spacing|Sample count is dimensionless. Inverse record duration is Hz.|Write the DFT period T as N/fₛ. Adjacent bins differ by one cycle per period.
symplectic-euler-step|For linear motion h times force is kg m/s, and h times velocity is m.|Split Hamilton’s equations into a potential kick at the old position and a kinetic drift at the new momentum. Apply each over h.
verlet-recurrence|h² times acceleration has units m for a position in m.|Taylor expand the positions one step forward and backward. Add to cancel odd powers and isolate the next position.
symplectic-condition|The map preserves the symplectic form. In physical canonical coordinates each dq dp has action units J s.|Transform two perturbations by the map Jacobian J. Requiring their bilinear pairing to remain unchanged for every pair gives the matrix identity.
stellar-pressure-gradient|Pa/m = N/m³ = kg m⁻² s⁻².|Balance the inward weight of a shell of volume 4πr²dr against its pressure force −4πr²dP. Divide by the shell volume.
enclosed-mass-gradient|r²ρ is kg/m.|Multiply the thin shell volume 4πr²dr by local density. Divide the added mass by dr.
luminosity-gradient|ε is W/kg. Shell mass per length times ε gives W/m.|Multiply energy production per unit mass by shell mass 4πr²ρ dr and divide by shell thickness.
cosmological-redshift|Both wavelength and scale factor ratios have dimension 1.|A comoving wavelength stays fixed, so physical wavelength scales with a. Divide the observed wavelength by the emitted one and use the redshift definition.
redshifted-blackbody|Temperature is K, with a dimensionless redshift factor.|Photon energies redshift inversely with the scale factor. Keep the Planck exponent hν/(kᴮT) unchanged so temperature scales with frequency.
low-redshift-distance|H₀ is inverse time and cz is m/s, giving distance in m for SI inputs.|Linearize the distance–redshift law near the present epoch. Use recession speed H₀d and the first-order relation v ≈ cz.
radioactive-half-life|λ is s⁻¹ and half-life is s.|Separate dN/N = −λ dt and integrate. Set the remaining fraction to one half and take logarithms.
branching-fraction|Every partial rate is s⁻¹, so the fraction has dimension 1.|Independent decay channels add their rates. Divide the probability λᵢdt for one channel by the total decay probability in the same short interval.
microscopic-cross-section|Φ is m⁻² s⁻¹ and σ is m², giving events per second.|Multiply incident flux by the effective area of one target. Sum over the exposed targets in the thin limit.
mass-defect|Mass in kg times c² in m²/s² gives J.|Total the free constituent rest masses and subtract the bound nuclear mass. Convert the missing mass to binding energy.
fission-q-value|Mass difference in kg times c² gives energy in J.|Write energy conservation including rest energy on each side. Rearrange the change of kinetic energy as initial minus final rest energy.
thermal-reaction-rate|Two densities in m⁻³ times a rate coefficient in m³/s give m⁻³ s⁻¹.|Average the product of cross section and relative speed. Multiply by both species densities and halve for identical pairs to remove double counting.
reaction-kinematics|Charge is C and four-momentum components (E/c,p) are kg m/s.|Choose a closed system. Add incoming charges and four-momenta separately. Conservation fixes the outgoing totals, including any unseen products.
beta-decay-flavor|Charges are quoted in units of e = 1.602176634 × 10⁻¹⁹ C. Flavor labels are dimensionless.|A down quark becomes an up quark by emitting a virtual W⁻. Its electron and antineutrino final state balances charge and electron lepton number.
beta-decay-bookkeeping|B and L are dimensionless counts.|Assign signed baryon and lepton numbers to the incoming and outgoing particles. Subtract incoming totals from outgoing totals separately for ordinary beta decay.
spin-observable|Spin carries angular momentum in J s. Pauli matrices are dimensionless.|Rotate the z spin operator into the measurement direction. The Pauli projection squares to identity, so multiplying its eigenvalues ±1 by ℏ/2 gives the measured values.
vacuum-oscillation-probability|Probability has dimension 1. In SI with mass in kg, use Δm²c³L/(4ℏE) for the phase.|Express a flavor state as two mass states. Propagation gives relative phase Δm²L/(2E) in natural units. Project onto the other flavor and square the amplitude.
msw-resonance|In natural units Gꜰ is inverse energy squared and number density is energy cubed. Both sides have energy squared units.|For neutrinos add the electron potential √2Gꜰnₑ to the flavor Hamiltonian. Set the diagonal difference to zero and multiply by 2E.
hydrostatic-pressure|ρgh is kg m⁻¹ s⁻² = Pa.|Balance the pressure forces on a column of area A against its weight ρAgh. Divide by A and add the surface pressure.
hydraulic-lift|Both force-to-area ratios are Pa = N/m².|Pascal’s law transmits a pressure increment Δp to each piston. Write each force as Δp times area and eliminate Δp.
buoyant-force|Density times volume is kg. Multiplication by g gives N.|Replace the immersed volume by an equal volume of resting fluid. Its surrounding pressure forces balance its weight. The same pressure forces act on the body.
mass-flow-rate|kg/m³ times m² times m/s gives kg/s.|Integrate ρu·n over the section. Pull out uniform density and replace the normal velocity integral by area times its mean.
junction-flow|Q is m³/s. A in m² times mean speed in m/s gives the same unit.|Set the rate of mass stored in the junction to zero. Add the outgoing mass flows and cancel the common density.
local-continuity|Both conservation terms are kg m⁻³ s⁻¹ and velocity divergence is s⁻¹.|Balance mass storage against surface outflow. Apply the divergence theorem and shrink the volume. Expand the product to get Dρ/Dt + ρ∇·u = 0.
torricelli-speed|Each head term is m. The square root of gh is m/s.|Apply Bernoulli between a broad free surface and the outlet. Cancel equal pressures and neglect surface speed. Solve v²/(2g) = h.
venturi-discharge|Δp/ρ is m²/s². Multiply its square root by area for m³/s.|Set v₁ = v₂A₂/A₁. Substitute in p₁−p₂ = ρ(v₂²−v₁²)/2. Solve for v₂ and multiply by throat area.
pitot-speed|Pressure in Pa divided by kg/m³ gives m²/s².|Apply Bernoulli at equal height from the moving stream to the stopped fluid. Set the final speed to zero, subtract static pressure and solve for speed.
viscous-shear|du/dy is s⁻¹. Dynamic viscosity in Pa s gives stress in Pa.|A velocity difference du across dy gives a shear rate du/dy. The Newtonian constitutive law assumes proportional stress and defines μ as the slope.
pipe-reynolds-number|UD and ν are m²/s. Re has dimension 1.|Estimate inertia per volume as ρU²/D and viscous force per volume as μU/D². Divide the scales and use ν = μ/ρ.
pipe-friction-loss|The Darcy factor and L/D have dimension 1. Dynamic pressure is Pa.|Balance Δp times cross section with wall shear times wetted area. Then Δp = 4τL/D. Substitute the Darcy definition f = 8τ/(ρU²).
poiseuille-profile|Pressure times length squared over viscosity times length gives m/s.|Balance pressure force on a cylinder against shear at its edge to get du/dr = −Δp r/(2μL). Integrate from the no-slip wall at R to r.
capillary-resistance|Pressure divided by flow has units Pa s/m³.|Integrate the parabolic speed against ring area 2πr dr. This gives Q = πΔp R⁴/(8μL). Divide pressure drop by flow.
stokes-drag|Pa s times m times m/s gives N. Terminal speed is m/s.|Use the creeping-flow sphere result 6πμaU. At terminal speed balance it against (4πa³/3)(ρₛ−ρ𝒻)g and cancel common factors.
navier-stokes-momentum|Every force density is N/m³ = kg m⁻² s⁻².|Apply momentum balance per volume ρDu/Dt = ∇·σ + ρg. Insert Newtonian stress, constant viscosity and zero divergence. Expand the material derivative.
plane-couette-flow|Uy/H is m/s and μU/H is Pa.|With no pressure gradient steady parallel flow gives u″=0. Integrate twice and use u(0)=0 and u(H)=U. Multiply the slope by viscosity.
blasius-thickness|νx/U∞ is m². Thickness is m and Reₓ is dimensionless.|Balance advection U∞²/x against diffusion νU∞/δ². Solve for the square-root scale. The Blasius similarity solution sets the factor near five at 99% speed.
`.trim().split('\n').map(row=>{
    const [id,units,reason] = row.split('|');
    return [id,{units,reason}];
  }));

  // Finish symbolic examples with a concrete substitution where useful.
  const substitutions = {
    'time-evolution':'For a 1 eV gap and ℏ ≈ 6.58 × 10⁻¹⁶ eV s, the sign flips after π × 6.58 × 10⁻¹⁶ s ≈ 2.07 fs.',
    'gaussian-surfaces':'With λ = 1 nC/m and r = 0.10 m, E = 10⁻⁹/(2π × 8.85 × 10⁻¹² × 0.10) ≈ 180 V/m.',
    'action-and-variation':'With m = 2 kg, k = 8 N/m and q = 0.1 m, the acceleration is −8 × 0.1/2 = −0.4 m/s².',
    'hamiltonian-dynamics':'At p = 6 kg m/s and q = 0.1 m with m = 2 kg and k = 8 N/m, q̇ = 3 m/s and ṗ = −0.8 N.',
    'nonideal-gas':'In this dilute limit, 1 mol at 300 K in 0.1 m³ gives p ≈ 8.314 × 300/0.1 = 24,942 Pa.',
    'delta-source':'Set ξ = 2 m. At 1 m the step is 0 and at 3 m it is 1. Integrating the derivative between these points gives 1−0 = 1.',
    'poisson-green-s-function':'In scaled coordinates take q = 8π and r = 2. Then u = −8π/(4π × 2) = −1.',
    'metric-transformation':'At r = 3 m the angular coefficient is 9 m². A 0.1 rad turn at that radius spans 3 × 0.1 = 0.3 m.',
    'reciprocal-basis':'For a = 0.5 nm, the reciprocal vector has magnitude 2π/0.5 ≈ 12.57 nm⁻¹.',
    'effective-mass':'For A = 6.1 × 10⁻³⁹ J m², the mass is (1.055 × 10⁻³⁴)²/(2 × 6.1 × 10⁻³⁹) ≈ 9.12 × 10⁻³¹ kg.',
    'reaction-kinematics':'If one momentum is +3 MeV/c along x, the other is −3 MeV/c, giving zero total momentum.',
    'msw-resonance':'If resonance occurs at a density n for 5 MeV, the density at 10 MeV is (5/10)n = 0.5n.'
  };

  const questions = [
    'Derive the equation step-by-step',
    'When does this formula break down?',
    'Give me a worked numerical example',
    'Compare with other sub-cases',
    'What are the SI units & dimensions?'
  ];
  function answer(topic,section,question) {
    const {intuition,limit,steps} = section.breakdown;
    const {units,reason} = notes.get(section.id);
    const q = question.toLowerCase();
    const equation = section.equation;
    const reply = (heading,steps,check)=>({heading,steps,check});
    if (/compar|versus|\bvs\b|difference between|different from|other case|which (case|model)/.test(q)) {
      const cases = [section,...topic.cases.filter(s=>s!==section)];
      return reply('Choosing the right model',cases.map(s=>s.title+' — '+s.condition+' '+s.equation),
        'Which assumption in the first case rules out the closest alternative?');
    }
    if (/\b(units?|si|dimensions?|dimensional|dimensionality)\b/.test(q)) {
      return reply('SI units and dimensions',[equation,units,
        'Substitute these units before using numbers. Terms that add must have the same dimensions. Arguments of exponentials and trigonometric functions must be dimensionless.'],
        'After cancelling units, what should remain on each side?');
    }
    if (/deriv|proof|prove|step|obtain|where.*from|show how/.test(q)) {
      return reply('Derivation walkthrough',[section.condition,intuition,reason,equation,units],
        'Where in the argument did you use the following restriction? '+limit);
    }
    if (/break|fail|valid|assum|limit|approxim|when|appl(y|ies|ic)|regime|condition/.test(q)) {
      return reply('Where the model works',[section.condition,limit,section.trap],
        'Which assumption would you check first before using '+equation+'?');
    }
    if (/example|numer|calculat|solve|problem|worked|practice|substitut/.test(q)) {
      return reply('Worked example',[equation,...steps,substitutions[section.id],units].filter(Boolean),
        'Can you reproduce the final step starting from the given values?');
    }
    if (/mistake|trap|avoid|pitfall|wrong|error|exam/.test(q)) {
      return reply('Exam check',[section.condition,section.trap,steps.at(-1)],'How would you catch this mistake before substituting values?');
    }
    if (/simulat|experiment|graph|plot|sweep|\blab\b/.test(q)) {
      return reply('Test the model',[equation,section.guide || PhysicsModels.guide(section),limit],
        'Which variable should you hold fixed to isolate the effect?');
    }
    return reply('Physical intuition',[intuition,reason,equation,limit,section.trap],
      'Which part of the mechanism explains the result in this example? '+steps.at(-1));
  }
  return {questions,answer};
})();

// Reuse the CBT syllabus matcher. Each prompt and solution belongs to a
// published bank question, with no remote model or fabricated past papers.
function mountCourseCoach(host,requested,topic,section) {
  const {profile,vaultLevel}=student;
  const {courses,byId,matches}=UnilagVault;
  const level=vaultLevel || (profile?.level==='UTME'?100:0);
  const rank=c=>Number(c.level===level)*2+Number(topic && matches(c,topic,section) || false);
  const ordered=courses.slice().sort((a,b)=>rank(b)-rank(a));
  const selected=byId.has(requested) || requested==='phs-227'?requested:ordered[0].id;
  const options=ordered.map(c=>`<option value="${c.id}">${esc(c.code+' · '+c.title)}</option>`).join('');
  host.innerHTML=`<div class="coach-title"><span class="eyebrow">OFFLINE EXAM COACH</span>
    <h3>Quiz Me on UNILAG Course</h3>
    <p>${profile?esc(profile.name.split(' ')[0])+' · '+profile.level+' · ':''}Choose the principle first, then solve the problem.</p></div>
    <div class="coach-start"><label>UNILAG course<select id="coach-course">${options}
      <option value="phs-227">PHS 227 · Select a 200L topic</option></select></label>
    <button class="button primary" data-begin>Start quiz →</button></div>
    <div class="coach-scope"></div><div class="coach-round"></div>`;
  const find=s=>host.querySelector(s),course=find('select'),scope=find('.coach-scope'),round=find('.coach-round');
  course.value=selected;
  function shuffle(rows) {
    const list=rows.slice();
    for (let i=list.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  let pool,queue,number;
  function reset() {
    round.replaceChildren();
    const custom=course.value==='phs-227';
    const all=cbt.pool(custom?'200L':course.value);
    scope.innerHTML=custom?`<p>PHS 227 has no confirmed Vault syllabus yet. Choose a 200L topic for practice.</p>
      <label>Practice topic<select>${[...new Set(all.map(q=>q.conceptId))].map(id=>`<option value="${id}">${esc(window.PhysicsCatalog.catalog.find(t=>t.id===id).name)}</option>`).join('')}</select></label>`:
      `<p>${all.length} matching practice questions · <a href="#/vault/${course.value}">View Vault course →</a></p>`;
    function choose() {
      pool=custom?all.filter(q=>q.conceptId===scope.querySelector('select').value):all;
      find('[data-begin]').hidden=false;
      find('[data-begin]').disabled=!pool.length;
      round.replaceChildren();
    }
    if (custom) scope.querySelector('select').onchange=choose;
    choose();
  }
  function next() {
    if (!queue.length) {
      round.innerHTML=`<h4>Course practice complete</h4><a href="#/revision/mistakes">Review missed questions →</a>`;
      find('[data-begin]').hidden=false;
      return;
    }
    const q=queue.shift();
    const entry=caseIndex.get(q.conceptId+'/'+q.subCaseId);
    const target=entry.section;
    const alternatives=[...caseIndex.values()].filter(e=>e.topic.domain===entry.topic.domain && e.topic!==entry.topic);
    const choices=shuffle([target,...shuffle(alternatives).slice(0,2).map(e=>e.section)]);
    round.innerHTML=`<p class="eyebrow">QUESTION ${++number} / ${pool.length} · ${esc(q.id)}</p>
      <h4 tabindex="-1">${PhysicsMath.inline(q.prompt)}</h4>
      <section><strong>1 · Which principle or model applies?</strong>
      <div class="answer-list">${choices.map((c,i)=>`<button data-principle="${i}" class="quiz-option">${esc(c.short)}</button>`).join('')}</div>
      <p role="status"></p></section><section hidden><strong>2 · Choose your answer</strong>
      <div class="answer-list">${q.options.map((v,i)=>`<button class="quiz-option" data-response="${i}"><b>${'ABCD'[i]}</b><span>${PhysicsMath.inline(v)}</span></button>`).join('')}</div>
      <p role="status"></p></section><div class="coach-feedback"></div>`;
    round.querySelector('h4').focus();
    let stage=1,recorded=false;
    round.onclick=e=>{
      const b=e.target.closest('button');
      if (!b || b.disabled) return;
      if (b.hasAttribute('data-next')) return next();
      if (stage===3 || (stage===1)!==b.hasAttribute('data-principle')) return;
      const group=b.closest('section'),message=group.querySelector('p');
      const right=stage===1?choices[b.dataset.principle]===target:+b.dataset.response===q.answerIndex;
      b.disabled=true;
      b.classList.add(right?'correct':'incorrect');
      // Log the first miss immediately, even if the student leaves mid-dialog.
      if (!recorded && (!right || stage===2)) {
        study.record(q,right);
        recorded=true;
      }
      if (!right) {
        const hint=stage===1?target.condition:target.trap;
        message.innerHTML='Hint · '+PhysicsMath.inline(hint)+' Try again. Saved to Smart Revision.';
        return;
      }
      group.querySelectorAll('button').forEach(btn=>btn.disabled=true);
      stage++;
      if (stage===2) {
        message.innerHTML='Correct. '+PhysicsMath.inline(target.breakdown.intuition);
        group.nextElementSibling.hidden=false;
        group.nextElementSibling.querySelector('button').focus();
        return;
      }
      message.textContent='Correct!';
      find('.coach-feedback').innerHTML=`<div class="worked"><h4>Worked solution</h4>
        <div class="equation">${PhysicsMath.display(target.equation)}</div>
        <p class="explain">${PhysicsMath.inline(q.solution)}</p></div><div class="actions">
        <button class="button primary" data-next>Next question →</button>
        <a class="text-button" href="#/${casePath(entry.topic,target)}">Open lesson</a>
        <a class="text-button" href="#/revision/mistakes">Smart Revision</a></div>`;
      find('[data-next]').focus();
    };
  }
  find('[data-begin]').onclick=()=>{
    // Start with application questions, keeping every matched item reachable.
    const priority=q=>profile?.level==='UTME'?q.difficulty==='Foundational':q.moduleNumber>=6;
    queue=shuffle(pool).sort((a,b)=>Number(priority(b))-Number(priority(a)));
    number=0;
    find('[data-begin]').hidden=true;
    next();
  };
  course.onchange=reset;
  reset();
}
