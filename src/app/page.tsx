"use client";

import DashboardLayout from '@/components/layout/DashboardLayout';
import LoginScreen from '@/components/LoginScreen';
import { AuthProvider, useAuth } from '@/context/AuthContext';

function AppContent() {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <LoginScreen />;
  }

  return <DashboardLayout />;
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
