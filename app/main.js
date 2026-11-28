// HomeLedger router + state. Hash routes, no network. Edits (new transactions, budget
// changes, goal contributions) live in localStorage and update every page at once.
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { budgetsView, dashboard, goalsView, missing, reportsView, transactionsView } from './views.js';
import { categories, goals, transactions } from './data.js';

const KEY = 'homeledger-v1';
const app = document.getElementById('app');
const nav = document.querySelectorAll('nav a');

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (saved && Array.isArray(saved.transactions)) return saved;
  } catch {
    /* corrupted storage: start fresh */
  }
  return {
    transactions: [...transactions],
    categories: categories.map((c) => ({ ...c })),
    goals: goals.map((g) => ({ ...g })),
  };
}

const state = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

Object.defineProperties(state, {
  totalBudget: { get: () => state.categories.reduce((s, c) => s + c.budget, 0) },
  totalSpent: { get: () => state.categories.reduce((s, c) => s + c.spent, 0) },
});

function money(n) {
  return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#/, '') || '/';
  nav.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${route}`));
  if (route === '/' || route === '') {
    document.title = 'HomeLedger — Household Budget';
    app.innerHTML = dashboard();
  } else if (route === '/transactions') {
    document.title = 'Transactions | HomeLedger';
    app.innerHTML = transactionsView(state);
    wireTransactions();
  } else if (route === '/budgets') {
    document.title = 'Budgets | HomeLedger';
    app.innerHTML = budgetsView(state);
    wireBudgets();
  } else if (route === '/goals') {
    document.title = 'Savings goals | HomeLedger';
    app.innerHTML = goalsView(state);
    wireGoals();
  } else if (route === '/reports') {
    document.title = 'Reports | HomeLedger';
    app.innerHTML = reportsView();
  } else {
    document.title = 'Not found | HomeLedger';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireTransactions() {
  const form = document.getElementById('add-tx');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    const cat = String(data.get('cat'));
    const tx = { date: String(data.get('date')), desc: String(data.get('desc')), cat, amount };
    state.transactions.push(tx);
    if (cat !== 'Income') {
      const row = state.categories.find((c) => c.name === cat);
      if (row) row.spent = Math.round((row.spent - amount) * 100) / 100;
    }
    save();
    render();
  });
  const search = document.getElementById('tx-search');
  const catSel = document.getElementById('tx-cat');
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const cat = catSel.value;
    const rows = state.transactions.filter(
      (t) => (!q || t.desc.toLowerCase().includes(q)) && (cat === 'All' || t.cat === cat),
    );
    document.getElementById('tx-body').innerHTML = rows
      .map(
        (t) => `<tr><td>${t.date}</td><td>${t.desc}</td><td>${t.cat}</td>
        <td class="${t.amount < 0 ? 'neg' : 'pos'}">${money(t.amount)}</td></tr>`,
      )
      .join('');
    document.getElementById('tx-count').textContent = `${rows.length} shown`;
  };
  search.addEventListener('input', apply);
  catSel.addEventListener('change', apply);
  document.getElementById('tx-csv').addEventListener('click', () => {
    const lines = ['Date,Description,Category,Amount'];
    state.transactions.forEach((t) => lines.push(`${t.date},"${t.desc}",${t.cat},${t.amount.toFixed(2)}`));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'homeledger-november-2026.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

function wireBudgets() {
  app.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      const row = state.categories.find((c) => c.name === input.dataset.budget);
      if (row) row.budget = Math.max(0, Number(input.value) || 0);
      save();
      render();
    });
  });
}

function wireGoals() {
  app.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = state.goals.find((g) => g.name === btn.dataset.goal);
      if (goal) goal.saved = Math.min(goal.target, goal.saved + Number(btn.dataset.add));
      save();
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
