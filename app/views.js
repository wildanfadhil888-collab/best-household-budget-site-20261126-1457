// HomeLedger views: dashboard, transactions, budgets, goals, reports.
// All figures come from data.js; charts are hand-built SVG, no network, no libraries.

import { bills, categories, goals, history, household, left, savingsRate, totalBudget, totalIncome, totalSpent, transactions } from './data.js';

export const money = (n) =>
  (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const pct = (a, b) => Math.min(100, Math.round((a / b) * 100));

function bar(label, value, max, color, note) {
  return `<div class="bar-row"><span class="bar-label">${label}</span>
    <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (value / max) * 100)}%;background:${color}"></div></div>
    <span class="bar-value">${note ?? money(value)}</span></div>`;
}

// Donut of spending by category, built from stroke-dasharray segments on a circle.
function donut() {
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const segs = categories
    .map((cat) => {
      const frac = cat.spent / totalSpent;
      const len = frac * c;
      const s = `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${cat.color}" stroke-width="26"
        stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
      offset += len;
      return s;
    })
    .join('');
  return `<svg viewBox="0 0 180 180" class="donut" role="img" aria-label="Spending by category">
    <circle cx="90" cy="90" r="${r}" fill="none" stroke="#e7e5e4" stroke-width="26" />${segs}
    <text x="90" y="84" text-anchor="middle" class="donut-big">${money(totalSpent)}</text>
    <text x="90" y="104" text-anchor="middle" class="donut-small">spent in Nov</text></svg>`;
}

function legend() {
  return `<ul class="legend">${categories
    .map(
      (cat) => `<li><span class="dot" style="background:${cat.color}"></span>${cat.name}
      <b>${money(cat.spent)}</b><span class="muted">${pct(cat.spent, totalSpent)}%</span></li>`,
    )
    .join('')}</ul>`;
}

function txRows(list) {
  return list
    .map(
      (t) => `<tr><td>${t.date}</td><td>${t.desc}</td><td>${t.cat}</td>
      <td class="${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</td></tr>`,
    )
    .join('');
}

export function dashboard() {
  // Greeting follows the household's clock (WIB): morning, afternoon, evening.
  const hour = Number(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta', hour: 'numeric', hour12: false }));
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const top = [...categories].sort((a, b) => b.spent - a.spent).slice(0, 5);
  const recent = transactions.slice(-6).reverse();
  return `<section class="hero">
    <div><p class="eyebrow">${household.month} · ${household.members}</p>
    <h1>${greet}, Rivera family</h1>
    <p class="lede">You have <b>${money(left)}</b> left of November's income — a ${savingsRate}% savings rate.
    Spending is ${money(totalBudget - totalSpent)} under the household budget so far.</p></div>
    <div class="hero-cards">
      <div class="stat"><span>Income</span><b>${money(totalIncome)}</b><i>4 sources</i></div>
      <div class="stat"><span>Spent</span><b>${money(totalSpent)}</b><i>${pct(totalSpent, totalBudget)}% of budget</i></div>
      <div class="stat good"><span>Left to save</span><b>${money(left)}</b><i>${savingsRate}% savings rate</i></div>
    </div></section>
  <section class="grid2">
    <div class="card"><h2>Where the money went</h2>${donut()}${legend()}</div>
    <div class="card"><h2>Budget watch — closest to the limit</h2>
      ${top.map((cat) => bar(cat.name, cat.spent, cat.budget, cat.color, `${money(cat.spent)} of ${money(cat.budget)}`)).join('')}
      <p class="muted">Housing is fully spent — rent is paid on the 1st. Groceries have ${money(800 - 742)} left for the last days of the month.</p>
      <p><a class="btn" href="#/budgets">See all budgets →</a></p></div>
  </section>
  <section class="grid2">
    <div class="card"><h2>Recent transactions</h2>
      <div class="table-scroll"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr></thead>
      <tbody>${txRows(recent)}</tbody></table></div>
      <p><a class="btn" href="#/transactions">All transactions →</a></p></div>
    <div class="card"><h2>Upcoming bills</h2>
      <ul class="bills">${bills
        .filter((b) => b.status === 'upcoming')
        .map((b) => `<li><span>${b.name}</span><b>${money(b.amount)}</b><i>due ${b.due}</i></li>`)
        .join('')}</ul>
      <h2 class="sub">Savings goals</h2>
      ${goals.slice(0, 2).map((g) => bar(g.name, g.saved, g.target, g.color, `${pct(g.saved, g.target)}% · ${money(g.saved)} of ${money(g.target)}`)).join('')}
      <p><a class="btn" href="#/goals">All goals →</a></p></div>
  </section>`;
}

export function transactionsView(state) {
  const list = state.transactions;
  const cats = ['All', ...categories.map((c) => c.name), 'Income'];
  return `<h1>Transactions</h1>
  <p class="lede">${list.length} transactions in November. Add one below — totals update everywhere at once.</p>
  <div class="card"><form id="add-tx" class="form">
    <label>Date <input name="date" value="Nov 28" required></label>
    <label>Description <input name="desc" placeholder="e.g. FreshMart — weekly shop" required></label>
    <label>Category <select name="cat">${categories.map((c) => `<option>${c.name}</option>`).join('')}</select></label>
    <label>Amount ($) <input name="amount" type="number" step="0.01" placeholder="-50.00" required></label>
    <button type="submit">Add transaction</button></form>
    <p class="muted">Use a negative amount for spending, positive for income.</p></div>
  <div class="card"><div class="filters">
    <input id="tx-search" type="search" placeholder="Search descriptions…">
    <select id="tx-cat">${cats.map((c) => `<option>${c}</option>`).join('')}</select>
    <button id="tx-csv" type="button">Download CSV</button></div>
    <div class="table-scroll"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr></thead>
    <tbody id="tx-body">${txRows(list)}</tbody></table></div>
    <p class="muted" id="tx-count">${list.length} shown · spending ${money(list.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0))} · income ${money(list.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0))}</p></div>`;
}

export function budgetsView(state) {
  return `<h1>Budgets</h1>
  <p class="lede">Monthly plan ${money(state.totalBudget)} · spent ${money(state.totalSpent)} · ${money(state.totalBudget - state.totalSpent)} still in the plan.</p>
  <div class="card">${state.categories
    .map((cat) => {
      const p = pct(cat.spent, cat.budget);
      const over = cat.spent > cat.budget;
      return `<div class="budget-row">
        <div class="budget-head"><span><span class="dot" style="background:${cat.color}"></span>${cat.name}</span>
        <b>${money(cat.spent)} <span class="muted">of ${money(cat.budget)}</span></b></div>
        <div class="bar-track big"><div class="bar-fill ${over ? 'over' : ''}" style="width:${Math.min(100, p)}%;background:${cat.color}"></div></div>
        <div class="budget-foot"><span>${p}% used</span>
        <span>${over ? 'Over budget' : `${money(cat.budget - cat.spent)} left`}</span>
        <label>Budget $ <input type="number" min="0" step="10" value="${cat.budget}" data-budget="${cat.name}"></label></div>
      </div>`;
    })
    .join('')}</div>
  <p class="muted">Change a budget number and press Enter — the plan total updates immediately. Nothing is over budget this month.</p>`;
}

export function goalsView(state) {
  return `<h1>Savings goals</h1>
  <p class="lede">${money(state.goals.reduce((s, g) => s + g.saved, 0))} saved across ${state.goals.length} goals.</p>
  <section class="grid2">${state.goals
    .map(
      (g) => `<div class="card"><h2>${g.name}</h2><p class="muted">${g.note}</p>
      <div class="goal-big">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></div>
      <div class="bar-track big"><div class="bar-fill" style="width:${pct(g.saved, g.target)}%;background:${g.color}"></div></div>
      <p>${pct(g.saved, g.target)}% there · ${money(g.target - g.saved)} to go</p>
      <div class="goal-btns"><button data-goal="${g.name}" data-add="25">+ $25</button>
      <button data-goal="${g.name}" data-add="50">+ $50</button>
      <button data-goal="${g.name}" data-add="100">+ $100</button></div></div>`,
    )
    .join('')}</section>
  <p class="muted">Contributions come out of the ${money(left)} left this month and update the totals on the dashboard.</p>`;
}

export function reportsView() {
  const max = Math.max(...history.map((h) => h.income));
  const bars = history
    .map(
      (h) => `<div class="chart-col"><div class="chart-bars">
        <div class="chart-bar income" style="height:${(h.income / max) * 140}px" title="Income ${money(h.income)}"></div>
        <div class="chart-bar spent" style="height:${(h.spent / max) * 140}px" title="Spent ${money(h.spent)}"></div></div>
        <span>${h.month}</span></div>`,
    )
    .join('');
  return `<h1>Reports</h1>
  <p class="lede">Six months of household money — income against spending, and where November sits.</p>
  <div class="card"><h2>Income vs spending</h2>
    <div class="chart">${bars}</div>
    <p class="chart-key"><span><i class="sw income"></i>Income</span><span><i class="sw spent"></i>Spent</span></p>
    <div class="table-scroll"><table><thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th><th>Savings rate</th></tr></thead>
    <tbody>${history
      .map((h) => `<tr><td>${h.month} 2026</td><td>${money(h.income)}</td><td>${money(h.spent)}</td>
        <td class="pos">${money(h.income - h.spent)}</td><td>${Math.round(((h.income - h.spent) / h.income) * 100)}%</td></tr>`)
      .join('')}</tbody></table></div></div>
  <div class="card"><h2>What November teaches</h2>
    <ul class="insights">
      <li><b>Best month for saving since June.</b> November's ${savingsRate}% savings rate beats the 6-month average of 33%.</li>
      <li><b>Groceries are the swing category.</b> At ${money(742)} of ${money(800)}, one big shop decides whether the budget holds.</li>
      <li><b>Fixed costs are 47% of spending.</b> Rent, utilities and subscriptions leave ${money(left)} a month for everything else.</li>
      <li><b>Dining out fell $36 vs October.</b> Two fewer takeaways covered the new school trip fund.</li>
    </ul></div>`;
}

export function missing() {
  return `<h1>Page not found</h1><p class="lede">That page is not part of this budget site.</p><p><a class="btn" href="#/">Back to the dashboard →</a></p>`;
}
