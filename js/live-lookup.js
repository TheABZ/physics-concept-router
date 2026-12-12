'use strict';

window.PhysicsLookup = (() => {
  function secureUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }

  const relatedSources = query => {
    const encoded = encodeURIComponent(query);
    return [
      {kind:'video', title:'Lectures on ' + query, source:'YouTube · MIT OpenCourseWare search', author:'MIT OpenCourseWare',
        tag:'Full University Lecture', url:'https://www.youtube.com/results?search_query=' + encodeURIComponent(query + ' MIT OpenCourseWare physics lecture'), level:['foundation','undergraduate']},
      {kind:'book', title:'Browse the Feynman Lectures', source:'Caltech · Feynman Lectures', author:'Caltech',
        tag:'Free Textbook', url:'https://www.feynmanlectures.caltech.edu/', level:'undergraduate'},
      {kind:'paper', title:'Search physics preprints', source:'arXiv', author:'arXiv',
        tag:'Open Preprint Search', url:'https://arxiv.org/search/?query=' + encoded + '&searchtype=all', level:'research'},
      {kind:'sim', title:'Find related PhET simulations', source:'PhET Interactive Simulations', author:'PhET Interactive Simulations',
        tag:'Simulation Search', url:'https://www.google.com/search?q=' + encodeURIComponent('site:phet.colorado.edu/en/simulations ' + query), level:['foundation','undergraduate']}
    ].map(resource => ({...resource, search:true, citation:resource.author + '. ' + resource.title + ' [Search].'}));
  };
  function paperFromWork(work) {
    if (!work || typeof work !== 'object') return null;
    const location = work.best_oa_location || work.primary_location || {};
    const url = secureUrl(location.pdf_url) || secureUrl(work.open_access?.oa_url) || secureUrl(location.landing_page_url) || secureUrl(work.id);
    if (typeof work.display_name !== 'string' || !url) return null;
    const authors = (Array.isArray(work.authorships) ? work.authorships : []).map(entry => entry?.author?.display_name).filter(Boolean);
    const author = authors.slice(0,5).join(', ') + (authors.length > 5 ? ', et al.' : '') || 'OpenAlex';
    const year = Number.isInteger(work.publication_year) ? work.publication_year : '';
    const journal = location.source?.display_name || work.primary_location?.source?.display_name || 'OpenAlex';
    return {kind:'paper', title:work.display_name, author, source:journal + (year ? ' · ' + year : ''), journal, year,
      tag:'Open-Access Paper', level:'research', url,
      citation:author + (year ? ' (' + year + '). ' : '. ') + work.display_name + '. ' + journal + '.'};
  }

  async function findPapers(query,{signal}) {
    const url = new URL('https://api.openalex.org/works');
    url.search = new URLSearchParams({
      search:query, filter:'concepts.id:C121332964,is_oa:true', 'per-page':'5',
      select:'id,display_name,publication_year,authorships,primary_location,best_oa_location,open_access'
    });
    const response = await fetch(url,{signal,credentials:'omit'});
    if ([401,403,429].includes(response.status)) return {status:'limited',papers:[]};
    if (!response.ok) return {status:'unavailable',papers:[]};
    const payload = await response.json();
    const papers = Array.isArray(payload?.results) ? payload.results.map(paperFromWork).filter(Boolean).slice(0,5) : [];
    return {status:'done',papers};
  }

  return {relatedSources,findPapers};
})();
