/**
 * Field Notes: authored rows become semantic, responsive editorial sections.
 * Each variant uses ordinary block cells; absent optional cells are skipped.
 */
function element(tag, className, contents = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  contents.filter(Boolean).forEach((content) => node.append(content));
  return node;
}

function label(cell, className) {
  if (cell) cell.classList.add(className);
  return cell;
}

export default function decorate(block) {
  const rows = [...block.children].map((row) => [...row.children]);
  const variant = ['intro', 'values', 'journal', 'sports', 'projects', 'about', 'closing']
    .find((name) => block.classList.contains(name));
  if (!variant) return;
  const section = element('section', 'editorial-section');

  if (variant === 'intro') {
    const [heading = [], portrait = [], introduction = []] = rows;
    const title = heading[1]?.querySelector('h1');
    if (title) {
      const lines = [...title.childNodes];
      const lastBreak = lines.findLastIndex((node) => node.nodeName === 'BR');
      if (lastBreak >= 0) {
        const lastLine = element('span', 'last-line', lines.slice(lastBreak + 1));
        lines[lastBreak].replaceWith(lastLine);
      }
    }
    const photo = element('figure', 'portrait-print', [portrait[0]]);
    if (portrait[1]) photo.append(element('figcaption', '', [...portrait[1].childNodes]));
    const stage = element('div', 'portrait-stage', [photo]);
    if (portrait[2]) stage.append(label(portrait[2], 'portrait-badge'));
    section.append(...[
      label(heading[0], 'eyebrow'),
      element('div', 'intro-layout', [heading[1], portrait[0] ? stage : null]),
      element('div', 'intro-bottom', [label(introduction[0], 'reflection'), introduction[1]]),
    ].filter(Boolean));
    const image = section.querySelector('img');
    if (image) {
      image.loading = 'eager';
      image.setAttribute('fetchpriority', 'high');
    }
  } else if (variant === 'values') {
    rows.flat().forEach((cell) => section.append(cell));
    section.setAttribute('aria-label', 'Personal values');
  } else if (variant === 'journal') {
    const [heading = [], ...stories] = rows;
    section.append(element('div', 'section-heading', [heading[0], label(heading[1], 'section-aside')]));
    const grid = element('div', 'journal-grid');
    stories.forEach((cells, index) => {
      const article = element('article', index === 0 ? 'featured-story' : 'journal-story');
      cells.forEach((cell) => article.append(cell));
      grid.append(article);
    });
    section.append(grid);
  } else if (variant === 'sports') {
    const [copy = [], photo = []] = rows;
    const frame = element('figure', 'coaching-photo', photo);
    if (!frame.querySelector('img')) frame.classList.add('photo-placeholder');
    section.append(element('div', 'sports-copy', copy), frame);
  } else if (variant === 'projects') {
    const [heading = [], ...projects] = rows;
    section.append(element('div', 'section-heading', heading));
    projects.forEach((cells, index) => {
      const number = element('span', 'project-number');
      number.textContent = String(index + 1).padStart(2, '0');
      section.append(element('article', 'project-row', [number, ...cells]));
    });
  } else {
    rows.forEach((cells) => section.append(element('div', 'content-row', cells)));
  }

  // Eyebrows remain regular paragraphs in the source document.
  section.querySelectorAll('h2, h3').forEach((heading) => {
    const previous = heading.previousElementSibling;
    if (previous?.tagName === 'P') previous.classList.add('eyebrow');
  });
  section.querySelectorAll('img').forEach((image) => {
    if (!image.hasAttribute('loading')) image.loading = 'lazy';
    image.decoding = 'async';
  });
  block.replaceChildren(section);
}
