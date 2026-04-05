// Static financial data for FinTrack Dashboard

export const USERS = [
  {
    id: 1,
    name: 'Alex Morgan',
    email: 'admin@fintrack.io',
    password: 'admin123',
    role: 'admin',
    avatar: 'AM',
    avatarColor: '#6366f1',
  },
  {
    id: 2,
    name: 'Jordan Lee',
    email: 'viewer@fintrack.io',
    password: 'viewer123',
    role: 'viewer',
    avatar: 'JL',
    avatarColor: '#4edea3',
  },
];

export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Education',
  'Travel',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2026-04-04', name: 'Salary Deposit', merchant: 'Global Tech Inc.', category: 'Salary', type: 'income', amount: 8500.00, account: 'Primary Checking' },
  { id: 2, date: '2026-04-03', name: 'Starbucks Reserve', merchant: 'Card Ending 4592', category: 'Food & Dining', type: 'expense', amount: -14.50, account: 'Primary Checking' },
  { id: 3, date: '2026-04-03', name: 'Uber Technologies', merchant: 'Corporate Account', category: 'Transportation', type: 'expense', amount: -28.90, account: 'Corporate Card' },
  { id: 4, date: '2026-04-02', name: 'Netflix Subscription', merchant: 'Entertainment', category: 'Entertainment', type: 'expense', amount: -15.99, account: 'Primary Checking' },
  { id: 5, date: '2026-04-02', name: 'Apple Store NYC', merchant: 'Electronics', category: 'Shopping', type: 'expense', amount: -299.00, account: 'Primary Checking' },
  { id: 6, date: '2026-04-01', name: 'Freelance Project', merchant: 'Design Studio Co.', category: 'Freelance', type: 'income', amount: 3200.00, account: 'Savings' },
  { id: 7, date: '2026-03-31', name: 'Whole Foods Market', merchant: 'Grocery', category: 'Food & Dining', type: 'expense', amount: -127.45, account: 'Primary Checking' },
  { id: 8, date: '2026-03-30', name: 'Electric Bill', merchant: 'City Power Co.', category: 'Utilities', type: 'expense', amount: -89.00, account: 'Primary Checking' },
  { id: 9, date: '2026-03-29', name: 'Investment Return', merchant: 'Vanguard Portfolio', category: 'Investment', type: 'income', amount: 540.00, account: 'Investment' },
  { id: 10, date: '2026-03-28', name: 'Delta Airlines', merchant: 'Travel', category: 'Travel', type: 'expense', amount: -345.00, account: 'Corporate Card' },
  { id: 11, date: '2026-03-27', name: 'Amazon Prime', merchant: 'Online Shopping', category: 'Shopping', type: 'expense', amount: -14.99, account: 'Primary Checking' },
  { id: 12, date: '2026-03-26', name: 'Gym Membership', merchant: 'Planet Fitness', category: 'Healthcare', type: 'expense', amount: -29.99, account: 'Primary Checking' },
  { id: 13, date: '2026-03-25', name: 'Coursera Subscription', merchant: 'Online Learning', category: 'Education', type: 'expense', amount: -49.00, account: 'Primary Checking' },
  { id: 14, date: '2026-03-24', name: 'Consulting Fee', merchant: 'TechCorp Ltd.', category: 'Freelance', type: 'income', amount: 1800.00, account: 'Savings' },
  { id: 15, date: '2026-03-23', name: 'Spotify Premium', merchant: 'Music Streaming', category: 'Entertainment', type: 'expense', amount: -9.99, account: 'Primary Checking' },
  { id: 16, date: '2026-03-22', name: 'Gas Station', merchant: 'Shell Express', category: 'Transportation', type: 'expense', amount: -55.00, account: 'Primary Checking' },
  { id: 17, date: '2026-03-21', name: 'Medical Checkup', merchant: 'City Hospital', category: 'Healthcare', type: 'expense', amount: -150.00, account: 'Primary Checking' },
  { id: 18, date: '2026-03-20', name: 'Dividend Income', merchant: 'Stock Portfolio', category: 'Investment', type: 'income', amount: 225.00, account: 'Investment' },
  { id: 19, date: '2026-03-19', name: 'Restaurant Dinner', merchant: 'The Capital Grille', category: 'Food & Dining', type: 'expense', amount: -185.00, account: 'Primary Checking' },
  { id: 20, date: '2026-03-18', name: 'Internet Bill', merchant: 'Comcast Business', category: 'Utilities', type: 'expense', amount: -79.99, account: 'Primary Checking' },
  { id: 21, date: '2026-03-17', name: 'Client Bonus', merchant: 'InnoTech Systems', category: 'Freelance', type: 'income', amount: 2500.00, account: 'Savings' },
  { id: 22, date: '2026-03-16', name: 'Target Store', merchant: 'Shopping Mall', category: 'Shopping', type: 'expense', amount: -96.50, account: 'Primary Checking' },
  { id: 23, date: '2026-03-15', name: 'Monthly Salary', merchant: 'Global Tech Inc.', category: 'Salary', type: 'income', amount: 8500.00, account: 'Primary Checking' },
  { id: 24, date: '2026-03-14', name: 'Parking Fine', merchant: 'City Transport', category: 'Transportation', type: 'expense', amount: -35.00, account: 'Primary Checking' },
];

export const BALANCE_TREND = [
  { month: 'Nov', balance: 118500, income: 9200, expenses: 3600 },
  { month: 'Dec', balance: 124200, income: 13500, expenses: 7800 },
  { month: 'Jan', balance: 128900, income: 11200, expenses: 4900 },
  { month: 'Feb', balance: 133600, income: 10800, expenses: 4200 },
  { month: 'Mar', balance: 138400, income: 13025, expenses: 4200 },
  { month: 'Apr', balance: 142500, income: 12400, expenses: 4850 },
];

export const SPENDING_BY_CATEGORY = [
  { category: 'Food & Dining', amount: 326.95, color: '#6366f1', percentage: 28 },
  { category: 'Shopping', amount: 410.49, color: '#4edea3', percentage: 35 },
  { category: 'Transportation', amount: 118.90, color: '#ffb2b7', percentage: 10 },
  { category: 'Entertainment', amount: 25.98, color: '#c0c1ff', percentage: 8 },
  { category: 'Healthcare', amount: 179.99, color: '#8083ff', percentage: 10 },
  { category: 'Utilities', amount: 168.99, color: '#ffb2b754', percentage: 6 },
  { category: 'Other', amount: 49.00, color: '#464554', percentage: 3 },
];

export const MONTHLY_COMPARISON = [
  { month: 'Jan', income: 11200, expenses: 4900 },
  { month: 'Feb', income: 10800, expenses: 4200 },
  { month: 'Mar', income: 13025, expenses: 4200 },
  { month: 'Apr', income: 12400, expenses: 4850 },
];

export const SUMMARY_STATS = {
  totalBalance: 142500.00,
  monthlyIncome: 12400.00,
  monthlyExpenses: 4850.00,
  savingsRate: 61,
  incomeDeposits: 8,
  pendingTransactions: 14,
};
