// Renders the homepage and project pages from data/site.js and data/projects.js.
// You shouldn't need to edit this file to add projects.

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const boldMe = (authors) => esc(authors).replace(/M\. Wang/g, "<strong>M. Wang</strong>");

const ext = (url) => /^https?:|^mailto:/.test(url);
const linkAttrs = (url) => (ext(url) || /\.pdf$/i.test(url) ? ' target="_blank" rel="noopener"' : "");

// Cover image with a tidy fallback when the file isn't there yet.
function cover(p, cls) {
  const src = cls === "card-cover" && p.cardCover ? p.cardCover : p.cover;
  const initials = esc(p.title.split(/[\s-]+/).filter((w) => /^[A-Z0-9]/.test(w)).slice(0, 2).map((w) => w[0]).join(""));
  return `<div class="${cls}" data-initials="${initials}">
    ${src ? `<img src="${esc(src)}" alt="" loading="lazy" onerror="this.remove()">` : ""}
  </div>`;
}

function common() {
  document.getElementById("brand").textContent = SITE.name;
  const f = document.getElementById("footer");
  f.innerHTML = `<span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span>
    <span class="footer-links">${SITE.links
      .map((l) => `<a href="${esc(l.url)}"${linkAttrs(l.url)}>${esc(l.label)}</a>`)
      .join("")}</span>`;
}

function renderHome() {
  common();
  document.getElementById("hero").innerHTML = `
    ${SITE.photo ? `<img class="headshot" src="${esc(SITE.photo)}" alt="${esc(SITE.name)}" onerror="this.remove()">` : ""}
    <div>
      <h1>${esc(SITE.name)}</h1>
      <p class="tagline">${esc(SITE.tagline)}</p>
      <p class="intro">${esc(SITE.intro)}</p>
      <div class="chips">${SITE.interests.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <div class="buttons">${SITE.links
        .map((l) => `<a class="btn" href="${esc(l.url)}"${linkAttrs(l.url)}>${esc(l.label)}</a>`)
        .join("")}</div>
    </div>`;

  const GROUPS = [
    { key: "internship", id: "internships", title: "Internships" },
    { key: "research", id: "research", title: "Research" },
    { key: "project", id: "projects", title: "Projects" },
  ];
  document.getElementById("groups").innerHTML = GROUPS.map((g) => {
    const items = PROJECTS.filter((p) => !p.hidden && (p.category || "project") === g.key);
    if (!items.length) return "";
    return `<section id="${g.id}"><h2 class="section-title">${g.title}</h2><div class="grid">${items
      .map(
        (p) => `
      <a class="card" href="project.html?id=${encodeURIComponent(p.id)}">
        ${cover(p, "card-cover")}
        <div class="card-body">
          <div class="meta">${[p.org, p.dates].filter(Boolean).map(esc).join(" · ")}</div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.cardSummary || p.summary)}</p>
          <div class="tags">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        </div>
      </a>`
      )
      .join("")}</div></section>`;
  }).join("");

  const aw = document.getElementById("award-list");
  if (aw && SITE.awards)
    aw.innerHTML = SITE.awards
      .map((a) => `<li><div class="pub-title">${esc(a.title)}</div><div class="pub-authors">${esc(a.detail)}</div></li>`)
      .join("");

  document.getElementById("pub-list").innerHTML = SITE.publications
    .map(
      (x) => `
    <li>
      <div class="pub-title">${esc(x.title)}</div>
      <div class="pub-authors">${boldMe(x.authors)}</div>
      <div class="pub-venue">${esc(x.venue)}</div>
      ${
        x.pdf || x.link
          ? `<div class="pub-links">${x.pdf ? `<a href="${esc(x.pdf)}" target="_blank" rel="noopener">PDF</a>` : ""}${
              x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">Link</a>` : ""
            }</div>`
          : ""
      }
    </li>`
    )
    .join("");

  // Sections are drawn by script, so jump to #research etc. once they exist.
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) requestAnimationFrame(() => t.scrollIntoView());
  }
}

