/* ============================================================
VIVERAH GROUPS — PROJECT DATA (single source of truth)
Used by: index.html (project cards + header menu) and
property.html (detail page).
All figures below are SAMPLE DATA for prototyping. Replace
names, prices, unit counts, RERA numbers and coordinates with
verified project data before going live. property.html is set
to noindex until then.
============================================================ */
window.VG_PROJECTS = [
{
id: "project-one",
name: "Project One",
area: "Hebbal",
city: "North Bengaluru",
status: "New Launch",
possession: "Dec 2029",
rera: "RERA — VERIFY",
tagline: "Lake-facing residences minutes from the airport corridor.",
overview:
"Project One is a low-density community of four towers set around a central landscaped court. Every home is planned for cross-ventilation and daylight, with generous balconies facing the greens, a clubhouse built for everyday use and quick access to Manyata Tech Park and the airport road.",
hero: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2400&q=85",
gallery: [
"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
],
facts: { land: "6.2 acres", towers: "4 towers", floors: "G + 22", units: 420, openSpace: "72%" },
configs: [
{ type: "2 BHK", size: "1,140 – 1,260 sq ft", units: 180, available: 64, price: "₹1.12 Cr – ₹1.24 Cr", from: "₹1.12 Cr",
img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" },
{ type: "3 BHK", size: "1,580 – 1,720 sq ft", units: 200, available: 71, price: "₹1.55 Cr – ₹1.72 Cr", from: "₹1.55 Cr",
img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85" },
{ type: "3 BHK + Study", size: "1,860 – 1,950 sq ft", units: 40, available: 12, price: "₹1.86 Cr – ₹1.98 Cr", from: "₹1.86 Cr",
img: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85" }
],
amenities: {
"Leisure": ["Clubhouse", "Rooftop lounge", "Party hall", "Mini theatre"],
"Wellness": ["Swimming pool", "Gymnasium", "Yoga deck", "Jogging track"],
"Family": ["Children's play area", "Creche", "Senior citizen court", "Pet park"],
"Everyday": ["24×7 security & CCTV", "Power backup", "EV charging", "Convenience store"]
},
location: { lat: 13.0450, lng: 77.5920, address: "Hebbal, Bengaluru, Karnataka" },
nearby: [
{ name: "Manyata Tech Park", time: "10 min" },
{ name: "Hebbal Flyover (ORR)", time: "5 min" },
{ name: "Kempegowda International Airport", time: "35 min" },
{ name: "Hospitals & schools", time: "Within 3 km" }
]
},
{
id: "project-two",
name: "Project Two",
area: "Whitefield",
city: "East Bengaluru",
status: "Under Construction",
possession: "Jun 2028",
rera: "RERA — VERIFY",
tagline: "Walk-to-metro homes in the heart of the tech corridor.",
overview:
"Project Two brings compact, well-planned homes to Whitefield's most connected pocket. Three towers share a podium garden and an indoor-outdoor clubhouse, while the metro, IT parks and the city's busiest retail are all a short drive away.",
hero: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=2400&q=85",
gallery: [
"https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=85",
"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85"
],
facts: { land: "4.5 acres", towers: "3 towers", floors: "2B + G + 18", units: 312, openSpace: "68%" },
configs: [
{ type: "2 BHK", size: "1,080 – 1,180 sq ft", units: 168, available: 41, price: "₹98 L – ₹1.08 Cr", from: "₹98 L",
img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85" },
{ type: "3 BHK", size: "1,420 – 1,560 sq ft", units: 144, available: 37, price: "₹1.32 Cr – ₹1.46 Cr", from: "₹1.32 Cr",
img: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85" }
],
amenities: {
"Leisure": ["Clubhouse", "Co-working lounge", "Indoor games", "Amphitheatre"],
"Wellness": ["Swimming pool", "Gymnasium", "Half basketball court", "Cycling track"],
"Family": ["Children's play area", "Toddlers' zone", "Reading room", "Landscaped podium"],
"Everyday": ["24×7 security & CCTV", "Power backup", "EV charging", "Visitor parking"]
},
location: { lat: 12.9698, lng: 77.7500, address: "Whitefield, Bengaluru, Karnataka" },
nearby: [
{ name: "Whitefield Metro Station", time: "8 min" },
{ name: "ITPL Tech Park", time: "10 min" },
{ name: "Phoenix Marketcity", time: "15 min" },
{ name: "Hospitals & schools", time: "Within 3 km" }
]
},
{
id: "project-three",
name: "Project Three",
area: "Sarjapur Road",
city: "South-East Bengaluru",
status: "Coming Soon",
possession: "Mar 2030",
rera: "RERA — VERIFY",
tagline: "Large-format residences for families who want room to grow.",
overview:
"Project Three is designed around space: larger homes, fewer units per floor and wide private decks. Two towers sit on a landscaped site with a full-size clubhouse and sports courts, close to Sarjapur Road's schools and tech campuses.",
hero: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=85",
gallery: [
"https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=85",
"https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
],
facts: { land: "5.1 acres", towers: "2 towers", floors: "G + 26", units: 208, openSpace: "75%" },
configs: [
{ type: "3 BHK", size: "1,720 – 1,880 sq ft", units: 128, available: 128, price: "₹1.68 Cr – ₹1.84 Cr", from: "₹1.68 Cr",
img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85" },
{ type: "4 BHK", size: "2,340 – 2,560 sq ft", units: 80, available: 80, price: "₹2.35 Cr – ₹2.58 Cr", from: "₹2.35 Cr",
img: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=85" }
],
amenities: {
"Leisure": ["Grand clubhouse", "Banquet hall", "Library lounge", "Barbecue deck"],
"Wellness": ["Infinity pool", "Gymnasium & spa", "Tennis court", "Squash court"],
"Family": ["Children's play area", "Splash pool", "Senior citizen court", "Pet park"],
"Everyday": ["24×7 security & CCTV", "Power backup", "EV charging", "Concierge desk"]
},
location: { lat: 12.9100, lng: 77.6860, address: "Sarjapur Road, Bengaluru, Karnataka" },
nearby: [
{ name: "Outer Ring Road", time: "12 min" },
{ name: "Tech campuses on Sarjapur Road", time: "10 min" },
{ name: "International schools", time: "Within 4 km" },
{ name: "Kempegowda International Airport", time: "60 min" }
]
}
];

/* Helper: config summary like "2 & 3 BHK" */
window.VG_bhkLabel = function (p) {
const nums = [];
p.configs.forEach(c => { const n = parseInt(c.type, 10); if (!nums.includes(n)) nums.push(n); });
return nums.join(" & ") + " BHK";
};

/* Helper: resize an Unsplash URL (auto=format already serves WebP/AVIF) */
window.VG_img = function (url, w, q) {
return String(url).replace(/([?&])w=\d+/, "$1w=" + w).replace(/([?&])q=\d+/, "$1q=" + (q || 72));
};

/* Helper: responsive srcset for an Unsplash URL */
window.VG_srcset = function (url, widths) {
return (widths || [640, 960, 1400]).map(w => window.VG_img(url, w) + " " + w + "w").join(", ");
};

/* Descriptive alt text per photo (keyed by Unsplash photo id) */
window.VG_ALT = {
"1600607687920-4e2a09cf159d": "open-plan dining and living area with glass partitions",
"1600585154340-be6161a56a0c": "modern two-storey home with glass facade and garden at dusk",
"1600566753190-17f0baa2a6c3": "contemporary home with timber facade and cantilevered roof",
"1600607688969-a5bfcd646154": "modern house with timber and black cladding beside a large tree",
"1511818966892-d7d671e672a2": "glass high-rise towers seen from street level",
"1494526585095-c41746248156": "townhouse entrance lit at dusk",
"1600210492486-724fe5c67fb0": "bright living room with leather sofa and gallery wall",
"1600585154526-990dced4db0d": "modern residential building facade with timber screens at dusk",
"1600566753051-f0b89df2dd90": "bedroom with floor-to-ceiling windows and timber panelling"
};
window.VG_alt = function (url, prefix) {
const m = String(url).match(/photo-([\w-]+?)\?/);
const d = (m && window.VG_ALT[m[1]]) || "residential property";
return (prefix ? prefix + " — " : "") + d;
};
