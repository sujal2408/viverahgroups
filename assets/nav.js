/* ============================================================
VIVERAH GROUPS — SHARED HEADER BEHAVIOUR
Renders the header into <nav id="siteNav"></nav> and
wires the Apple-style hover-to-expand menu.
Requires: assets/data.js (loaded first), assets/liquid-glass.js
============================================================ */
(function () {
const root = document.getElementById("siteNav");
if (!root) return;

const onHome = !!document.getElementById("home");
const h = (hash) => (onHome ? "" : "/") + hash; // section link
const p = (id) => "/property?id=" + encodeURIComponent(id); // property link
const projects = window.VG_PROJECTS || [];
const feat = projects[0];

/* ---------- Menu content (edit here) ---------- */
const MENU = [
{
key: "projects", label: "Projects", href: h("#projects"),
cols: [
{ label: "Explore projects", big: true,
links: projects.map(pr => ({ text: pr.name, sub: pr.area + " · " + window.VG_bhkLabel(pr), href: p(pr.id) })) },
{ label: "Plan your move",
links: [
{ text: "View all projects", href: h("#projects") },
{ text: "Book a site visit", href: h("#contact") },
{ text: "Talk to an advisor", href: h("#contact") }
] },
feat ? { label: "Featured", feature: { img: window.VG_img(feat.hero, 640), alt: window.VG_alt(feat.hero, feat.name + ", " + feat.area), title: feat.name, sub: feat.area + " · From " + feat.configs[0].from, href: p(feat.id) } } : null
].filter(Boolean)
},
{
key: "buyers", label: "For Buyers", href: h("#buyers"),
cols: [
{ label: "Buy with clarity", big: true,
links: [
{ text: "How Viverah Groups helps", href: h("#buyers") },
{ text: "The buyer journey", href: h("#journey") },
{ text: "Book a site visit", href: h("#contact") }
] },
{ label: "Buying guides",
links: [
{ text: "What to check before booking", href: h("#journal") },
{ text: "Comparing two projects", href: h("#journal") },
{ text: "The real cost of a ₹1 Cr home", href: h("#journal") }
] },
{ label: "Have a question?", note: "Tell us your budget, preferred location and configuration — we'll shortlist projects that fit.",
links: [{ text: "Start a conversation →", href: h("#contact") }] }
]
},
{
key: "developers", label: "For Developers", href: h("#developers"),
cols: [
{ label: "Grow your sales", big: true,
links: [
{ text: "Partner with Viverah Groups", href: h("#developers") },
{ text: "The sales engine", href: h("#engine") },
{ text: "Performance dashboard", href: h("#developers") }
] },
{ label: "What we do",
links: [
{ text: "Project positioning", href: h("#buyers") },
{ text: "Demand generation", href: h("#buyers") },
{ text: "Buyer qualification", href: h("#buyers") },
{ text: "Site visit conversion", href: h("#buyers") }
] },
{ label: "Get started", note: "Share your project and inventory. We'll show you how we'd take it to market.",
links: [{ text: "Talk to Viverah Groups →", href: h("#contact") }] }
]
},
{
key: "insights", label: "Insights", href: h("#journal"),
cols: [
{ label: "Read", big: true, links: [{ text: "The Viverah Groups Journal", href: h("#journal") }] },
{ label: "Latest articles",
links: [
{ text: "What should you check before booking an apartment?", href: h("#journal") },
{ text: "How to compare two Bengaluru projects properly", href: h("#journal") },
{ text: "What does a ₹1 Cr apartment actually cost?", href: h("#journal") }
] },
{ label: "Topics",
links: [
{ text: "Buying guides", href: h("#journal") },
{ text: "Location", href: h("#journal") },
{ text: "Education", href: h("#journal") }
] }
]
},
{
key: "about", label: "About", href: h("#about"),
cols: [
{ label: "Viverah Groups", big: true,
links: [
{ text: "The problem we solve", href: h("#about") },
{ text: "Our idea", href: h("#buyers") },
{ text: "Contact", href: h("#contact") }
] },
{ label: "Who we are", note: "Viverah Groups is a real estate marketing company in Bengaluru. We connect developers who have inventory with buyers who have questions.", links: [] }
]
}
];

/* ---------- Render ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const linkList = (links, big) => links.length
? `<ul class="mega-list${big ? " big" : ""}">${links.map(l =>
`<li><a href="${esc(l.href)}">${esc(l.text)}${l.sub ? `<small>${esc(l.sub)}</small>` : ""}</a></li>`).join("")}</ul>`
: "";
const col = (c, i) => `<div class="mega-col" style="--i:${i}">
<p class="mega-label">${esc(c.label)}</p>
${c.note ? `<p class="mega-note">${esc(c.note)}</p>` : ""}
${c.feature ? `<a class="mega-feature" href="${esc(c.feature.href)}"><img src="${esc(c.feature.img)}" alt="${esc(c.feature.alt)}" width="640" height="427" loading="lazy" decoding="async"><span><strong>${esc(c.feature.title)}</strong>${esc(c.feature.sub)}</span></a>` : ""}
${c.links ? linkList(c.links, c.big) : ""}
</div>`;

root.className = "site-nav";
root.innerHTML = `
<div class="nav-bar">
<a class="logo" href="${onHome ? "#home" : "/"}" aria-label="Viverah Groups — home"><span class="logo-mark" aria-hidden="true"><i></i></span>Viverah Groups</a>
<ul class="nav-pill">
${MENU.map(m => `<li><a class="nav-link" data-menu="${m.key}" href="${esc(m.href)}" aria-haspopup="true" aria-expanded="false">${esc(m.label)}</a></li>`).join("")}
</ul>
<div class="nav-right">
<a class="nav-cta" href="${h("#contact")}">Partner With Us</a>
<button class="mobile-menu" type="button" aria-label="Open menu" aria-expanded="false">☰</button>
</div>
</div>
<div class="mega" id="mega">
${MENU.map(m => `<div class="mega-panel" data-panel="${m.key}">${m.cols.map(col).join("")}</div>`).join("")}
</div>
<div class="mobile-sheet">
${MENU.map(m => `<details><summary>${esc(m.label)}</summary><ul>${
m.cols.flatMap(c => c.links || []).map(l => `<li><a href="${esc(l.href)}">${esc(l.text)}</a></li>`).join("")
}</ul></details>`).join("")}
</div>`;

const scrim = document.createElement("div");
scrim.className = "nav-scrim";
document.body.appendChild(scrim);

const mega = root.querySelector(".mega");
const links = [...root.querySelectorAll(".nav-link")];
const panels = [...root.querySelectorAll(".mega-panel")];
const burger = root.querySelector(".mobile-menu");
const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;

let current = null, openTimer = null, closeTimer = null, lastPointer = "mouse";

function openMenu(key) {
clearTimeout(closeTimer);
if (current === key) return;
current = key;
panels.forEach(pn => pn.classList.toggle("show", pn.dataset.panel === key));
links.forEach(l => {
const on = l.dataset.menu === key;
l.classList.toggle("active", on);
l.setAttribute("aria-expanded", on ? "true" : "false");
});
const panel = panels.find(pn => pn.dataset.panel === key);
root.classList.add("open");
scrim.classList.add("show");
mega.style.height = panel.offsetHeight + "px";
}

function closeMenu() {
clearTimeout(openTimer);
if (!current) return;
current = null;
root.classList.remove("open");
scrim.classList.remove("show");
mega.style.height = "0px";
links.forEach(l => { l.classList.remove("active"); l.setAttribute("aria-expanded", "false"); });
}

links.forEach(l => {
l.addEventListener("pointerenter", (e) => {
lastPointer = e.pointerType;
if (e.pointerType !== "mouse" || !isDesktop()) return;
clearTimeout(openTimer);
// Small intent delay the first time; instant when already open
if (current) openMenu(l.dataset.menu);
else openTimer = setTimeout(() => openMenu(l.dataset.menu), 90);
});
l.addEventListener("pointerdown", (e) => { lastPointer = e.pointerType; });
l.addEventListener("pointerleave", () => clearTimeout(openTimer));
// Touch on tablets: first tap opens the menu, second tap follows the link
l.addEventListener("click", (e) => {
if (isDesktop() && lastPointer !== "mouse" && current !== l.dataset.menu) {
e.preventDefault();
openMenu(l.dataset.menu);
return;
}
closeMenu(); // mouse click follows the link, so fold the menu away
});
l.addEventListener("focus", () => { if (isDesktop()) openMenu(l.dataset.menu); });
});

root.addEventListener("pointerleave", (e) => {
if (e.pointerType !== "mouse") return;
closeTimer = setTimeout(closeMenu, 160);
});
root.addEventListener("pointerenter", () => clearTimeout(closeTimer));
root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) closeMenu(); });
scrim.addEventListener("click", () => { closeMenu(); closeMobile(); });

// Any link inside the menu closes it (same-page anchors don't reload)
root.querySelectorAll(".mega a, .mobile-sheet a").forEach(a => a.addEventListener("click", () => { closeMenu(); closeMobile(); }));

/* ---------- Mobile ---------- */
function closeMobile() {
root.classList.remove("mobile-open");
document.documentElement.classList.remove("menu-lock");
scrim.classList.remove("show");
burger.setAttribute("aria-expanded", "false");
burger.setAttribute("aria-label", "Open menu");
burger.textContent = "☰";
}
burger.addEventListener("click", () => {
const open = !root.classList.contains("mobile-open");
if (!open) return closeMobile();
root.classList.add("mobile-open");
document.documentElement.classList.add("menu-lock");
scrim.classList.add("show");
burger.setAttribute("aria-expanded", "true");
burger.setAttribute("aria-label", "Close menu");
burger.textContent = "✕";
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenu(); closeMobile(); } });
window.addEventListener("resize", () => {
if (isDesktop()) closeMobile(); else closeMenu();
if (current) mega.style.height = panels.find(pn => pn.dataset.panel === current).offsetHeight + "px";
});

/* ---------- Scrolled state ---------- */
const onScroll = () => root.classList.toggle("scrolled", window.scrollY > 50);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Liquid glass on the centre pill ---------- */
if (window.liquidGlass) {
window.liquidGlass(root.querySelector(".nav-pill"), { scale: -22, chroma: 0, mapBlur: 6, blur: 8, saturate: 1.5, border: 0.12 });
}
})();
