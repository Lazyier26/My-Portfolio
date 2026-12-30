/*
  Scroll and entrance effects. The site works without this file:
  delete its <script> line in index.html to turn every effect off.
  Visitors who ask their device for less motion do not get them.
*/
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const root = document.documentElement;
  const limit = (n) => Math.max(0, Math.min(1, n));
  root.classList.add("motion");

  // 1. Hero: the letters of the name rise one after another.
  const giant = document.querySelector(".giant");
  const name = giant.lastChild.textContent.trim();
  const letters = el("span", "letters");
  letters.setAttribute("aria-hidden", "true");
  [...name].forEach((char, i) => {
    const letter = el("span", "", char);
    letter.style.setProperty("--i", i);
    letters.append(letter);
  });
  giant.lastChild.remove();
  giant.append(el("span", "sr", name), letters);

  // 2. Hero: name and portrait drift apart slightly as the mouse moves.
  if (matchMedia("(hover: hover)").matches) {
    document.querySelector(".hero").addEventListener("pointermove", (event) => {
      root.style.setProperty("--mx", (event.clientX / innerWidth - 0.5).toFixed(3));
    });
  }

  // 3. About: the introduction fills in word by word.
  const lead = document.querySelector(".lead");
  const words = lead.textContent.trim().split(/\s+/).map((word) => el("span", "word", word));
  lead.replaceChildren(...words.flatMap((word) => [word, " "]));

  // 4. About: the badge waits above the section, then drops in.
  pos.y = -620;
  pos.x = 90;
  draw();
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    if (!grab) frame = requestAnimationFrame(swing);
  }, { threshold: 0.3 }).observe(document.querySelector(".badge-area"));

  // Everything below follows the scroll position, forwards and backwards.
  const frames = [...document.querySelectorAll(".frame")];
  const contact = document.querySelector(".contact");
  let queued = false;

  function update() {
    queued = false;
    const height = innerHeight;
    root.style.setProperty("--hero", limit(scrollY / height).toFixed(3));

    // Screenshots open from a small window to full size.
    for (const box of frames) {
      const top = box.getBoundingClientRect().top;
      box.style.setProperty("--open", limit((height - top) / (height * 0.55)).toFixed(3));
    }

    const leadTop = lead.getBoundingClientRect().top;
    const read = limit((height * 0.9 - leadTop) / (height * 0.5)) * words.length;
    words.forEach((word, i) => word.style.setProperty("--lit", limit(read - i).toFixed(2)));

    // Contact widens to the edges. "end" allows for tall screens, where the page runs out first.
    const box = contact.getBoundingClientRect();
    const below = root.scrollHeight - (box.top + scrollY);
    const end = Math.max(height * 0.35, height - below + 20);
    contact.style.setProperty("--wide", limit((height - box.top) / (height - end)).toFixed(3));
  }
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  update();
}
