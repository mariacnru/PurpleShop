import React from 'react';
import AuthProvider from '../../context/AuthProvider';
import { Toaster } from 'sonner';
import { Outlet } from 'react-router';

const CustomerDashboardLayout = () => {
  return (
    <AuthProvider>
      <Toaster
        position="top-left"
        toastOptions={{
          style: {
            fontFamily: 'IRANSansX',
          },
        }}
      />
      <main id="application" className="flex gap-10 min-h-dvh">
        <section className="container mx-auto  py-4" id="content">
          <Outlet />
        </section>
      </main>
    </AuthProvider>
  );
};

export default CustomerDashboardLayout;
