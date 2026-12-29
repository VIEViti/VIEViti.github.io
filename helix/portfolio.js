const gallery = document.querySelector('#helix .hx-gallery');
const picture = gallery.querySelector('.hx-visual img');
const original = gallery.querySelector('.hx-visual');
const caption = gallery.querySelector('figcaption');
const choices = [...gallery.querySelectorAll('button[data-file]')];
for (const button of choices) {
  button.addEventListener('click', () => {
    const { file, label, mode, description } = button.dataset;
    original.href = 'helix/' + file;
    original.dataset.mode = mode;
    picture.alt = label;
    picture.src = original.href;
    caption.textContent = description;
    for (const other of choices) other.setAttribute('aria-pressed', String(other === button));
  });
}
gallery.querySelector('.hx-picks').hidden = false;
