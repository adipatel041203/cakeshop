// AdminRoute.js - Add this component to protect admin routes
import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const adminToken = localStorage.getItem('adminToken');
  const adminUser = JSON.parse(localStorage.getItem('adminUser') || '{}');
  
  // Check if user is authenticated and is admin
  if (!adminToken || !adminUser.isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

export default AdminRoute;