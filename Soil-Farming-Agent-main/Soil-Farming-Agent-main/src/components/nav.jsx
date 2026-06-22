import React, { useState, useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Context } from '../Context/Context';
import { logoutUser } from '../services/authService';
import Notification from './Notification';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const { currentUser, setCurrentUser } = useContext(Context);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      setCurrentUser(null);
      setIsOpen(false);
      
      // Show logout notification
      setNotificationMessage('You have been logged out 👋');
      setShowNotification(true);
      
      // Navigate after showing notification
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <>
      {showNotification && (
        <Notification 
          message={notificationMessage} 
          type="success" 
          duration={3000}
          onClose={() => setShowNotification(false)}
        />
      )}
      <nav className="fixed top-6 w-full z-50 lg:z-[100] px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative">
        
        {/* Logo Section */}
        <div className="bg-white px-6 py-3 rounded-full shadow-sm flex items-center gap-2 border border-gray-100 select-none shrink-0 z-10">
          <div className="w-6 h-6 rounded-sm flex items-center justify-center pointer-events-none">
            <span className="text-xl font-bold">🌱</span>
          </div>
          <span className="text-[#1a4d2e] font-bold text-lg tracking-tight whitespace-nowrap">
            Soil Farming Agent
          </span>
        </div>

        {/* Desktop Main Navigation Pill - CENTERED */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-10 py-3 rounded-full shadow-sm border border-gray-100 items-center">
          <div className="flex items-center gap-10 text-gray-700 font-medium text-sm">
            <NavLink to='/' className={({ isActive }) => isActive ? "text-green-600 font-bold" : "hover:text-green-600 transition"}>
              Home
            </NavLink>
            <NavLink to='/soil' className={({ isActive }) => isActive ? "text-green-600 font-bold" : "hover:text-green-600 transition"}>
              Soils
            </NavLink>
            <NavLink to='/distributors' className={({ isActive }) => isActive ? "text-green-600 font-bold" : "hover:text-green-600 transition"}>
              Distributors
            </NavLink>
            <NavLink to='/admin/dashboard' className={({ isActive }) => isActive ? "text-green-600 font-bold" : "hover:text-green-600 transition"}>
              Dashboard
            </NavLink>
          </div>
        </div>  

        {/* Desktop CTA Button */}
        <div className="hidden lg:block z-10">
          {currentUser ? (
            <button 
              onClick={handleLogout}
              className="bg-red-500 text-white cursor-pointer font-semibold px-8 py-3 rounded-full shadow-sm border border-red-600 hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <NavLink to='/login'>
              <button className="bg-white text-[#1a4d2e] cursor-pointer font-semibold px-8 py-3 rounded-full shadow-sm border border-gray-100 hover:bg-gray-50 transition">
                Login
              </button>
            </NavLink>
          )}
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={toggleMenu} 
          className="lg:hidden bg-white p-3 rounded-full shadow-sm border border-gray-100 flex items-center justify-center transition-transform active:scale-95"
        >
          <svg className="w-6 h-6 text-green-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        {/* Mobile Menu Dropdown */}
{isOpen && (
  <div className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-lg border border-gray-100 rounded-3xl shadow-xl p-6 flex flex-col gap-4 lg:hidden animate-in fade-in zoom-in duration-200 origin-top">
    <div className="flex flex-col gap-4 text-center">
      <NavLink to="/" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium px-4 py-2 hover:bg-green-50 rounded-xl transition">
        Home
      </NavLink>
      <NavLink to="/soil" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium px-4 py-2 hover:bg-green-50 rounded-xl transition">
        Soils
      </NavLink>
      <NavLink to="/distributors" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium px-4 py-2 hover:bg-green-50 rounded-xl transition">
        Distributors
      </NavLink>
      
      {/* ADDED THIS LINE BELOW */}
      <NavLink to="/admin/dashboard" onClick={() => setIsOpen(false)} className="text-gray-700 font-medium px-4 py-2 hover:bg-green-50 rounded-xl transition">
        Dashboard
      </NavLink>
    </div>

    {/* Login Button inside mobile menu */}
    {currentUser ? (
      <button 
        onClick={handleLogout}
        className="w-full bg-red-500 text-white font-semibold py-4 rounded-full shadow-md hover:bg-red-600 transition"
      >
        Logout
      </button>
    ) : (
      <NavLink to='/login' onClick={() => setIsOpen(false)}>
        <button className="w-full bg-[#1a4d2e] text-white font-semibold py-4 rounded-full shadow-md">
          Login
        </button>
      </NavLink>
    )}
  </div>
)}
      </div>
    </nav>
    </>
  );
}

export default Navbar;