/* eslint-disable react-refresh/only-export-components */
import { createBrowserRouter } from 'react-router-dom';
import AboutUSPage from '../Pages/AboutUS.jsx';
import BlogPage from '../Pages/Blog.jsx';
import CartPage from '../Pages/Cart.jsx';
import ContactUSPage from '../Pages/ContactUS.jsx';
import HomePage from '../Pages/HomePage.jsx';
import ProductPage from '../Pages/Product.jsx';

import AppLayout from '../Components/Layouts/AppLayout.jsx';
import AuthPage from '../Pages/Auth.jsx';
import AuthLayout from '../Components/Layouts/AuthLayout.jsx';

import CMSLayout from '../Components/Layouts/CMSLayout.jsx';
import { redirect } from 'react-router';
import * as AuthService from './../services/auth.service.js';
import Forbidden from '../Pages/Forbidden.jsx';
import NotFound from '../Pages/NotFound.jsx';
import ModeratorProducts from '../Pages/Dashboard/moderator/products/Page.jsx';
import ModeratorUsers from '../Pages/Dashboard/moderator/users/Page.jsx';
import Index from '../Components/Templates/Dashboard/Templates/moderator/Categories/Index.jsx';
import CmsSkeleton from './../Components/Layouts/CmsSkeleton.jsx';
import CheckoutPage from '../Pages/CheckoutPage.jsx';

import CustomerDashboardLayout from './../Components/Layouts/CustomerDashboardLayout.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    HydrateFallback: () => <div>Loading...</div>,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about-us', element: <AboutUSPage /> },
      { path: 'contact-us', element: <ContactUSPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'product/:productSlug', element: <ProductPage /> },
      { path: 'blog/:blogID', element: <BlogPage /> },

      {
        path: 'auth',
        element: <AuthLayout />,
        children: [{ index: true, element: <AuthPage /> }],
      },

      { path: 'forbidden', element: <Forbidden /> },
      { path: '*', element: <NotFound /> },
    ],
  },

  {
    path: '/dashboard',
    element: <CMSLayout />,
    HydrateFallback: () => <CmsSkeleton />,
    children: [
      {
        path: 'moderator',
        loader: async () => {
          try {
            const { data } = await AuthService.getMe();
            if (!data.user.roles.includes('ADMIN')) {
              //ADMIN
              return redirect('/forbidden');
            }

            return data.user;
          } catch (error) {
            return redirect('/auth');
          }
        },
        children: [
          { index: true, loader: () => redirect('home') },
          { path: 'home', element: <div>Home Page</div> },
          { path: 'orders', element: <div>orders Page</div> },
          { path: 'products', element: <ModeratorProducts /> },
          { path: 'users', element: <ModeratorUsers /> },
          { path: 'categories', element: <Index /> },
        ],
      },
    ],
  },

  {
    path: '/customer-dashboard',
    element: <CustomerDashboardLayout />,
    // loader: async () => {
    //   try {
    //     const { data } = await AuthService.getMe();
    //     return data.user;
    //   } catch (error) {
    //     return redirect('/auth');
    //   }
    // },
    children: [
      { index: true, element: <div>Dashboard Overview</div> },
      { path: 'profile', element: <div>Profile Page</div> },
      { path: 'addresses', element: <div>Addresses Page</div> },
      { path: 'orders', element: <div>Orders Page</div> },
      { path: 'comments', element: <div>Comments Page</div> },
      { path: 'notifications', element: <div>Notifications Page</div> },
      { path: 'notes', element: <div>Notes Page</div> },
    ],
  },
]);

export default router;
