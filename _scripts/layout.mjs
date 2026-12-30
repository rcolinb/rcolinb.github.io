// Keep each page usable as static HTML, including without JavaScript.
export function applyLayout(source, page, essayEnabled) {
  const prefix = '../'.repeat(page.split('/').length - 1);
  const home = page === 'index.html' ? '' : prefix + 'index.html';
  const pages = [
    ['research.html', 'Research'],
    ['publications.html', 'Writing'],
    ['teaching.html', 'Teaching'],
    ...(essayEnabled ? [['incantations.html', 'Incantations']] : []),
    ['#about', 'About'],
  ];
  const links = pages.map(([path, label]) => {
    const href = path.startsWith('#') ? home + path : prefix + path;
    const current = page === path ? ' aria-current="page"' : '';
    return `    <li><a href="${href}"${current}>${label}</a></li>`;
  });
  const header = `<nav id="mainNav" class="bar night wrap" aria-label="Main">
  <a class="brand" href="${home || '#home'}" aria-label="Colin Blenis, home">Colin Blenis</a>
  <ul id="navLinks" class="nav-links">
${links.join('\n')}
    <li><a class="cv" href="${prefix}RCBlenis_CV.pdf" aria-label="CV (PDF)">CV <span aria-hidden="true">↗</span></a></li>
  </ul>
</nav>`;
  const footer = `<footer class="site-footer wrap night">
  <div class="footer-main">
    <a class="signature" href="${home || '#home'}">Colin Blenis</a>
    <nav class="footer-links" aria-label="Footer">
      <a href="${home}#contact">Contact</a>
      <a href="${home}#editor-resources">Bio &amp; portrait</a>
      <a href="https://rcblenis.substack.com/">Incantations on Substack</a>
      <a href="https://orcid.org/0000-0002-8751-9854">ORCID</a>
    </nav>
  </div>
  <p>© 2026 Colin Blenis. All rights reserved. Views expressed here are my own.</p>
</footer>`;
  return source
    .replace(/<nav id="mainNav"[^>]*>[\s\S]*?<\/nav>/, header)
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/, footer);
}
