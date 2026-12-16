import React from 'react';
import { useContent } from '../context/ContentContext';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

export default function AdminPanel({ onBackToSite }) {
  const { isAuthenticated } = useContent();

  if (!isAuthenticated) {
    return <AdminLogin onBackToSite={onBackToSite} />;
  }

  return <AdminDashboard onBackToSite={onBackToSite} />;
}
