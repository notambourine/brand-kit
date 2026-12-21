import "./home.css";
import { sitePreview } from "./site.js";

export default {
  title: "Exploration/Home",
  parameters: { layout: "fullscreen" },
  tags: ["!autodocs"],
};

const site = "https://notambourine.com";
const contact = `<a class="nt-btn nt-btn--primary nt-btn--lg" href="${site}/tom" target="_blank" rel="noopener">Talk to Tom</a>`;
const category = '<p class="eyebrow">Boutique AI-native engineering agency</p>';
const heading = "We build software for people building companies.";
const intro =
  "We're a small group of senior engineers who join your team for as long as you need us. We use AI throughout the job, so one experienced engineer can take on more of it.";
const services =
  "Platform migrations, redesigns, site speed and ongoing engineering.";

const result = `<figure class="study-result">
  <figcaption>Mobile shopping after a redesign</figcaption>
  <dl>
    <div><dt>Add-to-cart rate</dt><dd>5.9% <span>→</span> 8.1%</dd></div>
    <div><dt>Conversion rate</dt><dd>1.87% <span>→</span> 2.19%</dd></div>
  </dl>
  <p class="study-note">GA4 · 15 September to 1 October 2026, compared with the same weekdays in the four weeks before launch.</p>
</figure>`;

function work(showMetrics = true) {
  return `<section id="work" class="study-section">
  <h2>Some of our work</h2>
  <div>
    <details open>
      <summary>Moving an online store to a new platform</summary>
      <p>An ecommerce retailer launched a redesigned store in September. Three out of four visits came from phones. We looked at how often those visitors added something to their cart and how often they bought it.</p>
      ${showMetrics ? result : ""}
      <p class="study-note">Paid shopping spend roughly doubled in week two, so we can't say how much of the change came from the redesign.</p>
    </details>
    <details>
      <summary>Making the cart faster on phones</summary>
      <p>After the release, the cart's main content appeared three seconds sooner on mobile. The mobile pages we tested went from a combined 206 MB to 48 MB.</p>
      <figure class="study-result">
        <figcaption>Time until the cart's main content appears</figcaption>
        <dl>
          <div><dt>Mobile</dt><dd>9.2 s <span>→</span> 6.2 s</dd></div>
          <div><dt>Desktop</dt><dd>2.0 s <span>→</span> 1.1 s</dd></div>
        </dl>
        <p class="study-note">Lighthouse, Largest Contentful Paint · Before and after the 30 September 2026 release.</p>
      </figure>
    </details>
  </div>
</section>`;
}

const approach = `<section id="approach" class="study-section">
  <h2>How we get started</h2>
  <div>
    <p>We start with the project you already have in mind.</p>
    <p>We read the code, talk to the people who use it and get a small change into production early. That shows us how your reviews and releases work.</p>
    <a href="${site}/culture" target="_blank" rel="noopener">How we work</a>
  </div>
</section>`;

function page(direction, hero, sections) {
  return `<div class="study study-${direction}" id="home">
    <header class="nt-header">
      <a href="#home" class="nt-brand" aria-label="NoTambourine home"><img src="/logo/lockup.svg" alt=""></a>
      <nav class="nt-header__links" aria-label="Primary">
        <a href="#work">Work</a><a href="#approach">Approach</a><a href="#about">About</a>
      </nav>
      <a class="nt-header__cta" href="${site}/tom" target="_blank" rel="noopener">Talk to Tom ↗</a>
    </header>
    <main>
      <div class="study-hero">${hero}</div>
      ${sections}
      <section class="study-section" id="about">
        <h2>The people you meet do the work.</h2>
        <div>
          <p>Our engineers lead the work and deal with you directly. We do most of it in writing, in the places your team already uses.</p>
          <a href="${site}/velocity" target="_blank" rel="noopener">See what we've shipped</a>
        </div>
      </section>
    </main>
    <footer class="study-section">
      <h2>Talk to Tom</h2>
      <div><p>Tom Fuertes leads NoTambourine. If someone sent you our way, this is a good place to start.</p>
      <a href="${site}/tom" target="_blank" rel="noopener">Find a time with Tom ↗</a></div>
    </footer>
  </div>`;
}

export const Site = {
  render: () => sitePreview(contact),
};

export const Editorial = {
  render: () =>
    page(
      "editorial",
      `
    ${category}
    <h1>${heading.replace("companies.", "<em>companies.</em>")}</h1>
    <div class="study-row">
      <div><p>${intro}</p><p class="study-note">${services}</p></div>
      ${contact}
    </div>`,
      work() + approach,
    ),
};

export const Results = {
  render: () =>
    page(
      "results",
      `
    <div>${category}<h1>${heading}</h1><p>${intro}</p><p class="study-note">${services}</p>${contact}</div>
    <aside aria-label="Recent work">
      <p class="eyebrow">Recent work</p>
      ${result}
      <a href="#work">Read about the project ↓</a>
    </aside>`,
      work(false) + approach,
    ),
};

export const Letter = {
  render: () =>
    page(
      "letter",
      `
    ${category}
    <h1>${heading}</h1>
    <p>${intro}</p>
    <p>${services}</p>
    <p>We'd like you to meet the engineer who'll be working with you. If you have a project in mind, Tom can make the introduction.</p>
    ${contact}`,
      approach + work(),
    ),
};
