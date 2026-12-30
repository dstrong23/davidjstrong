/** Decorate an introduction followed by a short list of authored topics. */
export default function decorate(block) {
  [...block.children].forEach((row, index) => {
    row.classList.add(index === 0 ? 'profile-introduction' : 'profile-topic');
  });
  block.querySelectorAll('img').forEach((image) => {
    const isPortrait = Boolean(image.closest('.profile-introduction'));
    image.loading = isPortrait ? 'eager' : 'lazy';
    image.decoding = 'async';
    if (isPortrait) {
      image.setAttribute('fetchpriority', 'high');
      if (!image.alt.trim()) {
        image.alt = block.querySelector('h1')?.textContent.trim() || 'Profile portrait';
      }
    }
  });
}
