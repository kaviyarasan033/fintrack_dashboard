import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line
} from 'recharts';
import { useApp } from '../context/AppContext';
import { SPENDING_BY_CATEGORY, MONTHLY_COMPARISON, CATEGORIES } from '../data/staticData';
import { TrendingUp, TrendingDown, AlertCircle, Lightbulb, Target, Award } from 'lucide-react';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function InsightCard({ icon: Icon, title, value, description, color, trend }) {
  return (
    <div className="insight-card" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="insight-icon" style={{ color, background: `${color}20` }}>
        <Icon size={20} />
      </div>
      <div className="insight-body">
        <div className="insight-title">{title}</div>
        <div className="insight-value" style={{ color }}>{value}</div>
        <div className="insight-desc">{description}</div>
      </div>
      {trend && (
        <div className={`insight-trend ${trend > 0 ? 'up' : 'down'}`}>
          {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
}

export default function InsightsPage() {
  const { transactions } = useApp();

  // Calculate spending by category from actual transactions
  const expenseTxs = transactions.filter((t) => t.type === 'expense');
  const catTotals = {};
  expenseTxs.forEach((t) => {
    const cat = t.category;
    catTotals[cat] = (catTotals[cat] || 0) + Math.abs(t.amount);
  });

  const catData = Object.entries(catTotals)
    .map(([category, amount], i) => ({
      category,
      amount: parseFloat(amount.toFixed(2)),
      color: SPENDING_BY_CATEGORY[i % SPENDING_BY_CATEGORY.length]?.color || '#6366f1',
    }))
    .sort((a, b) => b.amount - a.amount);

  const topCategory = catData[0];
  const totalExpenses = catData.reduce((s, x) => s + x.amount, 0);
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const netSavings = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0;

  // Monthly breakdown from transactions
  const monthlyMap = {};
  transactions.forEach((t) => {
    const month = new Date(t.date).toLocaleString('en-US', { month: 'short' });
    if (!monthlyMap[month]) monthlyMap[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') monthlyMap[month].income += t.amount;
    else monthlyMap[month].expenses += Math.abs(t.amount);
  });

  const monthlyData = Object.values(monthlyMap).slice(-4);

  const avgMonthlyExpense = monthlyData.length > 0
    ? monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length
    : 0;

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Financial Insights</h1>
          <p className="page-subtitle">Deep analysis of your spending patterns and financial health.</p>
        </div>
      </div>

      {/* Key Insight Cards */}
      <div className="insights-grid">
        <InsightCard
          icon={Award}
          title="Highest Spending Category"
          value={topCategory ? topCategory.category : 'N/A'}
          description={topCategory ? `${formatCurrency(topCategory.amount)} this period` : 'No data available'}
          color="#ffb2b7"
          trend={-3.2}
        />
        <InsightCard
          icon={Target}
          title="Savings Rate"
          value={`${savingsRate}%`}
          description={savingsRate >= 20 ? '🎉 Excellent! Above the 20% benchmark' : 'Try to increase savings to 20%'}
          color="#4edea3"
          trend={11}
        />
        <InsightCard
          icon={TrendingDown}
          title="Avg Monthly Expenses"
          value={formatCurrency(avgMonthlyExpense)}
          description="Based on recent activity"
          color="#8083ff"
          trend={-2.1}
        />
        <InsightCard
          icon={Lightbulb}
          title="Unallocated Capital"
          value={formatCurrency(netSavings)}
          description="Consider diversifying into growth portfolio"
          color="#c0c1ff"
          trend={8}
        />
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Monthly Comparison Bar Chart */}
        <div className="chart-card chart-card-wide">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Monthly Comparison</h3>
              <p className="chart-subtitle">Income vs Expenses over recent months</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData.length > 0 ? monthlyData : MONTHLY_COMPARISON} margin={{ top: 10, right: 20, left: 0, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#464554" strokeOpacity={0.3} />
                <XAxis dataKey="month" tick={{ fill: '#c7c4d7', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#c7c4d7', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ color: '#c7c4d7', fontSize: 12 }} />
                <Bar dataKey="income" fill="#4edea3" radius={[6, 6, 0, 0]} name="Income" />
                <Bar dataKey="expenses" fill="#ffb2b7" radius={[6, 6, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Category Breakdown</h3>
              <p className="chart-subtitle">All-time spending by category</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={catData.slice(0, 7)}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  innerRadius={40}
                  dataKey="amount"
                  nameKey="category"
                >
                  {catData.slice(0, 7).map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Legend
                  formatter={(value) => <span style={{ color: '#c7c4d7', fontSize: 11 }}>{value}</span>}
                  wrapperStyle={{ fontSize: 11 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Spending Breakdown Bar List */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Spending Analysis</h3>
            <p className="chart-subtitle">Category-wise breakdown with progress indicators</p>
          </div>
        </div>
        <div className="spending-analysis-list">
          {catData.slice(0, 8).map((item) => {
            const pct = totalExpenses > 0 ? ((item.amount / totalExpenses) * 100).toFixed(1) : 0;
            return (
              <div key={item.category} className="spending-row">
                <div className="spending-label">
                  <span className="spending-dot" style={{ background: item.color }} />
                  <span>{item.category}</span>
                </div>
                <div className="spending-bar-wrap">
                  <div className="spending-bar">
                    <div className="spending-bar-fill" style={{ width: `${pct}%`, background: item.color }} />
                  </div>
                </div>
                <div className="spending-meta">
                  <span className="spending-pct">{pct}%</span>
                  <span className="spending-amt">{formatCurrency(item.amount)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Observations */}
      <div className="chart-card observations-card">
        <div className="chart-header">
          <h3 className="chart-title">Key Observations</h3>
        </div>
        <div className="observations-list">
          <div className="observation-item positive">
            <AlertCircle size={16} />
            <span>Your savings rate of <strong>{savingsRate}%</strong> is {savingsRate >= 20 ? 'above' : 'below'} the recommended 20% benchmark.</span>
          </div>
          {topCategory && (
            <div className="observation-item warning">
              <AlertCircle size={16} />
              <span><strong>{topCategory.category}</strong> is your highest spending category at {formatCurrency(topCategory.amount)}. Consider reviewing your budget here.</span>
            </div>
          )}
          <div className="observation-item info">
            <Lightbulb size={16} />
            <span>You have <strong>{formatCurrency(netSavings)}</strong> in unallocated capital. Consider diversifying into your growth portfolio.</span>
          </div>
          <div className="observation-item positive">
            <TrendingUp size={16} />
            <span>Your total balance has grown by <strong>4.2%</strong> compared to last month.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
