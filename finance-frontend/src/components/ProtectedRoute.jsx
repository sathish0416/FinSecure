import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from './Navbar';

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="container" style={{paddingTop: '100px', textAlign: 'center'}}>Authenticating...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div>
        <Navbar />
        <div className="container" style={{paddingTop: '60px', textAlign: 'center'}}>
          <h2 className="text-danger">Access Denied</h2>
          <p className="text-secondary">Your role ({user.role}) does not have permission to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
};

export default ProtectedRoute;
