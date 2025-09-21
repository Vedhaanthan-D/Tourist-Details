import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DigitalIDSuccess = ({ userData }) => {
  const navigate = useNavigate();
  const [digitalId, setDigitalId] = useState('');

  // Mock user data if not provided via props
  const mockUserData = {
    fullName: 'John Smith',
    mobileNumber: '9876543210',
    email: 'john.smith@example.com'
  };

  // Use provided userData or fallback to mock data
  const user = userData || mockUserData;

  // Generate a mock digital ID (UUID-like format)
  useEffect(() => {
    const generateDigitalId = () => {
      // Simple mock ID generation
      const timestamp = new Date().getTime().toString(36);
      const randomStr = Math.random().toString(36).substring(2, 8).toUpperCase();
      return `TID-${timestamp.toUpperCase()}-${randomStr}`;
    };

    setDigitalId(generateDigitalId());
  }, []);

  // Navigate to dashboard
  const handleDashboardNavigation = () => {
    navigate('/dashboard');
  };

  // Handle print/download functionality
  const handlePrintId = () => {
    window.print();
  };

  return (
    <div className="min-h-screen w-full bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full space-y-8 p-10 bg-white rounded-xl shadow-lg">
        {/* Success Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-16 w-16 text-green-500" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Registration complete! Your Digital ID has been generated.
          </h1>
        </div>

        {/* Digital ID Card */}
        <div className="bg-blue-50 border-2 border-blue-100 rounded-xl p-8 flex flex-col items-center">
          <p className="text-sm font-medium text-blue-800 mb-2">TOURIST DIGITAL ID</p>
          <div className="text-3xl font-bold text-blue-900 tracking-wider mb-4 text-center">
            {digitalId}
          </div>
          
          {/* Optional QR Code visualization */}
          <div className="w-40 h-40 bg-white p-4 border border-gray-300 rounded-md mb-4 flex items-center justify-center">
            <div className="text-center text-xs text-gray-500">
              QR Code Representation
              <div className="w-32 h-32 bg-gray-200 mt-1 flex items-center justify-center">
                <span className="text-xs text-gray-600">QR Preview</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Message */}
        <div className="text-center">
          <p className="text-md text-gray-700">
            The Digital ID has been sent to <span className="font-medium">{user.fullName}</span> at <span className="font-medium">{user.mobileNumber}</span> and <span className="font-medium">{user.email}</span>.
          </p>
        </div>

        {/* User Details Summary */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-md font-medium text-gray-800 mb-3">Traveler Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Full Name</p>
              <p className="font-medium">{user.fullName}</p>
            </div>
            <div>
              <p className="text-gray-500">Mobile Number</p>
              <p className="font-medium">{user.mobileNumber}</p>
            </div>
            <div>
              <p className="text-gray-500">Email Address</p>
              <p className="font-medium">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button
            onClick={handleDashboardNavigation}
            className="px-8 py-3 bg-[#1D61E7] text-white rounded-lg hover:bg-[#1a56cd] transition-all duration-200 focus:outline-none w-full md:w-auto"
          >
            Go to Dashboard
          </button>
          
          <button
            onClick={handlePrintId}
            className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 focus:outline-none w-full md:w-auto"
          >
            Print ID
          </button>
        </div>
      </div>
    </div>
  );
};

export default DigitalIDSuccess;