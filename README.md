# Colin Blenis | Nursing scholar and writer

The site is static HTML, CSS and JavaScript, published through GitHub Pages.

## Local preview

```sh
node _scripts/build-incantations.mjs --preview
python3 _scripts/serve.py 8873 --preview
```

Open http://127.0.0.1:8873/ on this computer. Use
http://127.0.0.1:8873/sizes.html to preview phone and tablet widths.
The build updates generated
sections in the source pages and assembles the public files in an ignored
`_preview/` folder. Rebuild after edits and refresh the browser. The server
binds to loopback. The preview excludes `outputs/` and private working files.
Keep assessment materials outside the website repository.

## Editing the site

- `index.html` contains the introduction, selected research and writing,
  About and Contact. About uses the portrait in `author-photo.jpg`. Edit `editorBio`
  in `_scripts/build-incantations.mjs` to update both Contact and
  `RCBlenis_bio.txt`. Keep the downloadable `RCBlenis_CV.pdf` redacted.
- `research.html` contains the research questions and scholarly citations.
  Keep the homepage's selected papers in sync with this list.
- `teaching.html` hosts the observation exercise and describes the classroom
  practice. The simulator is paused. Keep `cardiac/` out of both the Pages
  build (`_config.yml`) and the preview snapshot until it returns.
- `publications.html` is the Writing page. Edit `publications.js` to
  change archive entries and the homepage's writing selections. The
  Incantations prize entry is managed in `_incantations.json`.
- `photography/index.html` and `photography/sand-and-spirit/index.html`
  hold the gallery and photo essay. Keep responsive image sources,
  captions and alternative text in sync. Preserve links to individual
  photographs. The gallery remains available by URL and from the essay.
  Writing and Teaching link to the essay.
- `_scripts/layout.mjs` generates the common navigation and footer.
  The build also regenerates the marked sections and profile metadata.
  The HTML includes the navigation and archive even without JavaScript.
- `styles.css` contains the shared styles, homepage and Teaching layouts.
  Section-specific stylesheets live alongside their pages. `site.js`
  handles the compact menu and enables analytics on the live domain.

## Earlier changes

### September 2026 refresh

The design takes its cues from a manuscript: an off-white page, system serif
fonts, a consistent 680px reading measure, centered section headings, hanging
publication entries, and restrained text links. The shared stylesheet also
supports the optional essay page, the 404 page, printing, and reduced motion.

The homepage and navigation lead with scholarship. Creative writing and the
Incantations award remain in their own section; Books in Progress has been
removed. Interactive concept sketches are saved separately and are not part
of the published site. The `INCANTATIONS_HERO` marker is retained for build
compatibility, but now sits within Selected Writing.

Publication updates verified against publisher records and PubMed on September 18, 2026:

- [Applied Encounter Design — Feign](https://www.feignlit.com/featured/applied-encounter-design-by-rc-blenis)
  is published; a precise publication date was not confirmed, so the record uses 2026.
- [Interruption, Not Transmission — Advances in Nursing Science](https://doi.org/10.1097/ANS.0000000000000692)
  was published online September 16, 2026, ahead of print.
- [Therapeutic Communication as Autobiographical Memory Scaffolding — JAPNA](https://pubmed.ncbi.nlm.nih.gov/42728759/)
  was published online September 11, 2026, ahead of print; added to the Research page.

Other forthcoming entries retain their existing status until publication can
be confirmed. The Teaching draft remains unpublished.

### September 28 copy and structure update

The homepage uses a shorter professional biography, a concise Teaching section,
and three creative selections (The Body Knows First, Mechanism of Action, and
Applied Encounter Design), alongside the Incantations award. The full Writing
record is unchanged. Contact includes an expandable short bio, a text download,
and a download of the existing About portrait.
Research and the shared footer link to the public CV.

Academic metadata was checked against publisher-deposited Crossref records
on September 28. The Research page now includes Knowing Pain Without Certainty
(published online September 27), the accepted Journal of Advanced Nursing
paper, and the 2018 Tiotropium paper. Crossref supplies the 2018 paper's author
initials and journal name, and the 2015 chapter's published title and pages;
these differ in small respects from the supplied CV. The PDF's bibliography
is preserved as supplied.

### October 2 publication update

The Journal of Advanced Nursing paper, The Functional Requirements of
Person-Centred Fundamental Care, was published online September 29
([DOI](https://doi.org/10.1111/jan.70773)). It now has a linked, published entry
on Research and replaces What We Owe among the homepage selections.
What We Owe remains on Research. Knowing Pain Without Certainty is added as
the fourth homepage selection, retaining its September 27 publication date
and Nursing Philosophy citation.

Dates, publication details, and abstracts for the two recent papers were
checked against publisher-deposited Crossref records on October 2. The public
CV was refreshed from the user's revised file with the same contact redactions;
Teaching now uses its updated “course lead” wording.

## Shared-link images

Writing and Teaching use photographs in their social previews. The homepage
and Research use the 1200 × 630 typographic `social-card.jpg`. Regenerate that
card on macOS with system fonts and Core Graphics.

```sh
swift _scripts/build-social-card.swift
```

The regular site build copies the rendered JPEG and runs without Swift.

## Incantations release states

Edit `_incantations.json` to update the essay.

- `"status": "hidden"` removes the homepage prize feature, publication entry,
  structured-data award, and `incantations.html`.
- `"status": "announced"` adds the prize in the homepage Writing list, the
  forthcoming publication entry and award metadata.
- `"status": "published"` changes the copy and actions to the publication
  state and enables the optional citation, judge quotation, excerpt, and
  author's note.

`dedicatedPage` is `false` for the announcement. Set it to `true` only if
there is enough authorized material for a standalone essay page. Leave `issue`
empty until Indiana Review confirms the exact issue designation.

Rebuild after editing the configuration.

```sh
node _scripts/build-incantations.mjs --preview
```

The default build replaces the legacy `_site/` snapshot, which has tracked
files. Use `--preview` for local review to leave that directory alone.

Test each state locally without changing the configuration file.

```sh
node _scripts/build-incantations.mjs --preview --status=announced
node _scripts/build-incantations.mjs --preview --status=published
node _scripts/build-incantations.mjs --preview
```

The last command restores the configured state.

### Announcement

When the journal's announcement is public, set `status` to `announced`. Add its
public URL to `announcementUrl` when available. An empty URL simply omits the
announcement link in the Writing archive.

The Publications page is pre-rendered from `publications.js` during this build,
so its records remain present in delivered HTML and readable without
JavaScript.

### Headshot

Contact currently offers `author-photo.jpg` as a portrait download. For the
separate, legacy award-specific headshot resources, the expected source is
`RCBlenis_headshot_4x5_crop.png` in the repository root. Keep that original,
then add optimized WebP and JPEG derivatives beside it before enabling the
headshot and download link in the editor-resources section. Do not substitute
another image.

### Publication

Set `status` to `published`, then fill the fields that are available:

- `publicationUrl`: direct essay link, preferred when both links exist
- `purchaseUrl`: issue-purchase link used only without a direct essay link
- `citation`: publication details following the essay title, including volume,
  issue, season or date, and pages as supplied by the journal
- `judgeQuote`: optional quotation from Ross Gay
- `excerpt`: optional excerpt, only after permissions are confirmed
- `authorNote`: optional brief author's note

Empty optional fields do not render.
