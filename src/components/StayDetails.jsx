import React from 'react';

const StayDetails = () => {
  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-xl shadow-lg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Registration Complete
          </h1>
          <p className="mt-3 text-sm text-gray-600">
            Thank you for completing your registration.
          </p>
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100 text-blue-800">
            <p>The KYC Information form has successfully navigated to this page.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StayDetails;