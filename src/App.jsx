import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Elections from './pages/Elections';
import Candidates from './pages/Candidates';
import Results from './pages/Results';
import Admin from './pages/Admin';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen relative overflow-hidden bg-white text-gray-800 font-sans">
        
        {/* Background Shapes */}
        <div className="absolute top-0 left-0 w-[60vw] h-[60vh] bg-brand-yellow clip-path-top-left -z-10 opacity-90 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[40vw] h-[40vh] bg-brand-yellow clip-path-bottom-right -z-10 opacity-90 pointer-events-none"></div>

        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto relative z-10">
          <div className="text-white font-bold text-2xl tracking-widest">
            <Link to="/">LOGO</Link>
          </div>
          <div className="space-x-8 text-sm font-semibold tracking-wide text-gray-500 uppercase">
            <Link to="/" className="hover:text-gray-900 transition-colors">Elections</Link>
            {user && user.role === 'ADMIN' && (
              <Link to="/admin" className="hover:text-gray-900 transition-colors">Admin</Link>
            )}
            
            {user ? (
              <div className="inline-flex items-center space-x-6">
                <span className="text-gray-700 capitalize normal-case font-medium">Welcome, {user.name}</span>
                <button 
                  onClick={handleLogout} 
                  className="hover:text-red-500 transition-colors uppercase font-semibold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="hover:text-brand-yellow transition-colors">Login</Link>
                <Link to="/register" className="hover:text-brand-yellow transition-colors">Register</Link>
              </>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-8 relative z-10 pb-16">
          <Routes>
            <Route path="/" element={<Elections user={user} />} />
            <Route path="/login" element={<Login onLogin={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/candidates/:electionId" element={<Candidates user={user} />} />
            <Route 
              path="/results/:electionId" 
              element={user && user.role === 'ADMIN' ? <Results /> : <Navigate to="/" />} 
            />
            <Route path="/admin" element={<Admin user={user} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
