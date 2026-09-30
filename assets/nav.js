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
const h = (hash) => (onHome ? "" : "/") + hash;
const p = (id) => "/property?id=" + encodeURIComponent(id);
const projects = window.VG_PROJECTS || [];
const feat = projects[0];

const MENU = [
{
key: "properties", label: "Properties", href: h("#projects"),
cols: [
{ label: "Featured properties", big: true,
links: [
{ text: "Modern 3 BHK Residence", href: h("#projects") },
{ text: "Private Garden Villa", href: h("#projects") },
{ text: "Residential Plot", href: h("#projects") }
] },
{ label: "Search", links: [
{ text: "Property type", href: h("#projects") },
{ text: "Location", href: h("#projects") },
{ text: "Budget", href: h("#projects") }
] },
{ label: "Enquire", note: "Explore apartments, villas, plots and homes from developers and property partners.", links: [{ text: "Search", href: h("#projects") }] }
]
},
{
key: "types", label: "Property Types", href: h("#projects"),
cols: [
{ label: "Explore by property type", big: true,
links: [
{ text: "Apartments", href: h("#buyers") },
{ text: "Villas", href: h("#buyers") },
{ text: "Plots", href: h("#buyers") },
{ text: "Homes", href: h("#buyers") }
] },
{ label: "Property types", links: [
{ text: "New & upcoming residential projects", href: h("#buyers") },
{ text: "Independent and gated-community villas", href: h("#buyers") },
{ text: "Residential plots and land opportunities", href: h("#buyers") },
{ text: "Independent and resale properties", href: h("#buyers") }
] },
{ label: "Looking for your next property?", note: "Tell us what you're looking for. Our team will get in touch to understand your requirements.", links: [{ text: "Enquire", href: h("#contact") }] }
]
},
{
key: "about", label: "About", href: h("#about"),
cols: [
{ label: "Simple from start to finish.", big: true,
links: [
{ text: "Discover", href: h("#about") },
{ text: "Enquire", href: h("#contact") },
{ text: "Visit", href: h("#about") },
{ text: "Purchase", href: h("#about") }
] },
{ label: "How it works", links: [
{ text: "Explore properties that match your location, type and budget.", href: h("#about") },
{ text: "Tell us what you're looking for and our team follows up.", href: h("#contact") },
{ text: "We coordinate the property information and site visit.", href: h("#about") },
{ text: "Proceed directly with the relevant property partner.", href: h("#about") }
] }
]
},
{
key: "partner", label: "Partner With Us", href: h("#journal"),
cols: [
{ label: "For builders & property owners", big: true,
links: [
{ text: "Have a property to sell?", href: h("#journal") },
{ text: "Partner With Us", href: h("#journal") }
] },
{ label: "Our partner process", links: [
{ text: "Property → Enquiry → Sales → Site Visit", href: h("#journal") },
{ text: "Share your inventory, pricing and project information.", href: h("#journal") }
] },
{ label: "Partner With Us", note: "Partner with Vivera Groups to showcase your residential inventory and generate buyer enquiries through our digital sales funnel.", links: [{ text: "Partner With Us", href: h("#contact") }] }
]
},
{
key: "contact", label: "Contact", href: h("#contact"),
cols: [
{ label: "Let's talk", big: true,
links: [
{ text: "Looking for your next property?", href: h("#contact") },
{ text: "Submit Enquiry", href: h("#contact") }
] },
{ label: "Contact", links: [
{ text: "WhatsApp", href: h("#contact") },
{ text: "Email", href: h("#contact") }
] }
]
}
];

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;"
}[c]));

const linkList = (links, big) => links.length
? `<ul class="mega-list${big ? " big" : ""}">${links.map(l =>
`<li><a href="${esc(l.href)}">${esc(l.text)}${l.sub ? `<small>${esc(l.sub)}</small>` : ""}</a></li>`
).join("")}</ul>`
: "";

const col = (c, i) => `
<div class="mega-col" style="--i:${i}">
<p class="mega-label">${esc(c.label)}</p>
${c.note ? `<p class="mega-note">${esc(c.note)}</p>` : ""}
${c.feature ? `<a class="mega-feature" href="${esc(c.feature.href)}"><img src="${esc(c.feature.img)}" alt="${esc(c.feature.alt)}" width="640" height="427" loading="lazy" decoding="async"><span><strong>${esc(c.feature.title)}</strong>${esc(c.feature.sub)}</span></a>` : ""}
${c.links ? linkList(c.links, c.big) : ""}
</div>`;

root.className = "site-nav";

