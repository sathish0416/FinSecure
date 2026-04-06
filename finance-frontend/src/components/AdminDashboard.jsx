import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ArrowUpRight, ArrowDownRight, Wallet, PieChart, TrendingUp, Users, Plus, Edit2, Trash2, Search, Filter, Download, BarChart3, Settings, UserPlus } from 'lucide-react';
import api from '../api/axios';
import '../styles/Dashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [categorySummary, setCategorySummary] = useState([]);
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal states
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    type: '',
    categoryId: '',
    date: '',
    searchTerm: ''
  });

  // Form states
  const [transactionForm, setTransactionForm] = useState({
    amount: '',
    type: 'EXPENSE',
    categoryId: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'VIEWER'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, categoryRes, trendsRes, transRes] = await Promise.all([
          api.get('/dashboard/summary'),
          api.get('/dashboard/category-summary'),
          api.get('/dashboard/monthly-trends'),
          api.get('/transactions')
        ]);
        
        setSummary(summaryRes.data);
        setCategorySummary(categoryRes.data);
        setMonthlyTrends(trendsRes.data);
        setTransactions(transRes.data);
        setFilteredTransactions(transRes.data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchUsers = async () => {
    try {
      // Note: This endpoint would need to be added to backend
      const response = await api.get('/admin/users');
      setUsers(response.data);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
  };

  const applyFilters = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.categoryId) queryParams.append('categoryId', filters.categoryId);
      if (filters.date) queryParams.append('date', filters.date);
      
      const response = await api.get(`/transactions/filter?${queryParams}`);
      let filtered = response.data;
      
      if (filters.searchTerm) {
        filtered = filtered.filter(trx => 
          trx.notes?.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          trx.category?.name?.toLowerCase().includes(filters.searchTerm.toLowerCase())
        );
      }
      
      setFilteredTransactions(filtered);
    } catch (err) {
      console.error('Filter error:', err);
    }
  };

  const handleTransactionSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTransaction) {
        await api.put(`/transactions/${editingTransaction.id}`, transactionForm);
      } else {
        await api.post('/transactions', transactionForm);
      }
      
      // Refresh transactions
      const response = await api.get('/transactions');
      setTransactions(response.data);
      setFilteredTransactions(response.data);
      
      setShowTransactionModal(false);
      setEditingTransaction(null);
      setTransactionForm({
        amount: '',
        type: 'EXPENSE',
        categoryId: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      });
    } catch (err) {
      console.error('Transaction error:', err);
    }
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await api.delete(`/transactions/${id}`);
        setTransactions(transactions.filter(t => t.id !== id));
        setFilteredTransactions(filteredTransactions.filter(t => t.id !== id));
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleUserSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        // Update user (endpoint would need to be added)
        await api.put(`/admin/users/${editingUser.id}`, userForm);
      } else {
        await api.post('/users/register', userForm);
      }
      
      fetchUsers();
      setShowUserModal(false);
      setEditingUser(null);
      setUserForm({
        name: '',
        email: '',
        password: '',
        role: 'VIEWER'
      });
    } catch (err) {
      console.error('User management error:', err);
    }
  };

  const exportData = () => {
    const csvContent = [
      ['Date', 'Type', 'Category', 'Amount', 'Notes'],
      ...filteredTransactions.map(trx => [
        trx.date,
        trx.type,
        trx.category?.name || 'Uncategorized',
        trx.amount,
        trx.notes || ''
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <div className="error-icon">⚠️</div>
        <h3>Data Loading Error</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="text-secondary">Complete system control and management interface.</p>
        </div>
        <div className="header-actions">
          <button onClick={() => setShowUserModal(true)} className="btn btn-secondary">
            <UserPlus size={16} style={{ marginRight: '8px' }} />
            Manage Users
          </button>
          <button onClick={exportData} className="btn btn-secondary">
            <Download size={16} style={{ marginRight: '8px' }} />
            Export Data
          </button>
          <div className="role-badge admin">
            <span>ADMIN</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="metrics-grid">
        <div className="metric-card balance">
          <div className="metric-icon">
            <Wallet size={24} />
          </div>
          <div className="metric-content">
            <p className="metric-label">Total Balance</p>
            <h3 className="metric-value">${(summary?.netBalance || 0).toLocaleString()}</h3>
          </div>
        </div>
        
        <div className="metric-card income">
          <div className="metric-icon">
            <ArrowUpRight size={24} />
          </div>
          <div className="metric-content">
            <p className="metric-label">Total Income</p>
            <h3 className="metric-value text-success">${(summary?.totalIncome || 0).toLocaleString()}</h3>
          </div>
        </div>
        
        <div className="metric-card expense">
          <div className="metric-icon">
            <ArrowDownRight size={24} />
          </div>
          <div className="metric-content">
            <p className="metric-label">Total Expenses</p>
            <h3 className="metric-value text-danger">${(summary?.totalExpense || 0).toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button onClick={() => setShowTransactionModal(true)} className="btn btn-primary large">
          <Plus size={20} style={{ marginRight: '12px' }} />
          Add Transaction
        </button>
        <button onClick={fetchUsers} className="btn btn-secondary large">
          <Users size={20} style={{ marginRight: '12px' }} />
          View Users
        </button>
      </div>

      {/* Analytics Section */}
      <div className="analytics-section">
        <div className="section-header">
          <h2>System Analytics</h2>
          <BarChart3 size={20} />
        </div>
        
        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="card-header">
              <h3>Category Analysis</h3>
              <PieChart size={20} className="card-icon" />
            </div>
            <div className="category-list">
              {categorySummary.map((category, index) => {
                const amount = category.totalAmount || 0;
                const percentage = summary.totalExpense ? ((amount / summary.totalExpense) * 100).toFixed(1) : 0;
                return (
                  <div key={index} className="category-item">
                    <div className="category-info">
                      <span className="category-name">{category.categoryName || 'Unknown'}</span>
                      <div className="category-stats">
                        <span className="category-amount">${amount.toLocaleString()}</span>
                        <span className="category-percentage">{percentage}%</span>
                      </div>
                    </div>
                    <div className="category-bar">
                      <div 
                        className="category-fill" 
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: `hsl(${index * 60}, 70%, 50%)`
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="analytics-card">
            <div className="card-header">
              <h3>Monthly Trends</h3>
              <TrendingUp size={20} className="card-icon" />
            </div>
            <div className="trend-list">
              {monthlyTrends.slice(0, 6).map((trend, index) => {
                const income = trend.totalIncome || 0;
                const expense = trend.totalExpense || 0;
                const netChange = income - expense;
                return (
                  <div key={index} className="trend-item">
                    <div className="trend-month">{trend.month || 'Unknown'}</div>
                    <div className="trend-amounts">
                      <span className="trend-income">+${income.toLocaleString()}</span>
                      <span className="trend-expense">-${expense.toLocaleString()}</span>
                    </div>
                    <div className={`trend-net ${netChange >= 0 ? 'positive' : 'negative'}`}>
                      {netChange >= 0 ? '+' : ''}{netChange.toLocaleString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Management */}
      <div className="transaction-section">
        <div className="section-header">
          <h2>Transaction Management</h2>
          <div className="filter-controls">
            <div className="filter-group">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search transactions..."
                value={filters.searchTerm}
                onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                className="filter-input"
              />
            </div>
            <select 
              value={filters.type} 
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="filter-select"
            >
              <option value="">All Types</option>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({...filters, date: e.target.value})}
              className="filter-input"
            />
            <button onClick={applyFilters} className="btn btn-primary">
              <Filter size={16} style={{ marginRight: '8px' }} />
              Apply Filters
            </button>
          </div>
        </div>

        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Notes</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.slice(0, 20).map(trx => (
                <tr key={trx.id} className={`transaction-row ${trx.type.toLowerCase()}`}>
                  <td>{trx.date}</td>
                  <td>
                    <span className={`type-badge ${trx.type.toLowerCase()}`}>
                      {trx.type}
                    </span>
                  </td>
                  <td>{trx.category?.name || 'Uncategorized'}</td>
                  <td>{trx.notes || '-'}</td>
                  <td className={`amount ${trx.type.toLowerCase()}`}>
                    {trx.type === 'INCOME' ? '+' : '-'}${trx.amount}
                  </td>
                  <td className="actions">
                    <button 
                      onClick={() => {
                        setEditingTransaction(trx);
                        setTransactionForm({
                          amount: trx.amount,
                          type: trx.type,
                          categoryId: trx.category?.id || '',
                          date: trx.date,
                          notes: trx.notes || ''
                        });
                        setShowTransactionModal(true);
                      }}
                      className="btn btn-secondary small"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteTransaction(trx.id)}
                      className="btn btn-danger small"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTransactions.length === 0 && (
            <div className="no-data">
              <PieChart size={40} style={{ opacity: 0.3 }} />
              <p>No transactions found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Transaction Modal */}
      {showTransactionModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h3>
              <button onClick={() => setShowTransactionModal(false)} className="modal-close">×</button>
            </div>
            <form onSubmit={handleTransactionSubmit} className="modal-form">
              <div className="form-group">
                <label>Amount</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={transactionForm.amount}
                  onChange={(e) => setTransactionForm({...transactionForm, amount: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select
                  value={transactionForm.type}
                  onChange={(e) => setTransactionForm({...transactionForm, type: e.target.value})}
                >
                  <option value="EXPENSE">Expense</option>
                  <option value="INCOME">Income</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  required
                  value={transactionForm.date}
                  onChange={(e) => setTransactionForm({...transactionForm, date: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <input
                  type="text"
                  value={transactionForm.notes}
                  onChange={(e) => setTransactionForm({...transactionForm, notes: e.target.value})}
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowTransactionModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTransaction ? 'Update' : 'Create'} Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Management Modal */}
      {showUserModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>User Management</h3>
              <button onClick={() => setShowUserModal(false)} className="modal-close">×</button>
            </div>
            <div className="user-management">
              <div className="user-form">
                <h4>{editingUser ? 'Edit User' : 'Add New User'}</h4>
                <form onSubmit={handleUserSubmit}>
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      required
                      value={userForm.name}
                      onChange={(e) => setUserForm({...userForm, name: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      required
                      value={userForm.email}
                      onChange={(e) => setUserForm({...userForm, email: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      required={!editingUser}
                      value={userForm.password}
                      onChange={(e) => setUserForm({...userForm, password: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <select
                      value={userForm.role}
                      onChange={(e) => setUserForm({...userForm, role: e.target.value})}
                    >
                      <option value="VIEWER">Viewer</option>
                      <option value="ANALYST">Analyst</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                  <div className="modal-actions">
                    <button type="button" onClick={() => setShowUserModal(false)} className="btn btn-secondary">
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {editingUser ? 'Update' : 'Create'} User
                    </button>
                  </div>
                </form>
              </div>
              
              <div className="user-list">
                <h4>Existing Users</h4>
                {users.length === 0 ? (
                  <p>No users found. Click "View Users" to load user data.</p>
                ) : (
                  <div className="users-table">
                    {users.map(u => (
                      <div key={u.id} className="user-item">
                        <div className="user-info">
                          <span className="user-name">{u.name}</span>
                          <span className="user-email">{u.email}</span>
                          <span className={`user-role ${u.role.toLowerCase()}`}>{u.role}</span>
                        </div>
                        <div className="user-actions">
                          <button className="btn btn-secondary small">
                            <Edit2 size={14} />
                          </button>
                          <button className="btn btn-danger small">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
