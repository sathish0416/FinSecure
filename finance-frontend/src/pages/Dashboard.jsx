import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ViewerDashboard from '../components/ViewerDashboard';
import AnalystDashboard from '../components/AnalystDashboard';
import AdminDashboard from '../components/AdminDashboard';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <div className="container" style={{paddingTop: '100px', textAlign: 'center'}}>Loading user information...</div>;
  }

  // Route to appropriate dashboard based on user role
  switch (user.role) {
    case 'ROLE_ADMIN':
      return <AdminDashboard />;
    case 'ROLE_ANALYST':
      return <AnalystDashboard />;
    case 'ROLE_VIEWER':
    default:
      return <ViewerDashboard />;
  }
};

export default Dashboard;
