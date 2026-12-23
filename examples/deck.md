---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Site speed review
---

<!-- _class: lead mark -->

<p class="eyebrow">Site speed review</p>

# a _faster_ store on mobile

The cart still takes over six seconds. We'll start there in November.

<p class="eyebrow">October 2026</p>

---

<!-- _class: stage -->

<p class="eyebrow">Ecommerce retailer</p>

## we tested the _12 busiest pages_ on phones

We compared how long the main content took to appear (Largest Contentful Paint, or LCP) before and after the September release.

We also followed first-time buyers by the month of their first order, to see whether they came back.

- **Prepared by**
  NoTambourine, October 2026
- **Period**
  25 August to 13 October 2026. Released 30 September
- **Source**
  Lighthouse mobile, weekly median of five runs. Store order export
- **Pages audited**
  12, covering 80% of mobile visits

---

<!-- _class: summary -->

<p class="eyebrow">Ecommerce retailer</p>

## executive _summary_

1. the main content on mobile product pages appears 3.4 seconds sooner [Slide 4](#4)
2. the cart is still the slowest page, and third-party scripts take 2.4 seconds [Slide 7](#7)
3. in November we'll work on the cart [Slide 9](#9)

---

<!-- _class: opener -->

<style scoped>
.now { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 44px; }
.big { font-family: var(--font-display); font-weight: 800; font-size: 168px; line-height: 0.9; letter-spacing: -0.06em; color: var(--fg1); }
.big small { font-size: 0.32em; color: var(--fg3); }
.bar { box-sizing: border-box; padding: 9px 14px; margin-bottom: 8px; font-weight: 600; border-radius: var(--r-xs); background: var(--bg-raised); color: var(--fg1); }
.bar.after { width: 59.5%; background: var(--accent); color: var(--fg-on-pink); }
.now p { margin-top: 18px; font-size: 16px; }
</style>

<p class="eyebrow">01 / The release</p>

## shoppers see the main content _sooner_ on phones

<div class="now">
<div class="big">3.4<small> s</small></div>
<div>
<div class="bar">8.4 s before</div>
<div class="bar after">5.0 s after</div>
<p>10 of 12 audited pages got faster. Across all 12, phones downloaded 77% less data: 48 MB, down from 206 MB.</p>
</div>
</div>

<p class="eyebrow">Main content on mobile product pages, Lighthouse, before and after 30 September 2026</p>

---

<!-- _class: line -->

<p class="eyebrow">01 / The release</p>

## time to show the main content on mobile, _by week_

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

<p class="eyebrow">Lighthouse mobile LCP, weekly median; released 30 September 2026</p>

---

<!-- _class: cohort -->

<p class="eyebrow">01 / The release</p>

## repeat orders, by month of _first order_

| First order | Buyers | Month 1 | Month 2 | Month 3 | Month 4 |
| ----------- | -----: | ------- | ------- | ------- | ------- |
| June        |  4,120 | 18.2%   | 11.4%   | 8.9%    | 7.1%    |
| July        |  3,860 | 17.6%   | 11.9%   | 9.2%    | -       |
| August      |  4,410 | 19.1%   | 12.3%   | -       | -       |
| September   |  4,050 | 23.4%   | -       | -       | -       |

<p class="eyebrow">Share of first-time buyers who ordered again, by month since first order. September has one month of data</p>

---

<!-- _class: stats opener -->

<p class="eyebrow">02 / The cart</p>

## the cart is still _the slowest page_

**What we believe:** the cart matters most because it is the last step before payment.

- **6.2 s**
  until the cart's main content appears on mobile, down from 9.2 s
- **2.4 s**
  of that is spent waiting on third-party scripts
- **5.0 s**
  target for the cart on mobile

<p class="eyebrow">Mobile cart, median of five runs, 13 October 2026</p>

---

<style scoped>
.strip { display: flex; gap: 3px; height: 220px; margin-top: 20px; }
.strip div { flex: var(--s) 0 0; min-width: 0; box-sizing: border-box; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; background: var(--bg-raised); font-size: 14px; line-height: 1.35; }
.strip b { white-space: nowrap; font-family: var(--font-display); font-size: 30px; line-height: 1; color: var(--fg1); }
.strip .most { background: var(--accent); color: var(--fg-on-pink); }
.strip .most b { font-size: 72px; letter-spacing: -0.04em; color: inherit; }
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

<p class="eyebrow">03 / November</p>

## in November we'll work on _the cart_

1. The cart is the slowest page we tested, and it comes just before customers pay.
2. We have room for three or four changes in the November release.
3. We'll choose them together, starting with third-party scripts.