function mediaBlock(m) {
  const cap = m.caption ? `<figcaption>${esc(m.caption)}</figcaption>` : "";
  switch (m.type) {
    case "image":
      return `<figure class="media"><a href="${esc(m.src)}" target="_blank" rel="noopener"><img src="${esc(
        m.src
      )}" alt="${esc(m.caption)}" loading="lazy"></a>${cap}</figure>`;
    case "video":
      return `<figure class="media"><video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} controls playsinline preload="metadata"${
        m.loop ? " autoplay muted loop" : ""
      }></video>${cap}</figure>`;
    case "youtube":
      return `<figure class="media"><div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/${esc(m.id)}${m.start ? `?start=${+m.start}` : ""}" title="${esc(m.caption || "Video")}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe></div>${cap}</figure>`;
    case "drive":
      return `<figure class="media"><div class="embed"><iframe src="https://drive.google.com/file/d/${esc(
        m.id
      )}/preview" title="${esc(m.caption || "Video")}" allow="autoplay; fullscreen" loading="lazy"></iframe></div>${cap}</figure>`;
    case "pdf":
      return `<figure class="media pdf"><object data="${esc(m.src)}" type="application/pdf"><p>
        <a href="${esc(m.src)}" target="_blank" rel="noopener">Open the PDF</a></p></object>
        <figcaption>${esc(m.caption || "")} <a href="${esc(m.src)}" target="_blank" rel="noopener">Open full screen ↗</a></figcaption></figure>`;
    case "link":
      return `<p class="inline-link"><a class="btn" href="${esc(m.url)}"${linkAttrs(m.url)}>${esc(m.label)}</a></p>`;
    default:
      return "";
  }
}

// Groups runs of photos into a grid (or a slideshow when the section's heading has
// layout: "carousel"); "heading" items start a new section.
function carousel(items) {
  const slides = items
    .map(
      (m, i) => `<figure class="slide${i ? "" : " active"}">
        ${m.type === "video"
          ? `<video src="${esc(m.src)}"${m.poster ? ` poster="${esc(m.poster)}"` : ""} controls playsinline muted preload="metadata"${m.loop ? " loop" : ""}></video>`
          : `<a href="${esc(m.src)}" target="_blank" rel="noopener"><img src="${esc(m.src)}" alt="${esc(m.caption)}" loading="lazy"></a>`}
        <figcaption>${esc(m.caption || "")}</figcaption></figure>`
    )
    .join("");
  const dots = items.map((_, i) => `<button class="dot${i ? "" : " active"}" aria-label="Photo ${i + 1}" data-go="${i}"></button>`).join("");
  return `<div class="carousel">
    <div class="slides">${slides}
      <button class="nav prev" aria-label="Previous photo">&#8249;</button>
      <button class="nav next" aria-label="Next photo">&#8250;</button>
      <span class="count">1 / ${items.length}</span>
    </div>
    <div class="dots">${dots}</div>
  </div>`;
}

function renderMedia(items, start = "grid") {
  let html = "", photos = [], mode = start;
  const flush = () => {
    if (photos.length)
      html += mode === "carousel" ? carousel(photos)
        : mode === "pair" ? `<div class="pair">${photos.map(mediaBlock).join("")}</div>`
        : mode === "cameras" ? `<div class="cams">${photos.map(mediaBlock).join("")}</div>`
        : `<div class="photos${photos.length === 1 ? " single" : ""}">${photos.map(mediaBlock).join("")}</div>`;
    photos = [];
  };
  for (const m of items) {
    if (m.type === "image" || (m.type === "video" && (mode === "carousel" || mode === "pair"))) { photos.push(m); continue; }
    flush();
    if (m.type === "heading") {
      mode = ["carousel", "cameras", "pair"].includes(m.layout) ? m.layout : "grid";
      html += `<div class="media-heading"><h2 class="section-title">${esc(m.text)}</h2>${m.note ? `<p class="media-note">${esc(m.note)}</p>` : ""}</div>`;
    } else html += mediaBlock(m);
  }
  flush();
  return html;
}

