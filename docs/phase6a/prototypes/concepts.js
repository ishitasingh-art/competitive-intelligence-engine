/* global document, innerWidth, fetch */
/* Isolated design study; intentionally independent of the production application. */
(() => {
  const root = document.body;
  const mode = root.dataset.concept;
  if (!mode) return;
  const $ = (id) => document.getElementById(id);
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const set = (id, value) => {
    if ($(id)) $(id).textContent = value;
  };
  const notice = (text) => {
    $('announcement').textContent = text;
  };
  let project,
    selected,
    chapter = 0,
    returnFocus;
  const citations = (ids) =>
    ids
      .map(
        (id) =>
          `<button class="citation" data-source="${escape(id)}" aria-label="Inspect source ${escape(id)}">${escape(id)} →</button>`,
      )
      .join('');
  const sourceGroups = (id, ids) => {
    if ($(id)) $(id).innerHTML = citations(ids);
  };
  function showEvidence(id) {
    const source = project.evidence.find((e) => e.id === id);
    if (!source) return;
    returnFocus = document.activeElement;
    const company = project.competitors.find((c) => c.id === source.competitorId);
    const uses = [
      ...(project.overviewInsights || []),
      ...project.opportunities,
      ...project.recommendations,
    ].filter((x) => x.evidenceIds.includes(id));
    $('evidence').innerHTML =
      `<header><span class="eyebrow">CONTEXTUAL EVIDENCE / ${escape(source.id)}</span><button data-action="close-evidence" aria-label="Close evidence">Close ×</button></header><h2 id="evidence-title">${escape(source.title)}</h2><p class="trust">Vendor-described · Not human-verified</p><dl><dt>Company</dt><dd>${escape(company.name)}</dd><dt>Retrieved</dt><dd>${escape(source.researchDate)}</dd><dt>Publication date</dt><dd>${escape(source.publishedDate || 'Not supplied')}</dd></dl><h3>Exact stored excerpt</h3><blockquote>${escape(source.excerpt)}</blockquote><h3>Limitations</h3><p>${escape(source.note)}</p><h3>Linked findings and proposals</h3><ul>${uses.map((x) => `<li>${escape(x.title)}</li>`).join('')}</ul><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">Open original source in a new tab ↗</a><p class="small">This is the unchanged dated fixture. A citation does not prove the interpretation is correct.</p>`;
    if (!$('evidence').open) {
      if (innerWidth < 800) $('evidence').showModal();
      else {
        $('evidence').show();
        root.classList.add('show-evidence');
      }
    }
    $('evidence').querySelector('button').focus();
  }
  function closeEvidence() {
    $('evidence').close();
    root.classList.remove('show-evidence');
    if (returnFocus?.isConnected) returnFocus.focus();
  }
  function companyStories() {
    if (!$('company-stories')) return;
    $('company-stories').innerHTML = project.competitors
      .map(
        (c) =>
          `<article><span class="eyebrow">${escape(c.archetype)}</span><h3>${escape(c.name)}</h3><blockquote>“${escape(c.headline)}”</blockquote><div class="source-links">${citations(c.evidenceIds)}</div></article>`,
      )
      .join('');
  }
  function opportunities() {
    if (!$('opportunity-stories')) return;
    $('opportunity-stories').innerHTML = project.opportunities
      .map(
        (o, i) =>
          `<article class="opportunity"><span class="ordinal" aria-hidden="true">0${i + 1}</span><div><span class="eyebrow">HYPOTHESIS / ${escape(o.confidence)} CONFIDENCE</span><h3>${escape(o.title)}</h3><p>${escape(o.description)}</p><details><summary>Assumption, rationale and validation</summary><p><strong>Assumption:</strong> ${escape(o.assumption)}</p><p><strong>Confidence rationale:</strong> ${escape(o.confidenceRationale)}</p><p><strong>Validate:</strong> ${escape(o.validation)}</p></details><div class="source-links">${citations(o.evidenceIds)}</div></div></article>`,
      )
      .join('');
  }
  function renderCompany(id) {
    selected = project.competitors.find((c) => c.id === id);
    set('dna-title', selected.name);
    set('company-headline', '“' + selected.headline + '”');
    set('company-audience', selected.audience);
    set('company-watchout', selected.watchout);
    $('company-themes').innerHTML = selected.themes
      .map((t) => `<span>${escape(t)}</span>`)
      .join('');
    sourceGroups('company-sources', selected.evidenceIds);
    root
      .querySelectorAll('[data-company]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.company === id)));
    renderClaims();
  }
  function renderClaims() {
    const only = $('only-unknown').checked;
    const rows = selected.claims.filter((c) => !only || c.status !== 'supported');
    $('claim-list').innerHTML = rows.length
      ? `<dl class="claims">${rows.map((c) => `<div><dt>${escape(c.label)}</dt><dd>${escape(c.value)}<span class="state">${escape(c.status)} · ${escape(c.kind)}</span><div class="source-links">${citations(c.evidenceIds)}</div></dd></div>`).join('')}</dl>`
      : '<p role="status">No unknown or conflicting fields in this selection. This is evidence coverage, not a finding that all capabilities are independently verified.</p>';
  }
  function renderChapter() {
    const chapters = [
      ...project.overviewInsights.map((x) => ({
        ...x,
        kind: 'Strategic interpretation',
        implication:
          'Compare every cited excerpt with this interpretation. Buyer relevance and a competitive advantage are not established by citation presence; no confidence rating is supplied for this finding.',
      })),
      {
        ...project.narrative,
        title: project.narrative.title,
        kind: 'Positioning hypothesis',
        implication: project.narrative.caveat,
      },
      ...project.opportunities.map((o) => ({
        ...o,
        body: o.description,
        kind: `Opportunity hypothesis · ${o.confidence} confidence`,
        implication: o.validation,
      })),
    ];
    chapter = (chapter + chapters.length) % chapters.length;
    const current = chapters[chapter];
    set('chapter-kind', current.kind);
    set('lead-title', current.title);
    set('lead-body', current.body);
    set('lead-implication', current.implication);
    sourceGroups('lead-sources', current.evidenceIds);
    $('chapter-list').innerHTML = chapters
      .map(
        (c, i) =>
          `<button data-chapter="${i}" aria-current="${i === chapter ? 'step' : 'false'}"><span>0${i + 1}</span>${escape(c.title)}</button>`,
      )
      .join('');
    notice(`Finding ${chapter + 1} of ${chapters.length}: ${current.title}`);
  }
  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button || !project) return;
    if (button.dataset.source) showEvidence(button.dataset.source);
    if (button.dataset.company) renderCompany(button.dataset.company);
    if (button.dataset.chapter !== undefined) {
      chapter = Number(button.dataset.chapter);
      renderChapter();
      $('lead-title').scrollIntoView({ block: 'nearest' });
    }
    const action = button.dataset.action;
    if (action === 'close-evidence') closeEvidence();
    if (action === 'reading') {
      const active = root.classList.toggle('reading');
      button.textContent = active ? 'Exit reading mode' : 'Enter reading mode';
      button.setAttribute('aria-pressed', String(active));
    }
    if (action === 'next' || action === 'previous') {
      chapter += action === 'next' ? 1 : -1;
      renderChapter();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('evidence').open) {
      e.preventDefault();
      closeEvidence();
    }
  });
  $('evidence').addEventListener('cancel', (e) => {
    e.preventDefault();
    closeEvidence();
  });
  fetch('research-snapshot.json')
    .then((r) => {
      if (!r.ok) throw Error('Snapshot unavailable');
      return r.json();
    })
    .then((snapshot) => {
      project = snapshot.project;
      companyStories();
      opportunities();
      if (mode === 'editorial') {
        set('lead-title', project.overviewInsights[0].title);
        set('lead-body', project.overviewInsights[0].body);
        sourceGroups('lead-sources', project.overviewInsights[0].evidenceIds);
        set(
          'lead-implication',
          'The cited material is vendor-described. Check whether each excerpt supports this interpretation, consider alternative explanations and validate relevance with buyers before making a competitive claim.',
        );
        set('source-count', String(project.evidence.length));
        set('second-title', project.overviewInsights[1].title);
        set('second-body', project.overviewInsights[1].body);
        sourceGroups('second-sources', project.overviewInsights[1].evidenceIds);
      }
      if (mode === 'lab') {
        $('company-map').insertAdjacentHTML(
          'beforeend',
          project.competitors
            .map(
              (c) =>
                `<button class="map-company" data-company="${escape(c.id)}" style="left:${c.positioning.selfServe}%;bottom:${c.positioning.flexibility}%" aria-label="Inspect ${escape(c.name)}"><span>${escape(c.initials)}</span><strong>${escape(c.name.replace(' Commerce Cloud', '').replace(' Commerce', ''))}</strong></button>`,
            )
            .join(''),
        );
        $('company-switcher').innerHTML = project.competitors
          .map((c) => `<button data-company="${escape(c.id)}">${escape(c.name)}</button>`)
          .join('');
        $('only-unknown').addEventListener('change', renderClaims);
        renderCompany(project.productId);
      }
      if (mode === 'cinematic') renderChapter();
    })
    .catch(() => {
      const p = document.createElement('p');
      p.setAttribute('role', 'alert');
      p.textContent =
        'The local concept snapshot could not load. Serve this folder over local HTTP and reload. No analysis was generated.';
      $('main').prepend(p);
    });
})();
