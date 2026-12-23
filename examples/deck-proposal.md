---
marp: true
theme: nt
paginate: true
footer: Ecommerce retailer / Platform move
---

<!-- _class: lead -->

# a store your team can run

Proposal for a platform move, October 2026

---

<p class="say">Today a <b>price change needs a developer</b> and a <b>release takes a week</b>. We'd move the store to a platform <b>your team can run</b>, and keep it <b>open the whole time</b>.</p>

<p class="eyebrow">From our call on 6 October 2026.</p>

---

<!-- _class: pink -->

<style scoped>
section { justify-content: center; }
h2 { max-width: 8.5em; margin-bottom: 0.4em; font-size: 88px; line-height: 0.95; letter-spacing: -0.05em; }
p { max-width: 27em; font-size: 24px; }
</style>

## the switch is the risky part

Gift cards, subscriptions and open orders have to carry over while people are still shopping.

---

<style scoped>
.plan { display: grid; grid-template-columns: repeat(14, 1fr); row-gap: 8px; margin: 24px 0 20px; }
.plan div { box-sizing: border-box; height: 120px; padding: 0 16px; display: flex; align-items: center; background: var(--bg-raised); color: var(--fg1); font-weight: 600; white-space: nowrap; }
.plan .key { background: var(--accent); color: var(--fg-on-pink); }
.plan i { font: 13px/1 var(--font-mono); color: var(--fg3); }
</style>

## so we run both stores for two weeks

<div class="plan">
<i style="grid-column: 1 / 4">Week 1</i><i style="grid-column: 4 / 12">Week 4</i><i style="grid-column: 12 / 14">Week 12</i><i>14</i>
<div style="grid-column: 1 / 4">Read and plan</div>
<div style="grid-column: 4 / 12">Build, with a preview every week</div>
<div class="key" style="grid-column: 12 / 14">Run both</div>
<div style="grid-column: 14; padding: 0; justify-content: center; font-size: 15px">Switch</div>
</div>

For those two weeks every order is written to both stores, and we compare them each morning. We switch when they've matched for five days in a row.

---

## what we'd need from you

| What                               | Who                   | When    |
| ---------------------------------- | --------------------- | ------- |
| One person who can make decisions  | Head of ecommerce     | Week 1  |
| Access to the current store's code | Your engineering lead | Week 1  |
| A full product and customer export | Your engineering lead | Week 3  |
| Two people to test the checkout    | Customer service      | Week 11 |

---

<style scoped>
.scope { flex: 1; display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 40px; }
.scope > div + div { border-left: 1px solid var(--line-control); padding-left: 48px; }
.scope h2 { margin-bottom: 0.7em; }
.scope ul { list-style: none; padding: 0; font-size: 24px; line-height: 1.3; }
.scope li { margin-bottom: 0.6em; color: var(--fg1); }
.scope > div + div li { color: var(--fg3); }
</style>

<div class="scope">
<div><h2>included</h2><ul><li>Design carried over as it is</li><li>Products, customers and order history</li><li>Gift cards and subscriptions</li><li>Training for your team</li></ul></div>
<div><h2>not included</h2><ul><li>A new visual design</li><li>The warehouse system</li><li>Stores outside the US</li></ul></div>
</div>

---

<!-- _class: close -->

## start with the first three weeks

You'd get a written plan and a date for the switch, and you could stop there. If it looks right, the same engineers build it.