// Slideshow controls (arrows, dots, keyboard, swipe).
function show(c, i) {
  const slides = c.querySelectorAll(".slide"), dots = c.querySelectorAll(".dot"), n = slides.length;
  i = (i + n) % n;
  slides.forEach((s, k) => {
    s.classList.toggle("active", k === i);
    const v = s.querySelector("video");
    if (v && k !== i) v.pause();
  });
  dots.forEach((d, k) => d.classList.toggle("active", k === i));
  c.querySelector(".count").textContent = `${i + 1} / ${n}`;
  c.dataset.i = i;
}
document.addEventListener("click", (e) => {
  const c = e.target.closest(".carousel");
  if (!c) return;
  const i = +(c.dataset.i || 0);
  if (e.target.closest(".next")) show(c, i + 1);
  else if (e.target.closest(".prev")) show(c, i - 1);
  else if (e.target.dataset.go) show(c, +e.target.dataset.go);
});
document.addEventListener("keydown", (e) => {
  const c = document.activeElement && document.activeElement.closest && document.activeElement.closest(".carousel");
  if (!c) return;
  if (e.key === "ArrowRight") show(c, +(c.dataset.i || 0) + 1);
  if (e.key === "ArrowLeft") show(c, +(c.dataset.i || 0) - 1);
});
let touchX = null;
document.addEventListener("touchstart", (e) => { if (e.target.closest(".carousel")) touchX = e.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", (e) => {
  const c = e.target.closest(".carousel");
  if (!c || touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX; touchX = null;
  if (Math.abs(dx) > 40) show(c, +(c.dataset.i || 0) + (dx < 0 ? 1 : -1));
});

function renderProject() {
  common();
  const id = new URLSearchParams(location.search).get("id");
  const p = PROJECTS.find((x) => x.id === id);
  const el = document.getElementById("project");
  if (!p) {
    el.innerHTML = `<p class="back"><a href="index.html">← All projects</a></p><h1>Project not found</h1>`;
    return;
  }
  document.title = `${p.title} — ${SITE.name}`;
  const links = (p.media || []).filter((m) => m.type === "link" && !m.inline);
  const media = (p.media || []).filter((m) => m.type !== "link" || m.inline);
  el.innerHTML = `
    ${(() => {
      const par = p.parent && PROJECTS.find((x) => x.id === p.parent);
      return par
        ? `<p class="back"><a href="project.html?id=${encodeURIComponent(par.id)}">← ${esc(par.org || par.title)}</a></p>`
        : (() => {
            const [hash, label] = { internship: ["internships", "All internships"], research: ["research", "All research"] }[p.category] || ["projects", "All projects"];
            return `<p class="back"><a href="index.html#${hash}">← ${label}</a></p>`;
          })();
    })()}
    <div class="meta">${[p.role, p.org, p.location, p.dates].filter(Boolean).map(esc).join(" · ")}</div>
    <h1>${esc(p.title)}</h1>
    ${p.advisors ? `<p class="advisors">${esc(p.advisors)}</p>` : ""}
    ${p.portfolio ? `<p class="portfolio-link"><a href="${esc(p.portfolio.url)}" target="_blank" rel="noopener">${esc(p.portfolio.label || "View portfolio")} ↗</a></p>` : ""}
    <p class="lede">${esc(p.summary)}</p>
    <div class="tags">${(p.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    ${
      links.length
        ? `<div class="buttons">${links
            .map((l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
            .join("")}</div>`
        : ""
    }
    ${cover(p, "project-cover")}
    ${
      p.highlights?.length
        ? `<h2 class="section-title">Contributions</h2><ul class="highlights">${p.highlights
            .map((h) => `<li>${esc(h)}</li>`)
            .join("")}</ul>`
        : ""
    }
    ${
      p.children?.length
        ? `<h2 class="section-title">Projects</h2><div class="children">${p.children
            .map((c) => {
              const k = PROJECTS.find((x) => x.id === c.id);
              if (!k) return "";
              return `<a class="card child" href="project.html?id=${encodeURIComponent(k.id)}">
                ${cover(k, "card-cover")}
                <div class="card-body"><h3>${esc(k.title)}</h3><p>${esc(c.blurb || k.summary)}</p>
                <span class="more">View project →</span></div></a>`;
            })
            .join("")}</div>`
        : ""
    }
    ${(p.sections || [])
      .map(
        (sec) =>
          `<h2 class="section-title">${esc(sec.heading)}</h2><ul class="highlights">${sec.bullets
            .map((h) => `<li>${esc(h)}</li>`)
            .join("")}</ul>${sec.media ? `<div class="gallery section-media">${renderMedia(sec.media, sec.layout)}</div>` : ""}${sec.link ? `<p class="inline-link"><a class="btn" href="${esc(sec.link.url)}"${linkAttrs(sec.link.url)}>${esc(sec.link.label)}</a></p>` : ""}`
      )
      .join("")}
    ${
      p.recognition?.length
        ? `<h2 class="section-title">Presentations, Publications &amp; Awards</h2><ul class="highlights">${p.recognition
            .map((h) => `<li>${esc(h)}</li>`)
            .join("")}</ul>`
        : ""
    }
    ${media.length ? (media[0].type === "heading" ? "" : `<h2 class="section-title">Media</h2>`) + `<div class="gallery">${renderMedia(media)}</div>` : ""}
    ${
      p.toolkit
        ? `<h2 class="section-title">Tools &amp; Skills</h2><dl class="toolkit">${Object.entries(p.toolkit)
            .map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v.map((t) => `<span>${esc(t)}</span>`).join("")}</dd>`)
            .join("")}</dl>`
        : ""
    }
  `;
}
