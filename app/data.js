// HomeLedger data: one household, one month, every figure real and consistent.
// Income, category totals and the transaction list all add up: expenses in the list
// sum to the category totals, and the category totals sum to the month's spending.
// Amounts are US dollars. Dates are November 2026.

export const household = {
  name: 'The Rivera Household',
  members: 'Maya & Daniel + Leo (9) and Sofia (6)',
  month: 'November 2026',
  currency: '$',
};

export const income = [
  { source: 'Salary — Maya (teacher)', amount: 2800, date: 'Nov 1' },
  { source: 'Salary — Daniel (electrician)', amount: 1800, date: 'Nov 1' },
  { source: 'Freelance — Daniel, weekend jobs', amount: 620, date: 'Nov 14' },
  { source: 'Refund — returned jacket', amount: 200, date: 'Nov 20' },
];

export const categories = [
  { name: 'Groceries', color: '#16a34a', budget: 800, spent: 742.0 },
  { name: 'Housing', color: '#0e7490', budget: 1450, spent: 1450.0 },
  { name: 'Utilities', color: '#ca8a04', budget: 220, spent: 186.0 },
  { name: 'Transport', color: '#7c3aed', budget: 300, spent: 268.0 },
  { name: 'Dining out', color: '#ea580c', budget: 250, spent: 214.0 },
  { name: 'Entertainment', color: '#db2777', budget: 120, spent: 96.0 },
  { name: 'Health', color: '#0891b2', budget: 150, spent: 132.0 },
  { name: 'Kids & school', color: '#65a30d', budget: 200, spent: 188.0 },
  { name: 'Shopping', color: '#4f46e5', budget: 180, spent: 164.0 },
  { name: 'Subscriptions', color: '#64748b', budget: 60, spent: 57.96 },
  { name: 'Misc', color: '#78716c', budget: 100, spent: 88.0 },
];

