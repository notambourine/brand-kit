import homepage from "../examples/home.html?raw";
import beliefs from "../doctrine/SOUL.md?raw";
import culture from "../doctrine/CULTURE.md?raw";
import board from "./shipping.json";
import shippingTable from "./shipping-table.html?raw";
import "./site.css";

const origin = "https://notambourine.com";
const utc = (seconds) => new Date(seconds * 1000).toISOString();
const date = utc(board.generatedAt).slice(0, 10);
const number = (n) => n.toLocaleString("en-US");
const snapshot = `<a href="${origin}/velocity" target="_blank" rel="noopener">Board snapshot · ${date} ↗</a>`;

const pages = {
  home: "NoTambourine",
  beliefs: "What we believe",
  culture: "How we work",
  velocity: "Shipping board",
};

function link(view, text = pages[view], className = "") {
  const search = new URLSearchParams(location.search);
  const params = new URLSearchParams({ page: "site", view });
  if (search.get("globals")?.includes("theme:light")) params.set("light", "1");
  if (search.has("phone")) params.set("phone", "1");
  const current = search.get("screen") === view ? ' aria-current="page"' : "";
  return `<a href="/compare?${params}" target="_top"${className ? ` class="${className}"` : ""}${current}>${text}</a>`;
}

function heatmap() {
  const { startDay, counts } = board.heatmap;
  const active = counts.filter(Boolean).sort((a, b) => a - b);
  const cuts = [1, 2, 3, 4, 5].map(
    (i) => active[Math.floor((active.length * i) / 6)],
  );
  const days = counts.map((value, i) => ({
    value,
    day: utc((startDay + i) * 86400).slice(0, 10),
  }));
  const peaks = new Map();
  for (const { value, day } of days) {
    const month = day.slice(0, 7);
    peaks.set(month, Math.max(peaks.get(month) ?? 0, value));
  }
  const cells = days.map(({ value, day }, i) => {
    const peak = value > cuts[2] && value === peaks.get(day.slice(0, 7));
    const shade = [24, 38, 53, 68, 84, 100][
      cuts.filter((cut) => value > cut).length
    ];
    const fill = peak
      ? "var(--fg1)"
      : value
        ? `color-mix(in srgb,var(--accent) ${shade}%, var(--bg))`
        : "var(--line)";
    return `<rect x="${Math.floor(i / 7) * 12}" y="${(i % 7) * 12}" width="10" height="10" rx="2" fill="${fill}"><title>${day} · ${value} commits</title></rect>`;
  });
  return `<svg class="site-heat" viewBox="0 0 ${Math.ceil(counts.length / 7) * 12 - 2} 82" role="img" aria-label="Daily commits from ${days[0].day} to ${date}. ${number(board.counts.commit.d30)} commits in the last 30 days.">${cells.join("")}</svg>`;
}

const nav = ["beliefs", "culture", "velocity"];
function footer(logo) {
  const groups = {
    Tools: {
      Diff: "/diff",
      Format: "/format",
      "Markdown to Slack": "/slack",
      share: "https://share.notambourine.com/",
      notamb: "https://notamb.notambourine.com/",
      "Shopify CLI condom": "https://shopify-cli-condom.notambourine.com/",
    },
    "Open source": Object.fromEntries(
      [
        "metafields",
        "brand-kit",
        "agent-plugins",
        "umami-shopify",
        "wormhook",
        "fleet-actions",
        "hermes-agent-template",
      ].map((repo) => [repo, "https://github.com/notambourine/" + repo]),
    ),
    "Book a call": { Tom: "/tom", Sara: "/sara", Emily: "/emily" },
  };
  function group(title, links) {
    return `<div><p class="nt-footer__label">${title}</p><ul>${links.map((a) => `<li>${a}</li>`).join("")}</ul></div>`;
  }
  return `<footer class="nt-footer">${logo}
    <nav class="nt-footer__groups" aria-label="Site">
    ${group(
      "About",
      nav.map((view) => link(view)),
    )}
    ${Object.entries(groups)
      .map(([title, links]) =>
        group(
          title,
          Object.entries(links).map(
            ([name, url]) =>
              `<a href="${new URL(url, origin)}" target="_blank" rel="noopener">${name}</a>`,
          ),
        ),
      )
      .join("")}
    </nav><p class="nt-footer__legal">© ${new Date().getFullYear()} NoTambourine</p>
  </footer>`;
}

