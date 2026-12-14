// Hover effect for anything with a data-scramble attribute: its text briefly
// turns into random glyphs, then settles back left to right, like a terminal
// that can't decide what to print.
const GLYPHS = '!<>-_\\/[]{}=+*^?#░▒▓█@$%&';

function scramble(el: HTMLElement) {
  const target = el.dataset.text ?? el.textContent ?? '';
  el.dataset.text = target;
  let frame = 0;
  const total = target.length + 6;
  const tick = () => {
    el.textContent = [...target]
      .map((ch, i) => (ch === ' ' || i < frame - 6 ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('');
    frame += 1;
    if (frame <= total) requestAnimationFrame(tick);
    else el.textContent = target;
  };
  tick();
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-scramble]')) {
    // Scramble the text inside, but trigger from the whole link or button around it.
    const trigger = el.closest('a, button') ?? el;
    trigger.addEventListener('mouseenter', () => scramble(el));
    trigger.addEventListener('focus', () => scramble(el));
  }
}
