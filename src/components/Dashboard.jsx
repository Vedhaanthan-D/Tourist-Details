import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  // Static example data for the table
  const touristData = [
    {
      id: 'DT-0012458',
      name: 'John Smith',
      status: 'Verified',
      checkInDate: '15 Sep, 2025',
    },
    {
      id: 'DT-0012459',
      name: 'Sarah Johnson',
      status: 'Pending',
      checkInDate: '18 Sep, 2025',
    },
    {
      id: 'DT-0012460',
      name: 'Michael Brown',
      status: 'Rejected',
      checkInDate: '20 Sep, 2025',
    },
  ];

  // Status badge color mapping
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Verified':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="bg-white p-4 md:p-6 lg:p-8">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Tourist Safety Dashboard</h1>
        <p className="text-gray-600">Monitor and manage tourist registrations and verifications</p>
      </div>

      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {/* Total Tourists Card */}
        <div className="bg-[#1D61E7] rounded-xl shadow-md p-5 flex items-center">
          <div className="mr-4 bg-blue-400 bg-opacity-30 rounded-full p-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-blue-100">Total Tourists</p>
            <p className="text-2xl font-bold text-white">12,450</p>
          </div>
        </div>

        {/* Pending Verifications Card */}
        <div className="bg-red-600 rounded-xl shadow-md p-5 flex items-center">
          <div className="mr-4 bg-red-400 bg-opacity-30 rounded-full p-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-red-100">Pending Verifications</p>
            <p className="text-2xl font-bold text-white">320</p>
          </div>
        </div>

        {/* Active Tourists Card */}
        <div className="bg-green-600 rounded-xl shadow-md p-5 flex items-center">
          <div className="mr-4 bg-green-400 bg-opacity-30 rounded-full p-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-green-100">Active Tourists</p>
            <p className="text-2xl font-bold text-white">8,900</p>
          </div>
        </div>

        {/* New Registrations Card */}
        <div className="bg-[#1D61E7] rounded-xl shadow-md p-5 flex items-center">
          <div className="mr-4 bg-blue-400 bg-opacity-30 rounded-full p-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-blue-100">New Registrations</p>
            <p className="text-2xl font-bold text-white">150</p>
          </div>
        </div>
      </div>

      {/* Tourists Table Section */}
      <div className="bg-white rounded-xl shadow-md p-4 md:p-6 mb-8">
        <div className="flex flex-wrap justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2 sm:mb-0">Registered Tourists</h2>
          <Link to="/register/kyc-information" className="no-underline">
            <button className="bg-[#1D61E7] hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center transition-colors duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              New Tourist Registration
            </button>
          </Link>
        </div>
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="pl-6 pr-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Digital ID
                </th>
                <th scope="col" className="pl-6 pr-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="pl-6 pr-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Verification Status
                </th>
                <th scope="col" className="pl-6 pr-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check-in Date
                </th>
                <th scope="col" className="pl-6 pr-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {touristData.map((tourist) => (
                <tr key={tourist.id} className="hover:bg-gray-50">
                  <td className="pl-6 pr-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-left">
                    {tourist.id}
                  </td>
                  <td className="pl-6 pr-4 py-4 whitespace-nowrap text-sm text-gray-700 text-left">
                    {tourist.name}
                  </td>
                  <td className="pl-6 pr-4 py-4 whitespace-nowrap text-left">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-medium rounded-full border ${getStatusBadgeClass(tourist.status)}`}>
                      {tourist.status}
                    </span>
                  </td>
                  <td className="pl-6 pr-4 py-4 whitespace-nowrap text-sm text-gray-700 text-left">
                    {tourist.checkInDate}
                  </td>
                  <td className="pl-6 pr-4 py-4 whitespace-nowrap text-sm text-left">
                    <button className="text-[#1D61E7] hover:text-blue-800 font-medium transition-colors duration-200 text-left">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;