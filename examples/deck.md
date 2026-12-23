---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Site speed review
---

<!-- _class: lead poster mark -->

<p class="eyebrow">Site speed review</p>

# a _faster_ store on mobile

The cart still takes over six seconds. We'll start there in November.

<p class="eyebrow">October 2026</p>

---

<style scoped>
h2 { font-size: 54px; line-height: 1.02; letter-spacing: -0.035em; }
section > p:not(.eyebrow) { max-width: 44em; }
.facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: auto; margin-bottom: 20px; }
.facts div { border-top: 2px solid var(--accent); padding-top: 14px; font-size: 14px; line-height: 1.5; }
.facts b { display: block; margin-bottom: 6px; font-family: var(--font-display); font-size: 21px; line-height: 1.15; color: var(--fg1); }
</style>

<p class="eyebrow">What we measured</p>

## we tested the _12 busiest pages_ on phones

We timed how long the main content took to appear (Largest Contentful Paint, or LCP) before and after the September release. We also followed first-time buyers to see whether they came back.

<div class="facts">
<div><b>12 pages</b>80% of mobile visits</div>
<div><b>8 weeks</b>25 August to 13 October 2026, released 30 September</div>
<div><b>Five runs a week</b>Lighthouse mobile, weekly median</div>
<div><b>Store orders</b>First-time buyers, June to September</div>
</div>

---

<!-- _class: summary -->

<p class="eyebrow">Summary</p>

## phones got faster. _the cart is next_

