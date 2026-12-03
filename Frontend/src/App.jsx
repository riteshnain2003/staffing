import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Main from './components/Main';
import SignIn from './components/Signup';
import Dashboard from './components/Dashboard';
import OAuthCallback from './components/OAuthCallback';

// Protected Route Guard: checks for active authenticated session in localStorage
function ProtectedRoute({ children }) {
  const auth = localStorage.getItem('staffingos_auth');
  if (!auth) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

// Home component: Renders all landing page sections on the same page
function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#253455] text-slate-800 dark:text-slate-100 antialiased font-sans selection:bg-[#F6CF72] selection:text-[#253455] transition-colors duration-300">
      <Navbar />
      <Main />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* All sections render together on the root route ('/') */}
      <Route path="/" element={<Home />} />

      {/* Authentication routes: Sign In and Register share the dynamic toggle component */}
      <Route path="/login" element={<SignIn initialMode="signin" />} />
      <Route path="/signup" element={<SignIn initialMode="register" />} />
      <Route path="/register" element={<SignIn initialMode="register" />} />

      {/* OAuth Callback handler route for Google & Microsoft redirects */}
      <Route path="/oauth/callback" element={<OAuthCallback />} />

      {/* Agency Dashboard (Protected) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Fallback for any unknown route to home */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
