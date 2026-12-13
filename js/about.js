'use strict';

// The page, site footer and study exports share one set of destinations.
const curator = {
  name:'Powered by THEABZBRAND | Gabriel Chiazor Unomah — Founder & CEO',
  links:[
    {label:'GitHub', action:'Explore the Code & Other Tools',
      handle:'github.com/TheABZ', url:'https://github.com/TheABZ'},
    {label:'Substack', action:'Read My Essays & Reflections',
      handle:'substack.com/@gabrielunomah', url:'https://substack.com/@gabrielunomah'},
    {label:'LinkedIn', action:'Connect',
      handle:'Gabriel Chiazor Unomah', url:'https://www.linkedin.com/in/gabriel-unomah-56730023a/'},
    {label:'WhatsApp', action:'Direct Study & Course Material Contributions',
      handle:'+2348131010817', url:'https://wa.me/2348131010817'}
  ]
};

function renderAbout(pane,esc,icon) {
  const connections=curator.links.map(({action,label,handle,url})=>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">
      <strong>${esc(action)} — ${esc(label)}</strong>
      <span>${esc(handle)}</span>${icon('arrow-up-right')}
    </a>`).join('');

  pane.innerHTML=`
    <article class="creator" aria-labelledby="creator-name">
      <a class="text-button" href="#/courses">← Course Library</a>
      <header class="creator-hero">
        <div class="creator-intro">
          <div class="creator-kicker">
            <img class="brand-icon" src="assets/abz-brand-logo.png" width="56" height="56" alt="THE A.B.Z. BRAND">
            <span>About &amp; Creator</span>
          </div>
          <h2 id="creator-name" tabindex="-1">Gabriel Chiazor Unomah</h2>
          <p>Bridging the gap between abstract equations and physical intuition.</p>
        </div>
        <div class="creator-art" aria-hidden="true">${PhysicsArt.tile('waves')}</div>
      </header>
      <div class="creator-story">
        <div class="creator-opening">
          <p>Most physics students don't get stuck because they can't handle the algebra. They get stuck at the starting line—trying to figure out which principle applies, how two seemingly different topics connect, or why a specific approximation holds in one case and fails in another.</p>
          <p>I built the Physics Concept Router to solve that exact problem. Instead of acting like a generic answer machine that skips straight to the final number, this tool is designed to guide your reasoning from first principles. You can use it to compare physical cases side-by-side, map out how concepts link across different branches of physics, make structural decisions on how to approach a problem, and walk through worked examples step by step.</p>
        </div>
        <section>
          <h3>Who Built This?</h3>
          <p>Hi, I’m Gabriel Chiazor Unomah (also known online as ABZ).</p>
          <p>I am a Physics graduate from the University of Lagos (UNILAG) with a strong focus on mathematical methods, electrodynamics, classical mechanics, and computational modeling. My academic and research work revolves around turning complex physical systems into clear, testable models—from conducting subsurface geophysical surveys (using 2D electrical resistivity imaging and vertical electrical sounding) to studying signal processing and nonlinear vibration absorbers.</p>
          <p>Before building software tools, I spent over five years in the trenches as a Mathematics and Physics educator. Across roles at WALTERSAM TUTORIALS, IBMATHS TUTORIALS, and various academic outreach programs, I have taught and mentored more than 300 secondary and undergraduate students in calculus, linear algebra, mechanics, and introductory physics.</p>
        </section>
        <section>
          <h3>Why I Created the Router</h3>
          <p>When you spend years answering questions from hundreds of students, you start noticing the exact moments where confusion sets in. Students rarely lack effort; they lack a mental map showing how the pieces fit together.</p>
          <p>Outside of teaching and research, I write essays on Substack, build open-source scientific utilities in Python, and analyze complex dynamical systems. Every project I take on comes back to the same habit: pulling complicated ideas apart until they make simple, honest sense.</p>
          <p>The Physics Concept Router is the digital version of the whiteboard sessions I’ve had with my students—a patient, structured workspace built to help you stop memorizing formulas and start thinking like a physicist.</p>
        </section>
      </div>
      <section class="creator-connect" aria-labelledby="creator-links">
        <h3 id="creator-links">Links &amp; Connect</h3>
        <div>${connections}</div>
      </section>
    </article>`;

  // The one-pixel file reserves the upload path without a broken-image request.
  // Keep the wave illustration when the portrait is absent or cannot be decoded.
  const hero=pane.querySelector('.creator-hero');
  const portrait=new Image();
  portrait.className='creator-portrait';
  portrait.alt='Gabriel Chiazor Unomah';
  portrait.onload=()=>{
    if (portrait.naturalWidth>1 && portrait.naturalHeight>1) hero.append(portrait);
  };
  portrait.src='assets/gabriel.jpg';
}
