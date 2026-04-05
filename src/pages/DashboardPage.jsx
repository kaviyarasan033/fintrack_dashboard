import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { BALANCE_TREND, SPENDING_BY_CATEGORY } from '../data/staticData';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, Wallet, Target } from 'lucide-react';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

function StatCard({ title, value, subtitle, icon: Icon, trend, color, id }) {
  return (
    <div className="stat-card" id={id}>
      <div className="stat-card-top">
        <div className="stat-icon" style={{ background: `${color}22`, color }}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <div className={`stat-trend ${trend > 0 ? 'up' : 'down'}`}>
            {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div className="stat-label">{title}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-sub">{subtitle}</div>
    </div>
  );
}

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

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function DashboardPage() {
  const { transactions } = useApp();

  const recent = transactions.slice(0, 5);

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Financial Dashboard</h1>
          <p className="page-subtitle">Real-time oversight of your digital assets and liabilities.</p>
        </div>
        <div className="page-header-date">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        <StatCard id="card-balance" title="Total Balance" value={formatCurrency(142500)} subtitle="All accounts combined" icon={Wallet} trend={4.2} color="#c0c1ff" />
        <StatCard id="card-income" title="Monthly Income" value={formatCurrency(12400)} subtitle="8 deposits processed" icon={TrendingUp} trend={8.1} color="#4edea3" />
        <StatCard id="card-expenses" title="Monthly Expenses" value={formatCurrency(4850)} subtitle="14 transactions pending" icon={DollarSign} trend={-2.5} color="#ffb2b7" />
        <StatCard id="card-savings" title="Savings Rate" value="61%" subtitle="Exceeding goal by 11%" icon={Target} trend={11} color="#8083ff" />
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        {/* Balance Trend */}
        <div className="chart-card chart-card-wide">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Balance Trend</h3>
              <p className="chart-subtitle">Historical performance (last 6 months)</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={BALANCE_TREND} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4edea3" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4edea3" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffb2b7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ffb2b7" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c0c1ff" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#c0c1ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#464554" strokeOpacity={0.3} />
                <XAxis dataKey="month" tick={{ fill: '#c7c4d7', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#c7c4d7', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="balance" stroke="#c0c1ff" strokeWidth={2.5} fill="url(#balanceGrad)" name="Balance" />
                <Area type="monotone" dataKey="income" stroke="#4edea3" strokeWidth={2} fill="url(#incomeGrad)" name="Income" />
                <Area type="monotone" dataKey="expenses" stroke="#ffb2b7" strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spending Donut */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Spending by Category</h3>
              <p className="chart-subtitle">Current month breakdown</p>
            </div>
          </div>
          <div className="chart-container donut-container">
            <ResponsiveContainer width="100%" height={190}>
              <PieChart>
                <Pie
                  data={SPENDING_BY_CATEGORY}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={80}
                  innerRadius={38}
                  dataKey="amount"
                >
                  {SPENDING_BY_CATEGORY.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-legend">
              {SPENDING_BY_CATEGORY.slice(0, 5).map((item) => (
                <div key={item.category} className="legend-item">
                  <span className="legend-dot" style={{ background: item.color }} />
                  <span className="legend-label">{item.category}</span>
                  <span className="legend-amount">{formatCurrency(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Recent Transactions</h3>
            <p className="chart-subtitle">Latest financial activity</p>
          </div>
        </div>
        <div className="recent-tx-list">
          {recent.map((tx) => (
            <div key={tx.id} className="recent-tx-item">
              <div className={`tx-type-dot ${tx.type}`} />
              <div className="tx-info">
                <div className="tx-name">{tx.name}</div>
                <div className="tx-meta">{tx.merchant} · {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
              </div>
              <div className="tx-cat-pill">{tx.category}</div>
              <div className={`tx-amount ${tx.type}`}>
                {tx.type === 'income' ? '+' : ''}{formatCurrency(Math.abs(tx.amount))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
