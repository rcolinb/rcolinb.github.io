/* ─────────────────────────────────────────────────────────────
   PUBLICATIONS — single source of truth for both pages.

   Add a piece by adding ONE object below. Fields:
     genre    'poetry' | 'cnf' | 'fiction'
     status   'forthcoming' | 'published'
     title    string
     venue    string
     date     string  (e.g. 'April 2026', 'Forthcoming, Issue 83')
     id       optional — stable anchor for the entry
     url      optional — makes the title a link
     access   optional — where to find a piece within an issue
     note     optional — small line under the entry (e.g. a column name)
     awardNote optional — recognition displayed under the entry
     featured optional true — appears in the homepage writing feature, but only while
              the Incantations feature is in the 'hidden' state (the build
              restores the #hero-highlight element renderHero targets)
     selected optional true — included in the homepage selection
     form     optional — e.g. 'haiku' (tagging only; not displayed yet)
   ───────────────────────────────────────────────────────────── */

window.PUBLICATIONS = [
  // ── Poetry ──
  { genre:'poetry', status:'published', title:'Asterixis', venue:'Stone Circle Review', date:'July 2026', url:'https://stonecirclereview.com/asterixis/' },
  { genre:'poetry', status:'forthcoming', title:'Perseveration', venue:'The Examined Life Journal', date:'Forthcoming, Vol. 14' },
  { genre:'poetry', status:'forthcoming', title:'Archeological Inheritance', venue:'Flyway: Journal of Writing &amp; Environment', date:'Forthcoming, Spring 2026 issue' },
  { genre:'poetry', status:'published', title:'wildfire smoke', venue:'Modern Haiku', date:'Vol. 57, No. 2, Summer 2026', form:'haiku', url:'https://modernhaiku.org/issue57-2/index.html', access:'Print issue' },
  { genre:'poetry', status:'published', featured:true, title:'Camera Review', venue:'The Massachusetts Review', date:'Vol. 67, No. 2, Summer 2026', url:'https://massreview.org/wp-content/uploads/2026/06/08_67.2Blenis.pdf', access:'Hybrid work (PDF)' },
  { genre:'poetry', status:'published', featured:true, selected:true, title:'Mechanism of Action', venue:'JAMA', date:'Vol. 335, No. 20, May 2026, p. 1820', url:'https://doi.org/10.1001/jama.2026.1799' },
  { genre:'poetry', status:'published', title:'Disaster North', venue:'Pulse: Voices from the Heart of Medicine', date:'April 2026', url:'https://pulsevoices.org/poems/disaster-north/' },
  { genre:'poetry', status:'published', title:'Rung', venue:'Panorama: The Journal of Travel, Place, and Nature', date:'Issue 16, January 2026', url:'https://panoramajournal.org/issues/issue-16-encounters/encounters-rung/' },
  { genre:'poetry', status:'published', title:'Tuesdays', venue:'Heavy Feather Review', date:'January 2026', url:'https://heavyfeatherreview.org/2026/01/14/tuesdays/' },
  { genre:'poetry', status:'published', title:'morning coffee', venue:'Presence', date:'Issue 83, November 2025, p. 93', form:'haiku' },
  { genre:'poetry', status:'published', title:'stepping away now', venue:'The Dewdrop', date:'November 2025', url:'https://thedewdrop.org/2025/11/24/dewdrops-autumn-week-8-2/', form:'haiku' },
  { genre:'poetry', status:'published', title:"Sigyn's Bowl", venue:'Wild Willow Magazine', date:'Issue 4, Foxglove, 2025', url:'https://wildwillowmagazine.com/wp-content/uploads/2025/11/wwm-issue-4-6.pdf', access:'PDF, p. 25' },

  // ── Creative Nonfiction ──
  // INCANTATIONS_PUBLICATION:START
  {"id":"incantations","genre":"cnf","status":"forthcoming","title":"Incantations","awardNote":"Winner of the 2026 Indiana Review Creative Nonfiction Prize, selected by Ross Gay","venue":"Indiana Review","date":"Forthcoming, Winter 2026/27","announcementUrl":"https://www.instagram.com/p/DbGP1PPkadH/?img_index=1"},
  // INCANTATIONS_PUBLICATION:END
  { genre:'cnf', status:'forthcoming', title:'Without Identifiable Antecedent', venue:'Fourth Genre: Explorations in Nonfiction', date:'Forthcoming, Vol. 29, No. 1, Spring 2027' },
  { genre:'cnf', status:'published', id:'the-net', selected:true, shortVenue:'River Teeth', title:'The Net', venue:'River Teeth: A Journal of Nonfiction Narrative', date:'Vol. 28, No. 1, Fall 2026, pp. 9–19', url:'https://doi.org/10.1353/rvt.2026.a1008990', access:'Project MUSE', awardNote:'Nominated for a Pushcart Prize by River Teeth' },
  { genre:'cnf', status:'forthcoming', title:'Holding', venue:'American Journal of Nursing', date:'Forthcoming', note:'Reflections' },
  { genre:'cnf', status:'published', title:'The Body Knows First', venue:'American Journal of Nursing', date:'Vol. 126, No. 5, May 2026, p. 19', url:'https://doi.org/10.1097/ajn.0000000000000289', note:'Art of Nursing' },
  { genre:'cnf', status:'published', title:'The Thread You Follow', venue:'West Trade Review', date:'Vol. 16, Winter 2025', url:'https://www.westtradereview.com/onlineexclusiveW25Blenis.html', note:'Reprinted in <em>A Brand New Word in the End Drops Out</em> (Iron Oak Editions, 2026).' },

  // ── Fiction ──
  { genre:'fiction', status:'published', title:'Applied Encounter Design', venue:'Feign', date:'August 2026', url:'https://www.feignlit.com/featured/applied-encounter-design-by-rc-blenis' },
];