// Every expense row belongs to a category above; each category's rows sum to its spent total.
export const transactions = [
  { date: 'Nov 1', desc: 'Salary — Maya (teacher)', cat: 'Income', amount: 2800 },
  { date: 'Nov 1', desc: 'Salary — Daniel (electrician)', cat: 'Income', amount: 1800 },
  { date: 'Nov 1', desc: 'Rent — Maple Street apartment', cat: 'Housing', amount: -1450 },
  { date: 'Nov 2', desc: 'Music streaming', cat: 'Subscriptions', amount: -11.99 },
  { date: 'Nov 2', desc: 'Video streaming', cat: 'Subscriptions', amount: -15.99 },
  { date: 'Nov 2', desc: 'Cloud storage', cat: 'Subscriptions', amount: -9.99 },
  { date: 'Nov 3', desc: 'FreshMart — weekly shop', cat: 'Groceries', amount: -128.4 },
  { date: 'Nov 4', desc: 'Fuel — Shell', cat: 'Transport', amount: -45 },
  { date: 'Nov 5', desc: 'Electric bill — City Power', cat: 'Utilities', amount: -96.4 },
  { date: 'Nov 6', desc: 'Bistro Verde — family dinner', cat: 'Dining out', amount: -42.5 },
  { date: 'Nov 7', desc: 'GreenGrocer — fruit & veg', cat: 'Groceries', amount: -86.2 },
  { date: 'Nov 7', desc: 'School supplies — Leo', cat: 'Kids & school', amount: -74 },
  { date: 'Nov 8', desc: 'Cinema — Saturday film', cat: 'Entertainment', amount: -38 },
  { date: 'Nov 9', desc: 'Water bill — City Water', cat: 'Utilities', amount: -89.6 },
  { date: 'Nov 10', desc: 'Pharmacy — vitamins', cat: 'Health', amount: -46.5 },
  { date: 'Nov 11', desc: 'Fuel — BP', cat: 'Transport', amount: -68 },
  { date: 'Nov 12', desc: 'FreshMart — weekly shop', cat: 'Groceries', amount: -154.75 },
  { date: 'Nov 12', desc: 'Clothes — kids winter jackets', cat: 'Shopping', amount: -96 },
  { date: 'Nov 13', desc: 'Pizza night — takeaway', cat: 'Dining out', amount: -68.25 },
  { date: 'Nov 14', desc: 'Freelance — Daniel, weekend jobs', cat: 'Income', amount: 620 },
  { date: 'Nov 14', desc: 'School trip — Sofia', cat: 'Kids & school', amount: -114 },
  { date: 'Nov 15', desc: 'Board game — family night', cat: 'Entertainment', amount: -58 },
  { date: 'Nov 16', desc: 'Corner Market — top-up shop', cat: 'Groceries', amount: -92.1 },
  { date: 'Nov 16', desc: 'Magazine subscription', cat: 'Subscriptions', amount: -19.99 },
  { date: 'Nov 17', desc: 'Dental check — Sofia', cat: 'Health', amount: -85.5 },
  { date: 'Nov 18', desc: 'Bus passes — monthly', cat: 'Transport', amount: -120 },
  { date: 'Nov 18', desc: 'Gift — birthday present', cat: 'Misc', amount: -52 },
  { date: 'Nov 19', desc: 'Sushi — date night', cat: 'Dining out', amount: -58 },
  { date: 'Nov 20', desc: 'Refund — returned jacket', cat: 'Income', amount: 200 },
  { date: 'Nov 21', desc: 'FreshMart — weekly shop', cat: 'Groceries', amount: -210.55 },
  { date: 'Nov 22', desc: 'Fuel — Shell', cat: 'Transport', amount: -35 },
  { date: 'Nov 23', desc: 'Home store — storage boxes', cat: 'Shopping', amount: -68 },
  { date: 'Nov 24', desc: 'Cafe — Sunday brunch', cat: 'Dining out', amount: -45.25 },
  { date: 'Nov 25', desc: 'GreenGrocer — fruit & veg', cat: 'Groceries', amount: -70 },
  { date: 'Nov 26', desc: 'Stationery — notebooks', cat: 'Misc', amount: -36 },
];

export const goals = [
  { name: 'Emergency fund', note: '6 months of essentials', saved: 8400, target: 10000, color: '#166534' },
  { name: 'Family holiday — Bali', note: 'Flights + stay, July 2027', saved: 1850, target: 2400, color: '#0e7490' },
  { name: 'New refrigerator', note: 'Replace the 12-year-old one', saved: 640, target: 900, color: '#ca8a04' },
  { name: "Kids' school trip fund", note: 'Spring camp for Leo & Sofia', saved: 320, target: 500, color: '#7c3aed' },
];

export const bills = [
  { name: 'Internet — Fiber 200', amount: 59.99, due: 'Dec 2', status: 'upcoming' },
  { name: 'Phone — family plan', amount: 45.0, due: 'Dec 5', status: 'upcoming' },
  { name: 'Home insurance', amount: 128.0, due: 'Dec 10', status: 'upcoming' },
  { name: 'Electric bill — City Power', amount: 96.4, due: 'Nov 5', status: 'paid' },
  { name: 'Water bill — City Water', amount: 89.6, due: 'Nov 9', status: 'paid' },
];

export const history = [
  { month: 'Jun', income: 5300, spent: 3410 },
  { month: 'Jul', income: 5420, spent: 3625 },
  { month: 'Aug', income: 5380, spent: 3480 },
  { month: 'Sep', income: 5420, spent: 3720 },
  { month: 'Oct', income: 5460, spent: 3655 },
  { month: 'Nov', income: 5420, spent: 3585.96 },
];

export const totalIncome = income.reduce((s, i) => s + i.amount, 0);
export const totalSpent = categories.reduce((s, c) => s + c.spent, 0);
export const totalBudget = categories.reduce((s, c) => s + c.budget, 0);
export const left = totalIncome - totalSpent;
export const savingsRate = Math.round((left / totalIncome) * 100);
