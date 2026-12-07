import { Outlet, ScrollRestoration } from 'react-router';
import Footer from '../Common/Footer';
import Header from '../Common/Header';
import { Toaster } from 'sonner';
import AuthProvider from '../../context/AuthProvider';
import CartProvider from '../../context/CartProvider';

const AppLayout = () => {
  return (
    <AuthProvider>
      <ScrollRestoration />
      <CartProvider>
        <Toaster
          position="top-left"
          toastOptions={{
            style: {
              fontFamily: 'IRANSansX',
            },
          }}
        />
        <Header />
        <Outlet />
        <Footer />
      </CartProvider>
    </AuthProvider>
  );
};

export default AppLayout;
