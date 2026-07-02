import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ApplyPage from './pages/ApplyPage';
import AdminPage from './pages/AdminPage';

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/apply', element: <ApplyPage /> },
  { path: '/admin', element: <AdminPage /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
