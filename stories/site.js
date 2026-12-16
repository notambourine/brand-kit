import beliefs from "../doctrine/SOUL.md?raw";
import culture from "../doctrine/CULTURE.md?raw";
import board from "./shipping.json";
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

function link(view, text = pages[view]) {
  const search = new URLSearchParams(location.search);
  const params = new URLSearchParams({ page: "site", view });
  if (search.get("globals")?.includes("theme:light")) params.set("light", "1");
  if (search.has("phone")) params.set("phone", "1");
  const current = search.get("screen") === view ? ' aria-current="page"' : "";
  return `<a href="/compare?${params}" target="_top"${current}>${text}</a>`;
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
        : "var(--bg-raised)";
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

function home({ category, heading, intro, services, contact, result }) {
  return `<main class="site-home">
    <h1><img src="/logo/lockup.svg" alt="NoTambourine" width="465" height="136"></h1>
    ${heatmap()}
    <div class="site-strip">
      ${link("velocity", "Shipping board →")}
      <span>${number(board.counts.merged.d7)} pull requests merged in 7 days</span>
      <span>${number(board.counts.deploy.d30)} production deploys in 30 days</span>
      ${snapshot}
    </div>
    <div class="site-split">
      <section>${category}<h2>${heading}</h2><p>${intro}</p><p>${services}</p>${contact}</section>
      <aside><p class="eyebrow">Recent work</p>${result}
        <details><summary>About the redesign</summary>
          <p>An ecommerce retailer moved to a new platform. Phones accounted for three quarters of visits. Paid shopping spend roughly doubled in the second week, so we can't attribute the increase in orders to the redesign alone.</p>
        </details>
      </aside>
    </div>
    <div class="site-strip"><span>The people you meet do the work</span><span>You keep what we build</span>${link("beliefs", "What we believe →")}</div>
  </main>`;
}

function shipping(contact) {
  const windows = {
    today: "Today",
    d7: "7 days",
    d30: "30 days",
    d90: "90 days",
    all: "Since Apr 2026",
  };
  const rows = {
    shipped: "Days we shipped",
    mergeWait: "Median time to merge",
    deploy: "Production deploys",
    merged: "Pull requests merged",
    opened: "Pull requests opened",
    issue: "Issues opened",
    commit: "Commits",
    lines_added: "Lines added",
    lines_removed: "Lines removed",
    ai_sessions: "Agent sessions",
    ai_tokens: "Agent tokens",
  };
  function metric(key, period) {
    if (key === "shipped")
      return `${board.shipped[period].days} of ${board.shipped[period].of}`;
    if (key === "mergeWait") {
      const seconds = board.mergeWait[period];
      return seconds == null ? "N/A" : (seconds / 3600).toFixed(1) + " h";
    }
    return number(board.counts[key][period]);
  }
  const events = {
    opened: "Pull request opened",
    merged: "Pull request merged",
    deploy: "Deployed to production",
    release: "Release published",
  };
  return `<main class="site-board">
    <p class="eyebrow">Shipping board</p>
    <h1>How often we <em>ship</em>.</h1>
    <p>In the 30 days ending ${date}, we shipped on ${board.shipped.d30.days} days. The median time from opening a pull request to merging it was ${metric("mergeWait", "d30")}.</p>
    <p>${snapshot}</p>
    <h2>Commits per day, past year</h2>${heatmap()}
    <div class="site-scroll" tabindex="0" role="region" aria-label="Shipping counts by period">
      <table><thead><tr><th scope="col">Activity</th>${Object.values(windows)
        .map((label) => `<th scope="col">${label}</th>`)
        .join("")}</tr></thead>
      <tbody>${Object.entries(rows)
        .map(
          ([key, label]) =>
            `<tr><th scope="row">${label}</th>${Object.keys(windows)
              .map((id) => `<td>${metric(key, id)}</td>`)
              .join("")}</tr>`,
        )
        .join("")}</tbody></table>
    </div>
    <h2>Recent activity · UTC</h2>
    <ul>${board.recent.map(({ ts, kind }) => `<li><time datetime="${utc(ts)}">${utc(ts).slice(11, 16)}</time> ${events[kind] ?? kind}</li>`).join("")}</ul>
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
  return `<main class="site-doc"><article class="nt-prose">${article}</article>${contact}</main>`;
}

export function sitePreview(copy) {
  const view = new URLSearchParams(location.search).get("screen") || "home";
  const logo = link(
    "home",
    '<img src="/logo/lockup.svg" alt="NoTambourine home" width="154" height="45">',
  );
  return `<div class="site-preview">
    <header class="nt-header">
      ${view === "home" ? "" : logo}
      <nav class="nt-header__links" aria-label="Primary">${nav.map((key) => link(key)).join("")}</nav>
      <a class="nt-header__cta nt-btn nt-btn--secondary nt-btn--sm" href="${origin}/tom" target="_blank" rel="noopener">Book a call</a>
    </header>
    ${view === "velocity" ? shipping(copy.contact) : nav.includes(view) ? reading(view, copy.contact) : home(copy)}
    ${footer(logo)}
  </div>`;
}