1. the main content on mobile product pages appears 3.4 seconds sooner [Slide 4](#4)
2. the cart is still the slowest page, and third-party scripts take 2.4 of its 6.2 seconds [Slide 8](#8)
3. in November we'll work on the cart [Slide 9](#9)

---

<!-- _class: mint -->

<style scoped>
.now { flex: 1; display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 48px; margin-bottom: 36px; }
.big { font-family: var(--font-display); font-weight: 800; font-size: 236px; line-height: 0.8; letter-spacing: -0.07em; color: var(--fg1); }
.big small { margin-left: 0.12em; font-size: 0.28em; }
.bar { box-sizing: border-box; padding: 16px 18px; margin-bottom: 8px; font-weight: 600; border-radius: var(--r-xs); background: var(--bg-raised); color: var(--fg1); }
.bar.after { width: 59.5%; background: var(--accent); color: var(--fg-on-pink); }
.now p { margin-top: 22px; font-size: 16px; }
</style>

<p class="eyebrow">01 / The release</p>

## shoppers see the main content _sooner_ on phones

<div class="now">
<div class="big">3.4<small>s</small></div>
<div>
<div class="bar">8.4 s before</div>
<div class="bar after">5.0 s after</div>
<p>10 of 12 audited pages got faster. Across all 12, phones downloaded 77% less data: 48 MB, down from 206 MB.</p>
</div>
</div>

<p class="eyebrow">Main content on mobile product pages, Lighthouse, before and after 30 September 2026</p>

---

<!-- _class: line -->

<style scoped>
.release { position: absolute; left: 594px; top: 140px; height: 263px; border-left: 1px dashed var(--fg3); padding-left: 10px; font-size: 13px; line-height: 1; color: var(--fg1); }
</style>

<p class="eyebrow">01 / The release</p>

## the drop came _the week we released_

| Week   | Home  | **Product** | Cart  |
| ------ | ----- | ----------- | ----- |
| 25 Aug | 7.9 s | 8.4 s       | 9.2 s |
| 1 Sep  | 7.8 s | 8.5 s       | 9.3 s |
| 8 Sep  | 7.9 s | 8.3 s       | 9.1 s |
| 15 Sep | 8.0 s | 8.4 s       | 9.2 s |
| 22 Sep | 7.9 s | 8.4 s       | 9.2 s |
| 29 Sep | 7.7 s | 8.2 s       | 9.0 s |
| 6 Oct  | 4.7 s | 5.1 s       | 6.4 s |
| 13 Oct | 4.6 s | 5.0 s       | 6.2 s |

<div class="release">Released 30 Sep</div>

<p class="eyebrow">Time until the main content appears on mobile, Lighthouse, weekly median</p>

---

<!-- _class: cohort -->

<style scoped>
table { font-size: 16px; }
td, th { padding: 0.62em 0.8em; }
</style>

<p class="eyebrow">01 / The release</p>

## more of September's buyers _came back in month one_

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order. September has one month of data, so we can't say yet whether the release caused it</p>

---

<!-- _class: opener -->

<style scoped>
.track { position: relative; margin-top: 34px; }
.track div { box-sizing: border-box; height: 62px; margin-bottom: 8px; padding: 0 18px; display: flex; align-items: center; gap: 14px; border-radius: var(--r-xs); background: var(--bg-raised); font-size: 15px; }
.track b { font-family: var(--font-display); font-size: 32px; color: var(--fg1); }
.track .now { width: 67.4%; background: var(--accent); color: var(--fg-on-pink); }
.track .now b { color: inherit; }
.track i { position: absolute; left: 54.3%; top: -24px; bottom: -10px; border-left: 2px dashed var(--fg1); padding-left: 10px; font-size: 13px; font-style: normal; font-weight: 600; line-height: 1; color: var(--fg1); }
.track + p { margin-top: 26px; }
</style>

<p class="eyebrow">02 / The cart</p>

## the cart is still _1.2 seconds over target_

<div class="track">
<div><b>9.2 s</b>before the release</div>
<div class="now"><b>6.2 s</b>now</div>
<i>Target 5.0 s</i>
</div>

**What we believe:** the cart matters most because it is the last step before payment.

<p class="eyebrow">Time until the mobile cart's main content appears, median of five runs, 13 October 2026</p>

---

<style scoped>
.strip { flex: 1; display: flex; gap: 3px; margin: 12px 0 28px; }
.strip div { flex: var(--s) 0 0; min-width: 0; box-sizing: border-box; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; background: var(--bg-raised); font-size: 14px; line-height: 1.35; }
.strip b { white-space: nowrap; font-family: var(--font-display); font-size: 30px; line-height: 1; color: var(--fg1); }
.strip .most { background: var(--accent); color: var(--fg-on-pink); }
.strip .most b { font-size: 88px; letter-spacing: -0.05em; color: inherit; }
</style>

<p class="eyebrow">02 / The cart</p>

## _third-party scripts_ take 2.4 of the cart's 6.2 seconds

<div class="strip">
<div class="most" style="--s: 2.4">Third-party scripts <b>2.4 s</b></div>
<div style="--s: 1.6">Product images <b>1.6 s</b></div>
<div style="--s: 0.7">Web fonts <b>0.7 s</b></div>
<div style="--s: 0.5">Promo <b>0.5 s</b></div>
<div style="--s: 1">Everything else <b>1.0 s</b></div>
</div>

<p class="eyebrow">Time until the mobile cart's main content appears, median of five runs</p>

---

<!-- _class: pink -->

<style scoped>
h2 { margin-top: 20px; font-size: 92px; font-weight: 800; line-height: 0.95; letter-spacing: -0.05em; }
.why { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: auto; margin-bottom: 28px; }
.why div { border-top: 2px solid var(--fg1); padding-top: 14px; font-size: 15px; line-height: 1.5; }
.why b { display: block; margin-bottom: 6px; font-family: var(--font-display); font-size: 23px; line-height: 1.15; }
</style>

<p class="eyebrow">03 / November</p>

## next, we work on _the cart_

<div class="why">
<div><b>Why the cart</b>It's the slowest page we tested, and it comes just before customers pay.</div>
<div><b>How much fits</b>The November release has room for three or four changes.</div>
<div><b>How we'll choose</b>Together, starting with third-party scripts.</div>
</div>