// Both the static build and the browser fallback use these renderers.
// Display fields contain trusted editorial HTML (including escaped entities).
function publicationItemHtml(item) {
  const title = `“${item.title}”`;
  const id = item.id ? ` id="${item.id}"` : '';
  const titleMarkup = item.url
    ? `<a href="${item.url}">${title}</a>`
    : title;
  const venue = item.citation
    ? `<span class="pub-citation">${item.citation}</span>`
    : `<span class="pub-venue">${item.venue}</span><span class="pub-year"> · ${item.date}</span>`;
  const notes = [item.note, item.access].filter(Boolean)
    .map(note => `<div class="pub-note">${note}</div>`);
  if (item.awardNote) {
    notes.push(`<div class="pub-note pub-award-note">${item.awardNote}</div>`);
  }
  if (item.announcementUrl) {
    notes.push(`<a class="pub-link pub-announcement-link" href="${item.announcementUrl}" aria-label="View the announcement for ${title}">Announcement ↗</a>`);
  }
  return `        <div class="publication-item"${id}>
          <span class="pub-title">${titleMarkup}</span>
          ${venue}${notes.map(note => '\n          ' + note).join('')}
        </div>`;
}

function publicationsListHtml() {
  const genres = [
    ['cnf', 'Creative Nonfiction'],
    ['poetry', 'Poetry'],
    ['fiction', 'Fiction'],
  ];
  const statuses = [['published', 'Published'], ['forthcoming', 'Forthcoming']];
  return genres.map(([genre, label]) => {
    const works = window.PUBLICATIONS.filter(item => item.genre === genre);
    if (!works.length) return '';
    const groups = statuses.map(([status, heading]) => {
      const matching = works.filter(item => item.status === status);
      if (!matching.length) return '';
      return `      <div class="pub-group">
        <h3 class="pub-status-label">${heading}</h3>
${matching.map(publicationItemHtml).join('\n')}
      </div>`;
    });
    return `    <section class="work-category" aria-labelledby="${genre}-heading">
      <h2 class="work-category-title" id="${genre}-heading">${label}</h2>
${groups.filter(Boolean).join('\n')}
    </section>`;
  }).filter(Boolean).join('\n');
}

function selectedWorkHtml() {
  const genres = { cnf: 'Essay', poetry: 'Poem', fiction: 'Fiction' };
  return Object.entries(genres).flatMap(([genre, label]) =>
    window.PUBLICATIONS.filter(item => item.selected && item.genre === genre)
      .map(item => {
        const tag = item.url ? 'a' : 'div';
        const href = item.url ? ` href="${item.url}"` : '';
        const note = item.awardNote ? `\n          <p>${item.awardNote}.</p>` : '';
        return `        <${tag} class="work-entry"${href}>
          <h3>${item.title}</h3>
          <p class="venue">${item.shortVenue || item.venue} <span>· ${label}</span></p>${note}
        </${tag}>`;
      })
  ).join('\n');
}

function renderHero() {
  const el = document.getElementById('hero-highlight');
  if (!el) return;
  const items = window.PUBLICATIONS.filter(item => item.featured && !item.selected);
  el.innerHTML = items.map(item => {
    const title = item.url ? `<a href="${item.url}">“${item.title}”</a>` : `“${item.title}”`;
    return `${title} in <em>${item.venue}</em>, ${item.date}`;
  }).join('<br>');
}

function renderSelected() {
  const el = document.getElementById('selected-work');
  if (el && !el.querySelector('.work-entry')) el.innerHTML = selectedWorkHtml();
}

function renderFullList() {
  const el = document.getElementById('pub-list-full');
  if (el && !el.querySelector('.work-category')) el.innerHTML = publicationsListHtml();
}
