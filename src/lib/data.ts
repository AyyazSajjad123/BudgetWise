import type { Account, Category, Transaction, Budget } from './types';

export const accounts: Account[] = [
  { id: 'acc1', name: 'HBL Bank', type: 'bank', balance: 150000 },
  { id: 'acc2', name: 'Easypaisa', type: 'wallet', balance: 25000 },
  { id: 'acc3', name: 'Cash', type: 'cash', balance: 8000 },
];

export const categories: Category[] = [
  { id: 'cat1', name: 'Groceries', type: 'expense', icon: 'ShoppingCart' },
  { id: 'cat2', name: 'Transport', type: 'expense', icon: 'Car' },
  { id: 'cat3', name: 'Bills', type: 'expense', icon: 'FileText' },
  { id: 'cat4', name: 'Salary', type: 'income', icon: 'Briefcase' },
  { id: 'cat5', name: 'Freelance', type: 'income', icon: 'Laptop' },
  { id: 'cat6', name: 'Food', type: 'expense', icon: 'Utensils' },
  { id: 'cat7', name: 'Entertainment', type: 'expense', icon: 'Ticket' },
];

export const transactions: Transaction[] = [
  { id: 'tx1', type: 'income', amount: 200000, note: 'Monthly Salary', date: '2024-07-01T10:00:00Z', account: accounts[0], category: categories[3] },
  { id: 'tx2', type: 'expense', amount: 8500, note: 'Weekly Groceries', date: '2024-07-02T14:30:00Z', account: accounts[1], category: categories[0] },
  { id: 'tx3', type: 'expense', amount: 2500, note: 'Electricity Bill', date: '2024-07-05T09:00:00Z', account: accounts[0], category: categories[2] },
  { id: 'tx4', type: 'expense', amount: 1200, note: 'Uber ride', date: '2024-07-06T18:00:00Z', account: accounts[1], category: categories[1] },
  { id: 'tx5', type: 'income', amount: 15000, note: 'Project Payment', date: '2024-07-08T11:00:00Z', account: accounts[0], category: categories[4] },
  { id: 'tx6', type: 'expense', amount: 3000, note: 'Dinner with friends', date: '2024-07-10T20:00:00Z', account: accounts[2], category: categories[5] },
  { id: 'tx7', type: 'expense', amount: 2000, note: 'Movie tickets', date: '2024-07-12T19:00:00Z', account: accounts[1], category: categories[6] },
  { id: 'tx8', type: 'expense', amount: 5000, note: 'Gas Bill', date: '2024-07-15T12:00:00Z', account: accounts[0], category: categories[2] },
];

export const budgets: Budget[] = [
  { id: 'bud1', month: '2024-07', category: categories[0], limit: 20000, spent: 8500 },
  { id: 'bud2', month: '2024-07', category: categories[1], limit: 10000, spent: 1200 },
  { id: 'bud3', month: '2024-07', category: categories[2], limit: 15000, spent: 7500 },
  { id: 'bud4', month: '2024-07', category: categories[5], limit: 12000, spent: 3000 },
  { id: 'bud5', month: '2024-07', category: categories[6], limit: 8000, spent: 2000 },
];


// API-like functions
export const getAccounts = () => accounts;
export const getCategories = () => categories;
export const getTransactions = () => transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
export const getRecentTransactions = (count: number) => getTransactions().slice(0, count);
export const getBudgets = () => budgets;

export const getAnalyticsData = () => {
  const categorySpend = categories
    .filter(c => c.type === 'expense')
    .map(category => {
      const total = transactions
        .filter(t => t.category.id === category.id && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      return { name: category.name, spent: total };
    })
    .filter(c => c.spent > 0);

  const dailyTrend = transactions
    .reduce((acc, t) => {
      const day = new Date(t.date).toLocaleDateString('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit'});
      if (!acc[day]) {
        acc[day] = { income: 0, expense: 0 };
      }
      if (t.type === 'income') acc[day].income += t.amount;
      if (t.type === 'expense') acc[day].expense += t.amount;
      return acc;
    }, {} as Record<string, { income: number, expense: number }>)
  
  const sortedDays = Object.keys(dailyTrend).sort();

  const cumulativeTrend = sortedDays.map(day => ({
    date: day,
    ...dailyTrend[day]
  }));

  return { categorySpend, cumulativeTrend };
}
