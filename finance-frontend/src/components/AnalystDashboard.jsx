import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ArrowUpRight, ArrowDownRight, Wallet, PieChart, TrendingUp, Calendar, Filter, Download, Search, BarChart3 } from 'lucide-react';
import api from '../api/axios';
import '../styles/Dashboard.css';

const AnalystDashboard = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [categorySummary, setCategorySummary] = useState([]);
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    type: '',
    categoryId: '',
    date: '',
    searchTerm: ''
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

  const applyFilters = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.categoryId) queryParams.append('categoryId', filters.categoryId);
      if (filters.date) queryParams.append('date', filters.date);
      
      const response = await api.get(`/transactions/filter?${queryParams}`);
      let filtered = response.data;
      
      // Apply client-side search filter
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
        <p>Loading analytics dashboard...</p>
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
          <h1>Analytics Dashboard</h1>
          <p className="text-secondary">Advanced financial insights and analysis tools.</p>
        </div>
        <div className="header-actions">
          <button onClick={exportData} className="btn btn-secondary">
            <Download size={16} style={{ marginRight: '8px' }} />
            Export Data
          </button>
          <div className="role-badge analyst">
            <span>ANALYST</span>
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

      {/* Advanced Analytics */}
      <div className="analytics-section">
        <div className="section-header">
          <h2>Financial Analytics</h2>
          <BarChart3 size={20} />
        </div>
        
        <div className="analytics-grid">
          {/* Enhanced Category Breakdown */}
          <div className="analytics-card large">
            <div className="card-header">
              <h3>Category Analysis</h3>
              <PieChart size={20} className="card-icon" />
            </div>
            <div className="category-analysis">
              {categorySummary.map((category, index) => {
                const amount = category.totalAmount || 0;
                const percentage = summary.totalExpense ? ((amount / summary.totalExpense) * 100).toFixed(1) : 0;
                return (
                  <div key={index} className="category-item detailed">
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

          {/* Enhanced Monthly Trends */}
          <div className="analytics-card large">
            <div className="card-header">
              <h3>Monthly Performance</h3>
              <TrendingUp size={20} className="card-icon" />
            </div>
            <div className="trend-analysis">
              {monthlyTrends.slice(0, 12).map((trend, index) => {
                const income = trend.totalIncome || 0;
                const expense = trend.totalExpense || 0;
                const netChange = income - expense;
                return (
                  <div key={index} className="trend-item detailed">
                    <div className="trend-month">{trend.month || 'Unknown'}</div>
                    <div className="trend-metrics">
                      <div className="trend-amounts">
                        <span className="trend-income">+${income.toLocaleString()}</span>
                        <span className="trend-expense">-${expense.toLocaleString()}</span>
                      </div>
                      <div className={`trend-net ${netChange >= 0 ? 'positive' : 'negative'}`}>
                        {netChange >= 0 ? '+' : ''}{netChange.toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Analysis with Filters */}
      <div className="transaction-section">
        <div className="section-header">
          <h2>Transaction Analysis</h2>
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

      {/* Access Notice */}
      <div className="access-notice">
        <div className="notice-icon">📊</div>
        <div className="notice-content">
          <h4>Analyst Access</h4>
          <p>You have ANALYST role access with full viewing and analytical capabilities. Contact an administrator for transaction modification permissions.</p>
        </div>
      </div>
    </div>
  );
};

export default AnalystDashboard;
