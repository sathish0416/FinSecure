import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ArrowUpRight, ArrowDownRight, Wallet, PieChart, TrendingUp, Calendar, Filter } from 'lucide-react';
import api from '../api/axios';
import '../styles/Dashboard.css';

const ViewerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [summary, setSummary] = useState(null);
  const [categorySummary, setCategorySummary] = useState([]);
  const [monthlyTrends, setMonthlyTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, categoryRes, trendsRes] = await Promise.all([
          api.get('/dashboard/summary'),
          api.get('/dashboard/category-summary'),
          api.get('/dashboard/monthly-trends')
        ]);
        
        setSummary(summaryRes.data);
        setCategorySummary(categoryRes.data);
        setMonthlyTrends(trendsRes.data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error('Dashboard data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading financial overview...</p>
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
          <h1>Financial Overview</h1>
          <p className="text-secondary">Welcome back, {user?.email?.split('@')[0]}. Here's your financial snapshot.</p>
        </div>
        <div className="role-badge viewer">
          <span>VIEWER</span>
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

      {/* Analytics Section */}
      <div className="analytics-grid">
        {/* Category Breakdown */}
        <div className="analytics-card">
          <div className="card-header">
            <h3>Category Breakdown</h3>
            <PieChart size={20} className="card-icon" />
          </div>
          <div className="category-list">
            {categorySummary.map((category, index) => {
              const amount = category.totalAmount || 0;
              const maxAmount = Math.max(...categorySummary.map(c => c.totalAmount || 0));
              return (
                <div key={index} className="category-item">
                  <div className="category-info">
                    <span className="category-name">{category.categoryName || 'Unknown'}</span>
                    <span className="category-amount">${amount.toLocaleString()}</span>
                  </div>
                  <div className="category-bar">
                    <div 
                      className="category-fill" 
                      style={{ 
                        width: `${maxAmount > 0 ? (amount / maxAmount) * 100 : 0}%` 
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="analytics-card">
          <div className="card-header">
            <h3>Monthly Trends</h3>
            <TrendingUp size={20} className="card-icon" />
          </div>
          <div className="trend-list">
            {monthlyTrends.slice(0, 6).map((trend, index) => {
              const income = trend.totalIncome || 0;
              const expense = trend.totalExpense || 0;
              return (
                <div key={index} className="trend-item">
                  <div className="trend-month">{trend.month || 'Unknown'}</div>
                  <div className="trend-amounts">
                    <span className="trend-income">+${income.toLocaleString()}</span>
                    <span className="trend-expense">-${expense.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Access Notice */}
      <div className="access-notice">
        <div className="notice-icon">ℹ️</div>
        <div className="notice-content">
          <h4>View-Only Access</h4>
          <p>You have VIEWER role access. You can view financial data but cannot modify records. Contact an administrator for enhanced access.</p>
        </div>
      </div>
    </div>
  );
};

export default ViewerDashboard;
