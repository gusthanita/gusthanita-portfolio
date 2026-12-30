// Draws the home page and the project pages from content.js.
(function () {
  const { person, items, also, alsoHeading, plannerYear } = CONTENT;
  const main = document.getElementById("main");
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // h("a.link", { href }, child, ...) builds an element. Empty children are skipped.
  function h(spec, attrs, ...children) {
    const [tag, ...classes] = spec.split(".");
    const el = document.createElement(tag);
    if (classes.length) el.className = classes.join(" ");
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) el.setAttribute(k, v);
    el.append(...children.flat().filter((c) => c != null && c !== "" && c !== false));
    return el;
  }

  const CHARMS = {
    project: '<circle cx="20" cy="20" r="18" fill="url(#c-button)" stroke="#b9ab94"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#cdc1ac" stroke-width="1.5"/><g fill="#4a2f20"><circle cx="16" cy="16" r="2.3"/><circle cx="24" cy="16" r="2.3"/><circle cx="16" cy="24" r="2.3"/><circle cx="24" cy="24" r="2.3"/></g>',
    activity: '<path d="M20 6l4.2 8.8 9.6 1.3-7 6.7 1.7 9.6L20 27.8l-8.5 4.6 1.7-9.6-7-6.7 9.6-1.3z" fill="url(#c-star)" stroke="#e2a9a6" stroke-width="3" stroke-linejoin="round"/>',
    education: '<circle cx="20" cy="20" r="12" fill="url(#c-pearl)" stroke="#c9bfa6"/>',
    award: '<path d="M20 33C8 25 6 19 6 15a7 7 0 0 1 14-2 7 7 0 0 1 14 2c0 4-2 10-14 18z" fill="url(#c-heart)" stroke="#8f959e"/>'
  };
  function charm(kind) {
    const s = h("span.charm.charm-" + kind, { "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 40 40">' + (CHARMS[kind] || CHARMS.project) + "</svg>";
    return s;
  }
  const defs = h("div.defs", { "aria-hidden": "true" });
  const grad = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  defs.innerHTML = '<svg width="0" height="0"><defs>' + grad("c-button", "#fffdf6", "#ddd2bd") + grad("c-star", "#fbe3e0", "#eeb9b5") + grad("c-pearl", "#ffffff", "#ddd6bd") + grad("c-heart", "#f7f8fa", "#a4abb5") + "</defs></svg>";
  document.body.prepend(defs);

  const pageUrl = (item) => "project.html?p=" + encodeURIComponent(item.slug);
  const picture = (img, lazy) => h("img", { src: img.src, alt: img.alt, width: img.w, height: img.h, loading: lazy ? "lazy" : null });
  const linkList = (links) => links && links.length
    ? h("p.links", null, links.map((l) => h("span", null, h("a", { href: l.url }, l.label), l.note && ` (${l.note})`)))
    : null;
  const award = (text) => text && h("p.award", null, charm("award"), h("span", null, text));

  function planner() {
    const cells = MONTHS.map((name, i) => {
      const entries = items.filter((it) => (it.months || []).includes(i + 1)).reverse();
      return h("li", null,
        h("span.month", null, h("abbr", { title: name }, name.slice(0, 3))),
        entries.map((it) => {
          const text = it.shortTitle || it.title;
          return it.hasPage ? h("a.pen", { href: pageUrl(it) }, text) : h("span.pen", null, text);
        }));
    });
    const awards = items.filter((it) => it.award);
    return h("div.desk", null,
      h("div.cover", { "aria-hidden": "true" }, h("div.strap", null, charm("award"), charm("project"), charm("education"), charm("activity"))),
      h("section.sheet", { "aria-label": plannerYear + " at a glance" },
        h("h2", null, String(plannerYear)),
        h("ol.months", null, cells),
        h("div.sheet-awards", null, h("h3", null, "Awards"),
          h("ul", null, awards.map((it) => h("li", null, h("a.pen", { href: pageUrl(it) }, it.title), h("span", null, it.award)))))));
  }

  function timelineEntry(item) {
    const big = item.hasPage;
    const img = big && item.images && item.images[0];
    return h("li.entry" + (big ? ".entry-page" : ""), null,
      h("p.date", null, item.dateLabel),
      charm(item.kind),
      h("div.entry-body", null,
        h("div.entry-text", null,
          h("h3", null, big ? h("a", { href: pageUrl(item) }, item.title) : item.title),
          h("p", null, item.summary),
          award(item.award),
          big ? h("span.open", { "aria-hidden": "true" }, "Open project") : linkList(item.links)),
        img && h("div.photo", null, picture(img, true))));
  }

  const factList = (rows) => h("dl.facts", null, rows.map((r) => h("div", null, h("dt", null, r.label), h("dd", null, r.value))));

  function home() {
    const sorted = [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
    main.append(
      h("section.hero.leather", null,
        h("div.wrap.hero-grid", null,
          h("div.hero-text", null,
            h("h1", null, person.name),
            h("p.headline", null, person.headline),
            h("p", null, person.about),
            h("p.study", null, person.study),
            h("p.actions", null,
              h("a.btn", { href: "#timeline" }, "See the timeline"),
              h("a.btn.btn-line", { href: "mailto:" + person.email }, "Email me"))),
          planner())),
      h("section.timeline", { id: "timeline" },
        h("div.wrap", null,
          h("h2", null, "Timeline"),
          h("ol.cord", null, sorted.map(timelineEntry)),
          h("div.also", null,
            h("h2", null, alsoHeading),
            h("ul", null, also.map((a) => h("li", null, h("h3", null, a.title), h("p", null, a.note))))))),
      h("section.about", { id: "about" },
        h("div.wrap.about-grid", null,
          h("div", null, h("h2", null, "Study"), factList(person.facts)),
          h("div", null, h("h2", null, "Skills"), factList(person.skills)))));
  }

  function section(s) {
    return h("section", null,
      h("h2", null, s.heading),
      s.body && h("p", null, s.body),
      s.steps && h("ol.steps", null, s.steps.map((x) => h("li", null, h("strong", null, x.name), h("span", null, x.note)))),
      s.bullets && s.bullets.length && h("ul", null, s.bullets.map((b) => h("li", null, b))),
      s.after && h("p", null, s.after));
  }
  const figure = (img, lazy) => h("figure" + (img.h > img.w ? ".tall" : ""), null, h("div.photo", null, picture(img, lazy)), img.caption && h("figcaption", null, img.caption));

  function project(item) {
    document.title = item.title + " | " + person.name;
    document.querySelector('meta[name="description"]').content = item.summary;
    const images = item.images || [];
    const rows = [
      { label: "Date", value: item.dateLabel },
      { label: "Role", value: item.role },
      { label: "Team", value: item.team },
      { label: "Built with", value: (item.tech || []).join(", ") }
    ].filter((r) => r.value);
    const others = items.filter((it) => it.hasPage && it !== item);
    main.append(
      h("header.cover-page.leather", null,
        h("div.wrap", null,
          h("a.back", { href: "index.html#timeline" }, "Back to timeline"),
          h("h1", null, item.title),
          h("p.headline", null, item.summary),
          award(item.award),
          item.awardNote && h("p.award-note", null, item.awardNote))),
      h("article.wrap.project", null,
        images[0] && figure(images[0]),
        h("div.project-grid", null,
          h("aside", { "aria-label": "Project details" }, factList(rows), linkList(item.links)),
          h("div.prose", null, (item.sections || []).map(section))),
        images.length > 1 && h("div.gallery" + (images.length === 2 ? ".gallery-one" : ""), null, images.slice(1).map((i) => figure(i, true)))),
      h("nav.wrap.more", { "aria-label": "Other projects" },
        h("h2", null, "Other projects"),
        h("ul", null, others.map((it) => h("li", null, h("a", { href: pageUrl(it) }, it.title), h("p", null, it.summary)))),
        h("p", null, h("a", { href: "index.html#timeline" }, "Back to timeline"))));
  }

  function notFound() {
    document.title = "Project not found | " + person.name;
    main.append(h("section.wrap.missing", null,
      h("h1", null, "This project page does not exist"),
      h("p", null, "The link may be old or mistyped. Every project is on the timeline."),
      h("p", null, h("a.btn.btn-dark", { href: "index.html#timeline" }, "Go to the timeline"))));
  }

  document.getElementById("contact").append(
    h("div.wrap", null,
      h("h2", null, "Contact"),
      h("p.mail", null, h("a", { href: "mailto:" + person.email }, person.email)),
      h("p.links", null, person.links.map((l) => h("a", { href: l.url }, l.label)))));

  if (document.body.dataset.page === "home") home();
  else {
    const slug = new URLSearchParams(location.search).get("p");
    const item = items.find((it) => it.slug === slug && it.hasPage);
    item ? project(item) : notFound();
  }

  // The content is drawn after load, so jump to #timeline, #about or #contact here.
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    const jump = () => target.scrollIntoView({ behavior: "instant" });
    jump();
    // Text height changes when the web fonts arrive, so line it up once more.
    if (document.fonts) document.fonts.ready.then(jump);
  }
})();
