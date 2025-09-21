import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ setIsLoggedIn }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  
  const handleLogout = () => {
    // Update the app's login state
    setIsLoggedIn(false);
    
    // Clear login state from localStorage
    localStorage.removeItem('isLoggedIn');
    
    // Dispatch storage event to notify other tabs
    window.dispatchEvent(new Event('storage'));
    
    // Navigate to login page
    navigate('/login');
    
    // Close dropdown
    setIsDropdownOpen(false);
    
    // Force a reload if navigation doesn't work
    setTimeout(() => {
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }, 100);
  };

  return (
    <div className="w-full bg-white border border-gray-200 shadow-lg rounded-lg mb-4">
      <nav className="bg-white w-full py-4 px-6 md:px-8 rounded-lg">
        <div className="flex justify-between items-center">
          {/* Left side - Title */}
          <div className="flex items-center">
            <div className="text-xl font-bold text-gray-900 tracking-wide">
              TOURIST DETAILS
            </div>
          </div>

          {/* Right side - User Profile */}
          <div className="flex items-center relative" ref={dropdownRef}>
            <div 
              className="flex items-center space-x-3 cursor-pointer py-2 px-4 rounded-lg hover:bg-gray-50 transition-all duration-200"
              onClick={toggleDropdown}
            >
              {/* User profile image */}
              <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
                <img 
                  src="https://i.pravatar.cc/100?img=68" 
                  alt="User profile" 
                  className="h-full w-full object-cover"
                />
              </div>

              {/* User info */}
              <div className="hidden md:block">
                <div className="text-sm font-medium text-gray-900">Joseph</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>

              {/* Dropdown arrow */}
              <div>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'transform rotate-180' : ''}`}
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </div>
            </div>

            {/* Dropdown menu */}
            {isDropdownOpen && (
              <div 
                className="absolute right-0 w-56 mt-1 p-2 bg-white rounded-xl shadow-lg border border-gray-200 transition-all duration-300 ease-in-out z-50"
                style={{ top: '100%' }}
              >
                <a href="#" className="block text-left pl-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-150">
                  My Profile
                </a>
                <a href="#" className="block text-left pl-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-150">
                  Settings
                </a>
                <div className="border-t border-gray-100 my-1"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left block pl-4 py-2 text-sm text-red-500 font-medium hover:bg-red-50 rounded-lg transition-colors duration-150"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;