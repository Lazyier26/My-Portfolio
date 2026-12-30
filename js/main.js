const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Creates an element. Text goes in as text, never as HTML.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function fact(list, name, value) {
  list.append(el("dt", "", name), el("dd", "", value));
}

function buildFlow(steps) {
  const box = el("div", "flow");
  const head = el("div", "flow-head");
  const run = el("button", "run", "Run it");
  run.type = "button";
  head.append(el("p", "", "What happens"), run);

  const list = el("ol", "steps");
  steps.forEach((step) => {
    const item = el("li", "step");
    item.dataset.type = step.type;
    const dot = el("span", "dot");
    dot.setAttribute("aria-hidden", "true");
    item.append(dot, el("span", "", step.text));
    if (step.otherwise) item.append(el("small", "", step.otherwise));
    list.append(item);
  });

  run.addEventListener("click", async () => {
    const items = [...list.children];
    items.forEach((item) => item.classList.remove("on"));
    run.disabled = true;
    run.textContent = "Running";
    for (const item of items) {
      if (!calm.matches) await new Promise((done) => setTimeout(done, 550));
      item.classList.add("on");
    }
    run.disabled = false;
    run.textContent = "Run again";
  });

  box.append(head, list);
  return box;
}

function buildProject(project) {
  const article = el("article", "project");
  const top = el("div", "project-top");
  const text = el("div");
  const facts = el("dl", "facts");

  text.append(
    el("h3", "", project.title),
    el("p", "for", `${project.kind} for ${project.client}, ${project.year}`),
    el("p", "summary", project.summary),
  );
  fact(facts, "My part", project.role);
  fact(facts, "Built with", project.tools.join(", "));

  if (project.image) {
    const image = el("img", "shot");
    image.src = `assets/projects/${project.image}`;
    image.alt = `Screenshot of ${project.title}`;
    image.width = 1374;
    image.height = 858;
    image.loading = "lazy";
    text.append(facts);
    const frameBox = el("div", "frame");
    frameBox.append(image);
    top.append(frameBox, text);
  } else {
    article.classList.add("no-image");
    top.append(text, facts);
  }

  if (project.link) {
    const actions = el("p", "actions");
    const link = el("a", "text-link", project.linkText || "Open");
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener";
    actions.append(link);
    text.append(actions);
  }

  article.append(top);
  if (project.flow.length) article.append(buildFlow(project.flow));
  return article;
}

document.getElementById("projects").append(...PROJECTS.filter((p) => p.show).map(buildProject));

document.getElementById("skills").append(
  ...SKILLS.map((skill) => {
    const row = el("div");
    row.append(el("dt", "", skill.name), el("dd", "", skill.detail));
    return row;
  }),
);

const email = document.getElementById("email");
email.href = `mailto:${PROFILE.email}`;
email.textContent = PROFILE.email;
document.getElementById("social").append(
  ...PROFILE.links.filter((item) => item.url).map((item) => {
    const row = el("li");
    const link = el("a", "text-link", item.name);
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    row.append(link);
    return row;
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();

// The badge can be dragged. Let go and it swings back on its strap.
const badge = document.getElementById("badge");
const pos = { x: 0, y: 0, vx: 0, vy: 0 };
let grab = null;
let frame = 0;

function draw() {
  badge.style.transform = `translate(${pos.x}px, ${pos.y}px) rotate(${-pos.x / 14}deg)`;
}
function swing() {
  pos.vx = (pos.vx - pos.x * 0.045) * 0.93;
  pos.vy = (pos.vy - pos.y * 0.08) * 0.86;
  pos.x += pos.vx;
  pos.y += pos.vy;
  const moving = Math.abs(pos.x) + Math.abs(pos.y) + Math.abs(pos.vx) + Math.abs(pos.vy) > 0.2;
  if (!moving) pos.x = pos.y = pos.vx = pos.vy = 0;
  draw();
  frame = moving ? requestAnimationFrame(swing) : 0;
}
badge.addEventListener("pointerdown", (event) => {
  cancelAnimationFrame(frame);
  grab = { x: event.clientX - pos.x, y: event.clientY - pos.y };
  pos.vx = pos.vy = 0;
  badge.setPointerCapture(event.pointerId);
  badge.classList.add("held");
});
badge.addEventListener("pointermove", (event) => {
  if (!grab) return;
  pos.x = Math.max(-170, Math.min(170, event.clientX - grab.x));
  pos.y = Math.max(-60, Math.min(90, event.clientY - grab.y));
  draw();
});
function release() {
  if (!grab) return;
  grab = null;
  badge.classList.remove("held");
  if (calm.matches) {
    pos.x = pos.y = 0;
    draw();
  } else {
    frame = requestAnimationFrame(swing);
  }
}
badge.addEventListener("pointerup", release);
badge.addEventListener("pointercancel", release);
