'use strict';

// Plain text only. Building or copying a prompt never contacts a tutor service.
window.PhysicsPrompts = (() => {
  const modes = [
    {id:'derive',label:'First-Principles Derivation',icon:'formula'},
    {id:'drill',label:'Exam & Problem Drill (Easy → Hard)',icon:'quiz'},
    {id:'compare',label:'Physical Intuition & Comparison',icon:'compare'},
    {id:'lab',label:'Lab / Simulation Exploration Guide',icon:'sim'}
  ];

  function context(topic,section,include,instructions='') {
    const book = section.resources.find(resource=>resource.kind==='book');
    const lines = [
      [PhysicsCatalog.domains[topic.domain],topic.name,section.title].join(' → '),
      ...(instructions ? ['',instructions,''] : []),
      'Physical intuition — '+section.breakdown.intuition,
      'Common trap — '+section.trap
    ];
    if (include) {
      lines.push('Governing equation — '+section.equation,
        'When it applies — '+section.condition,
        'Assumptions and limits — '+section.breakdown.limit,
        'Textbook — '+book.citation+(book.citation.includes(book.title)?'':' '+book.title+'.')+' '+book.url);
    }
    return lines.join('\n');
  }

  function task(topic,section,mode,include) {
    switch (mode) {
      case 'derive':
        return [
          'Derive the governing equation for this exact case from fundamental conservation laws, definitions or postulates. Identify any empirical input explicitly.',
          'Define each symbol and its units. State the geometry, initial and boundary conditions, sign conventions and every approximation before using them.',
          'Show the intermediate algebra and explain the physics of each step. Finish with a dimensional check, a limiting-case test and an explanation of how to avoid the trap.'
        ];
      case 'drill':
        return [
          'Write exactly three exam-grade numerical or symbolic problems for this case in increasing difficulty.',
          '1. Foundational — identify the regime and compute one unknown.',
          '2. Undergraduate Core — combine constraints or solve an inverse problem.',
          '3. Challenging — test a limiting case or the breakdown of an assumption.',
          'Give all necessary data and units. Present all questions first, then step-by-step solutions with reasoning, substitutions, unit checks and a short marking scheme. Explain how the stated trap would produce a wrong answer.'
        ];
      case 'compare': {
        const siblings = topic.cases.filter(other=>other.id!==section.id);
        return [
          'Start with a plain-language mental picture of the mechanism before introducing any formalism. Predict what changes when one key parameter increases.',
          'Compare the selected case with each of these sibling cases in the same concept.',
          ...siblings.map(other=>'• '+other.title+(include?' — '+other.condition:'')),
          'Make a decision table showing when to use each case, how the assumptions differ and how to spot a misleading cue. Give one engineering application and one research example.'
        ];
      }
      case 'lab': {
        const sim = section.resources.find(resource=>resource.kind==='sim');
        return [
          'Design a lab or simulation exploration for this case. Separate ideal predictions from observations and identify any limitations of the model.',
          sim ? 'Suggested simulation — '+sim.title+' '+sim.url : 'Use the built-in interactive equation plot for this case.',
          'Starting observation — '+(section.guide || PhysicsModels.guide(section)),
          'Specify the independent variable, controlled quantities and measured response. Give a reproducible parameter sweep with units and a results table to fill in.',
          'Predict the graph axes, shape, slope or asymptotes and limiting regimes. Explain how to check the prediction, estimate uncertainty and diagnose the stated trap. Label any sample data as hypothetical.'
        ];
      }
      default: throw new RangeError('Unknown prompt mode');
    }
  }

  function build(topic,section,mode='derive',include=true) {
    const instructions = task(topic,section,mode,include).join('\n');
    return 'Act as my physics tutor for this sub-case.\n'+context(topic,section,include,instructions);
  }

  function session(entries) {
    return [
      'Act as my physics tutor for one study session covering the following '+(entries.length===1?'pinned sub-case.':entries.length+' pinned sub-cases.'),
      'Build a learning sequence that respects prerequisites. For each case explain the intuition, derive the main relation, state the limits, flag the common trap and give a worked example with units.',
      ...entries.map(({topic,section},i)=>(i+1)+'. '+context(topic,section,true)),
      'Compare related cases and explain when to choose each model. Finish with a mixed self-check covering every case and a separate worked answer key.'
    ].join('\n\n');
  }
  return {modes,build,session};
})();