root.innerHTML = `
<div class="nav-bar">
<a class="logo" href="${onHome ? "#home" : "/"}" aria-label="Vivera Groups — home">
<img src="/logo-mark.png" alt="" width="29" height="29"
style="width:29px;height:29px;object-fit:contain;flex-shrink:0">
Vivera Groups
</a>

<ul class="nav-pill">
${MENU.map(m => `
<li>
<a class="nav-link"
data-menu="${m.key}"
href="${esc(m.href)}"
aria-haspopup="true"
aria-expanded="false">
${esc(m.label)}
</a>
</li>
`).join("")}
</ul>

<div class="nav-right">
<a class="nav-cta" href="${h("#contact")}">Enquire</a>
<button class="mobile-menu" type="button"
aria-label="Open menu"
aria-expanded="false">☰</button>
</div>
</div>

<div class="mega" id="mega">
${MENU.map(m =>
`<div class="mega-panel" data-panel="${m.key}">
${m.cols.map(col).join("")}
</div>`
).join("")}
</div>

<div class="mobile-sheet">
${MENU.map(m =>
`<details>
<summary>${esc(m.label)}</summary>
<ul>
${m.cols.flatMap(c => c.links || []).map(l =>
`<li><a href="${esc(l.href)}">${esc(l.text)}</a></li>`
).join("")}
</ul>
</details>`
).join("")}
</div>`;

const scrim = document.createElement("div");
scrim.className = "nav-scrim";
document.body.appendChild(scrim);

const mega = root.querySelector(".mega");
const links = [...root.querySelectorAll(".nav-link")];
const panels = [...root.querySelectorAll(".mega-panel")];
const burger = root.querySelector(".mobile-menu");
const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;

let current = null,
openTimer = null,
closeTimer = null,
lastPointer = "mouse";

function openMenu(key) {
clearTimeout(closeTimer);

if (current === key) return;

current = key;

panels.forEach(pn =>
pn.classList.toggle("show", pn.dataset.panel === key)
);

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

links.forEach(l => {
l.classList.remove("active");
l.setAttribute("aria-expanded", "false");
});
}

links.forEach(l => {

l.addEventListener("pointerenter", (e) => {

lastPointer = e.pointerType;

if (e.pointerType !== "mouse" || !isDesktop()) return;

clearTimeout(openTimer);

if (current) {
openMenu(l.dataset.menu);
} else {
openTimer = setTimeout(
() => openMenu(l.dataset.menu),
90
);
}

});

l.addEventListener("pointerdown", (e) => {
lastPointer = e.pointerType;
});

l.addEventListener("pointerleave", () => {
clearTimeout(openTimer);
});

l.addEventListener("click", (e) => {

if (
isDesktop() &&
lastPointer !== "mouse" &&
current !== l.dataset.menu
) {
e.preventDefault();
openMenu(l.dataset.menu);
return;
}

closeMenu();

});

l.addEventListener("focus", () => {
if (isDesktop()) openMenu(l.dataset.menu);
});

});

root.addEventListener("pointerleave", (e) => {

if (e.pointerType !== "mouse") return;

closeTimer = setTimeout(closeMenu, 160);

});

root.addEventListener("pointerenter", () =>
clearTimeout(closeTimer)
);

root.addEventListener("focusout", (e) => {

if (!root.contains(e.relatedTarget)) {
closeMenu();
}

});

scrim.addEventListener("click", () => {
closeMenu();
closeMobile();
});

root.querySelectorAll(".mega a, .mobile-sheet a")
.forEach(a =>
a.addEventListener("click", () => {
closeMenu();
closeMobile();
})
);

function closeMobile() {

root.classList.remove("mobile-open");

document.documentElement.classList.remove("menu-lock");

scrim.classList.remove("show");

burger.setAttribute("aria-expanded", "false");

burger.setAttribute(
"aria-label",
"Open menu"
);

burger.textContent = "☰";
}

burger.addEventListener("click", () => {

const open =
!root.classList.contains("mobile-open");

if (!open) return closeMobile();

root.classList.add("mobile-open");

document.documentElement.classList.add("menu-lock");

scrim.classList.add("show");

burger.setAttribute(
"aria-expanded",
"true"
);

burger.setAttribute(
"aria-label",
"Close menu"
);

burger.textContent = "✕";
});

document.addEventListener("keydown", (e) => {

if (e.key === "Escape") {
closeMenu();
closeMobile();
}

});

window.addEventListener("resize", () => {

if (isDesktop()) {
closeMobile();
} else {
closeMenu();
}

if (current) {
mega.style.height =
panels.find(
pn => pn.dataset.panel === current
).offsetHeight + "px";
}

});

const onScroll = () =>
root.classList.toggle(
"scrolled",
window.scrollY > 50
);

window.addEventListener(
"scroll",
onScroll,
{ passive: true }
);

onScroll();

if (window.liquidGlass) {

window.liquidGlass(
root.querySelector(".nav-pill"),
{
scale: -22,
chroma: 0,
mapBlur: 6,
blur: 8,
saturate: 1.5,
border: 0.12
}
);

}

})();