function commitsAWeek(month) {
  const days = board.heatmap.counts.filter((_, i) =>
    new Date((board.heatmap.startDay + i) * 864e5)
      .toISOString()
      .startsWith(month),
  );
  return Math.round((days.reduce((a, b) => a + b, 0) / days.length) * 7);
}

function home(header, foot) {
  const [april, november] = ["2026-04", "2026-11"].map(commitsAWeek);
  const activity = `<section class="nt-band theme-light"><div class="nt-wrap">
    <h2>We shipped on ${board.shipped.d30.days} of the past 30 days</h2>
    <div class="nt-figures">
      <div><b>${april}</b>commits a week in April</div>
      <div><b>${november}</b>commits a week in November</div>
    </div>
    ${heatmap()}
    <p class="nt-source">Commits a day over the past year. ${snapshot}</p>
  </div></section>`;
  return homepage
    .replace("<!-- Header -->", () => header)
    .replace(/<!-- Shipping board[^>]*-->/, () => activity)
    .replace("<!-- Footer -->", () => foot)
    .replace('href="/tom"', `href="${origin}/tom"`)
    .replace(/<a href="\/beliefs">[^<]+<\/a>/, () => link("beliefs"));
}

function shipping(contact) {
  return `<main class="site-board">
    <header class="nt-board-intro">
    <h1>We like launch days. <br>We have a lot of them.</h1>
    <p>Some are the big one you've been planning for months. Some are a small fix you asked for on Tuesday. In the 30 days ending ${date}, we shipped on ${board.shipped.d30.days} days.</p></header>
    <h2>A year of work, day by day</h2>${heatmap()}
    <p class="nt-source">Commits per day, across client work and our own tools. ${snapshot}</p>
    ${shippingTable}
    ${contact}
  </main>`;
}

function reading(view, contact) {
  const source = view === "beliefs" ? beliefs : culture;
  const article = source
    .trim()
    .split(/\n\n+/)
    .map((block) => {
      const text = block
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replace(/_([^_]+)_/g, "<em>$1</em>");
      if (text.startsWith("# ")) return `<h1>${text.slice(2)}</h1>`;
      if (text.startsWith("## ")) return `<h2>${text.slice(3)}</h2>`;
      if (text.startsWith("- "))
        return `<ul>${text
          .slice(2)
          .split("\n- ")
          .map((item) => `<li>${item}</li>`)
          .join("")}</ul>`;
      if (text.startsWith("["))
        return link(view === "beliefs" ? "culture" : "beliefs");
      return `<p>${text}</p>`;
    })
    .join("");
  return `<main class="nt-reading"><article class="nt-prose">${article}</article>${contact}</main>`;
}

export function sitePreview(contact) {
  const view = new URLSearchParams(location.search).get("screen") || "home";
  const logo = link(
    "home",
    '<img src="/logo/lockup.svg" alt="NoTambourine home" width="465" height="136">',
    "nt-brand",
  );
  const header = `<header class="nt-header">
      ${logo}
      <nav class="nt-header__links" aria-label="Primary">${nav.map((key) => link(key)).join("")}</nav>
      <a class="nt-header__cta nt-btn nt-btn--secondary nt-btn--sm" href="${origin}/tom" target="_blank" rel="noopener">Book a call</a>
    </header>`;
  if (!nav.includes(view)) return home(header, footer(logo));
  return `<div class="site-preview">
    ${header}
    ${view === "velocity" ? shipping(contact) : reading(view, contact)}
    ${footer(logo)}
  </div>`;
}
