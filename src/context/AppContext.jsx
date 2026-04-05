import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS, USERS } from '../data/staticData';

const AppContext = createContext(null);

const initialState = {
  user: null,
  isAuthenticated: false,
  transactions: [],
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  },
  activeTab: 'dashboard',
  darkMode: true,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false, activeTab: 'dashboard' };
    case 'SET_ROLE':
      return { ...state, user: { ...state.user, role: action.payload } };
    case 'SET_TAB':
      return { ...state, activeTab: action.payload };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem('fintrack_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...init,
          user: parsed.user || null,
          isAuthenticated: parsed.isAuthenticated || false,
          transactions: parsed.transactions || INITIAL_TRANSACTIONS,
          darkMode: parsed.darkMode !== undefined ? parsed.darkMode : true,
        };
      }
    } catch {}
    return { ...init, transactions: INITIAL_TRANSACTIONS };
  });

  useEffect(() => {
    localStorage.setItem(
      'fintrack_state',
      JSON.stringify({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        transactions: state.transactions,
        darkMode: state.darkMode,
      })
    );
  }, [state.user, state.isAuthenticated, state.transactions, state.darkMode]);

  const login = (email, password) => {
    const user = USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      const { password: _, ...safeUser } = user;
      dispatch({ type: 'LOGIN', payload: safeUser });
      return { success: true, user: safeUser };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => dispatch({ type: 'LOGOUT' });
  const setRole = (role) => dispatch({ type: 'SET_ROLE', payload: role });
  const setTab = (tab) => dispatch({ type: 'SET_TAB', payload: tab });
  const addTransaction = (tx) => dispatch({ type: 'ADD_TRANSACTION', payload: { ...tx, id: Date.now() } });
  const editTransaction = (tx) => dispatch({ type: 'EDIT_TRANSACTION', payload: tx });
  const deleteTransaction = (id) => dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  const setFilter = (filter) => dispatch({ type: 'SET_FILTER', payload: filter });
  const resetFilters = () => dispatch({ type: 'RESET_FILTERS' });
  const toggleDarkMode = () => dispatch({ type: 'TOGGLE_DARK_MODE' });

  const getFilteredTransactions = () => {
    let result = [...state.transactions];
    const { search, category, type, sortBy, sortOrder } = state.filters;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.merchant.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }
    if (category !== 'all') result = result.filter((t) => t.category === category);
    if (type !== 'all') result = result.filter((t) => t.type === type);

    result.sort((a, b) => {
      let valA = a[sortBy], valB = b[sortBy];
      if (sortBy === 'amount') { valA = Math.abs(valA); valB = Math.abs(valB); }
      if (sortBy === 'date') { valA = new Date(valA); valB = new Date(valB); }
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        login,
        logout,
        setRole,
        setTab,
        addTransaction,
        editTransaction,
        deleteTransaction,
        setFilter,
        resetFilters,
        toggleDarkMode,
        getFilteredTransactions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
