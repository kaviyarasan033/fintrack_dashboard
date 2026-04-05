import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/staticData';
import {
  Search, Filter, Plus, ArrowUpDown, ArrowUp, ArrowDown,
  Pencil, Trash2, X, Check, Download, SlidersHorizontal
} from 'lucide-react';
import toast from 'react-hot-toast';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(val));

function TransactionModal({ tx, onSave, onClose }) {
  const isEdit = !!tx?.id;
  const [form, setForm] = useState(
    tx || { name: '', merchant: '', category: 'Food & Dining', type: 'expense', amount: '', date: new Date().toISOString().slice(0, 10), account: 'Primary Checking' }
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    onSave({ ...form, amount: form.type === 'expense' ? -Math.abs(amount) : Math.abs(amount) });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Transaction Name</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Starbucks" required />
            </div>
            <div className="form-group">
              <label className="form-label">Merchant / Source</label>
              <input className="form-input" name="merchant" value={form.merchant} onChange={handleChange} placeholder="e.g. Card ending 4592" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Amount (USD)</label>
              <input className="form-input" type="number" name="amount" value={form.amount} onChange={handleChange} placeholder="0.00" step="0.01" min="0" required />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-input" name="type" value={form.type} onChange={handleChange}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Account</label>
            <select className="form-input" name="account" value={form.account} onChange={handleChange}>
              <option>Primary Checking</option>
              <option>Savings</option>
              <option>Corporate Card</option>
              <option>Investment</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">
              <Check size={16} /> {isEdit ? 'Update' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TransactionsPage() {
  const { user, filters, setFilter, resetFilters, getFilteredTransactions, addTransaction, editTransaction, deleteTransaction } = useApp();
  const isAdmin = user?.role === 'admin';

  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleResetFilters = () => {
    resetFilters();
    toast('Filters cleared', { icon: '🔄' });
  };

  const handleFilterChange = (filterObj) => {
    setFilter(filterObj);
    const key = Object.keys(filterObj)[0];
    if (key === 'category' && filterObj.category !== 'all') {
      toast(`Filtering by category: ${filterObj.category}`, { icon: '🏷️', duration: 2000 });
    } else if (key === 'type' && filterObj.type !== 'all') {
      toast(`Showing ${filterObj.type} transactions only`, { icon: filterObj.type === 'income' ? '📈' : '📉', duration: 2000 });
    }
  };

  const filtered = getFilteredTransactions();

  const handleSave = (tx) => {
    const isEdit = !!tx.id;
    if (isEdit) {
      editTransaction(tx);
      toast.success(`✅ Transaction updated successfully`);
    } else {
      addTransaction(tx);
      toast.success(`➕ "${tx.name}" added to transactions`);
    }
    setModalOpen(false);
    setEditTx(null);
  };

  const handleEdit = (tx) => { setEditTx(tx); setModalOpen(true); };
  const handleDeleteConfirm = () => {
    const tx = filtered.find(t => t.id === deleteId);
    deleteTransaction(deleteId);
    setDeleteId(null);
    toast.success(`🗑️ "${tx?.name || 'Transaction'}" deleted`);
  };

  const toggleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilter({ sortBy: field, sortOrder: 'desc' });
    }
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ArrowUpDown size={13} className="sort-icon" />;
    return filters.sortOrder === 'asc' ? <ArrowUp size={13} className="sort-icon active" /> : <ArrowDown size={13} className="sort-icon active" />;
  };

  const exportCSV = () => {
    const headers = ['Date', 'Name', 'Merchant', 'Category', 'Type', 'Amount', 'Account'];
    const rows = filtered.map((t) => [t.date, t.name, t.merchant, t.category, t.type, t.amount, t.account]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'fintrack_transactions.csv'; a.click();
    toast.success(`💾 Exported ${filtered.length} transactions as CSV`);
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">Real-time overview of your capital flow. Showing {filtered.length} transactions.</p>
        </div>
        <div className="header-actions">
          <button id="export-csv" className="btn-secondary" onClick={exportCSV}>
            <Download size={16} /> Export CSV
          </button>
          {isAdmin && (
            <button id="add-transaction" className="btn-primary" onClick={() => { setEditTx(null); setModalOpen(true); }}>
              <Plus size={16} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Role Note for Viewer */}
      {!isAdmin && (
        <div className="role-notice">
          <span>👁 Viewer Mode — You can browse transactions but cannot add or edit them.</span>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="filter-bar">
        <div className="search-wrap">
          <Search size={16} className="search-icon" />
          <input
            id="tx-search"
            type="text"
            className="search-input"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter({ search: e.target.value })}
          />
          {filters.search && <button className="clear-btn" onClick={() => setFilter({ search: '' })}><X size={14} /></button>}
        </div>

        <button id="toggle-filters" className={`filter-toggle-btn ${filtersOpen ? 'active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}>
          <SlidersHorizontal size={16} /> Filters
        </button>

        {(filters.category !== 'all' || filters.type !== 'all') && (
          <button className="btn-ghost" onClick={handleResetFilters}><X size={14} /> Clear</button>
        )}
      </div>

      {filtersOpen && (
        <div className="filters-panel">
          <div className="filter-group">
            <label className="form-label">Category</label>
            <select className="form-input" value={filters.category} onChange={(e) => handleFilterChange({ category: e.target.value })}>
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="form-label">Type</label>
            <select className="form-input" value={filters.type} onChange={(e) => handleFilterChange({ type: e.target.value })}>
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="form-label">Sort By</label>
            <select className="form-input" value={filters.sortBy} onChange={(e) => setFilter({ sortBy: e.target.value })}>
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>
      )}

      {/* Transactions Table */}
      <div className="table-card">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💸</div>
            <h3>No transactions found</h3>
            <p>Try adjusting your filters or search query.</p>
            <button className="btn-secondary" onClick={handleResetFilters}>Reset Filters</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="tx-table">
              <thead>
                <tr>
                  <th onClick={() => toggleSort('date')} className="sortable">
                    Date <SortIcon field="date" />
                  </th>
                  <th onClick={() => toggleSort('name')} className="sortable">
                    Transaction <SortIcon field="name" />
                  </th>
                  <th>Category</th>
                  <th>Account</th>
                  <th>Type</th>
                  <th onClick={() => toggleSort('amount')} className="sortable text-right">
                    Amount <SortIcon field="amount" />
                  </th>
                  {isAdmin && <th className="text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id} className="tx-row">
                    <td className="tx-date">{new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td>
                      <div className="tx-name-cell">
                        <div className={`tx-dot ${tx.type}`} />
                        <div>
                          <div className="tx-name">{tx.name}</div>
                          <div className="tx-merchant">{tx.merchant}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="cat-badge">{tx.category}</span></td>
                    <td className="tx-account">{tx.account}</td>
                    <td>
                      <span className={`type-badge ${tx.type}`}>
                        {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                      </span>
                    </td>
                    <td className={`tx-amount text-right ${tx.type}`}>
                      {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    {isAdmin && (
                      <td className="tx-actions text-right">
                        <button id={`edit-tx-${tx.id}`} className="action-btn edit" onClick={() => handleEdit(tx)}><Pencil size={14} /></button>
                        <button id={`delete-tx-${tx.id}`} className="action-btn delete" onClick={() => setDeleteId(tx.id)}><Trash2 size={14} /></button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <TransactionModal
          tx={editTx}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditTx(null); }}
        />
      )}

      {/* Delete Confirm */}
      {deleteId && (
        <div className="modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
            <h3>Delete Transaction?</h3>
            <p>This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setDeleteId(null)}>Cancel</button>
              <button className="btn-danger" onClick={handleDeleteConfirm}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
