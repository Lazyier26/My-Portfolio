// Creates an element. Text goes in as text, never as HTML.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
const visible = (list) => list.filter((item) => item.show !== false);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// The full-size viewer. Where the browser can, the picture grows from the one that was pressed.
const viewer = document.getElementById("viewer");
const viewerImage = viewer.querySelector("img");
const viewerTitle = viewer.querySelector("h2");
let source = null;

function morph(change) {
  if (!document.startViewTransition || calm.matches) return change();
  return document.startViewTransition(change).finished;
}
function openViewer(button, item) {
  source = button.querySelector("img");
  source.style.viewTransitionName = "certificate";
  morph(async () => {
    source.style.viewTransitionName = "";
    viewerImage.src = source.src;
    viewerImage.alt = source.alt;
    viewerTitle.textContent = item.title;
    await viewerImage.decode().catch(() => {});
    viewerImage.style.viewTransitionName = "certificate";
    viewer.showModal();
  });
}
async function closeViewer() {
  if (!viewer.open) return;
  await morph(() => {
    viewerImage.style.viewTransitionName = "";
    source.style.viewTransitionName = "certificate";
    viewer.close();
  });
  source.style.viewTransitionName = "";
}
viewer.querySelector("button").addEventListener("click", closeViewer);
viewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeViewer();
});
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) closeViewer();
});

function picture(item, className) {
  const button = el("button", className);
  button.type = "button";
  button.setAttribute("aria-label", `Enlarge certificate: ${item.title}`);
  const image = el("img");
  image.src = `assets/certificates/${item.image}`;
  image.alt = `Certificate: ${item.title}, ${item.issuer}`;
  if (item.size) [image.width, image.height] = item.size;
  else image.loading = "lazy";
  button.append(image);
  button.addEventListener("click", () => openViewer(button, item));
  return button;
}
function outLink(item) {
  const link = el("a", "text-link", item.linkText || "View badge");
  link.href = item.link;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

document.getElementById("highlights").append(
  ...visible(HIGHLIGHTS).map((item) => {
    const article = el("article", "top-cert");
    const text = el("div");
    text.append(
      el("h3", "", item.title),
      el("p", "for", `${item.issuer}. ${item.date}.`),
      el("p", "summary", item.summary),
      el("p", "proves", item.skills.join(", ")),
      el("p", "valid", item.valid),
    );
    if (item.link) text.append(outLink(item));
    article.append(picture(item, "cert-pic"), text);
    return article;
  }),
);

document.getElementById("badges").append(
  ...visible(BADGES).map((item) => {
    const row = el("li");
    const text = el("div");
    text.append(el("h3", "", item.title), el("p", "for", `${item.issuer}. ${item.date}.`), el("p", "", item.summary));
    if (item.link) text.append(outLink(item));
    row.append(text);
    return row;
  }),
);

const certificates = visible(CERTIFICATES);
document.getElementById("groups").append(
  ...GROUPS.map((group) => {
    const section = el("section", "cert-group");
    const list = el("ul");
    certificates
      .filter((item) => item.group === group)
      .forEach((item) => {
        const row = el("li");
        const text = el("div");
        text.append(el("h4", "", item.title), el("p", "for", `${item.issuer}, ${item.date}`), el("p", "", item.summary));
        if (item.image) row.append(picture(item, "cert-thumb"));
        row.append(text);
        list.append(row);
      });
    section.append(el("h3", "", group), list);
    return section;
  }),
);

document.getElementById("count").textContent = visible(HIGHLIGHTS).length + certificates.length;
document.getElementById("year").textContent = new Date().getFullYear();
