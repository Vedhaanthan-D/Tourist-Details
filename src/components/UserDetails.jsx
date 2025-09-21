import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserDetails = () => {
  const navigate = useNavigate();
  
  // Form fields - Stay Details
  const [hotelName, setHotelName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  
  // Form fields - Trip Plan & Duration
  const [itinerary, setItinerary] = useState('');
  const [travelMode, setTravelMode] = useState('');
  const [tripStartDate, setTripStartDate] = useState('');
  const [tripEndDate, setTripEndDate] = useState('');
  
  // Form fields - Contact Information
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  
  // Form fields - Address Details
  const [permanentAddress, setPermanentAddress] = useState('');
  const [localStayAddress, setLocalStayAddress] = useState('');
  
  // Form fields - Emergency Contact
  const [emergencyName, setEmergencyName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [emergencyMobile, setEmergencyMobile] = useState('');
  const [emergencyEmail, setEmergencyEmail] = useState('');
  
  // Validation states
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [validationErrors, setValidationErrors] = useState({
    hotelName: false,
    checkInDate: false,
    checkOutDate: false,
    roomNumber: false,
    tripStartDate: false,
    tripEndDate: false,
    mobileNumber: false,
    email: false,
    emergencyName: false,
    relationship: false,
    emergencyMobile: false,
    emergencyEmail: false
  });
  
  // Relationship options for dropdown
  const relationshipOptions = [
    'Parent',
    'Spouse',
    'Child',
    'Sibling',
    'Friend',
    'Relative',
    'Colleague',
    'Other'
  ];
  
  // Travel mode options for dropdown
  const travelModeOptions = [
    'Car',
    'Bus',
    'Train',
    'Flight',
    'Bike',
    'Taxi',
    'Walking',
    'Other'
  ];
  
  // Validation functions
  const validatePhoneNumber = (phone) => {
    const phonePattern = /^[0-9]{10}$/;
    return phonePattern.test(phone);
  };
  
  const validateEmail = (email) => {
    if (!email) return true; // Email is optional
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
  
  const validateDates = (startDate, endDate) => {
    if (!startDate || !endDate) return false;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    return end >= start;
  };
  
  // Form validation
  const validateForm = () => {
    const errors = {
      hotelName: !hotelName.trim(),
      checkInDate: !checkInDate,
      checkOutDate: !checkOutDate || !validateDates(checkInDate, checkOutDate),
      roomNumber: false, // Room number is optional
      tripStartDate: !tripStartDate,
      tripEndDate: !tripEndDate || !validateDates(tripStartDate, tripEndDate),
      mobileNumber: !validatePhoneNumber(mobileNumber),
      email: !validateEmail(email),
      emergencyName: !emergencyName.trim(),
      relationship: !relationship,
      emergencyMobile: !validatePhoneNumber(emergencyMobile),
      emergencyEmail: !validateEmail(emergencyEmail) // Emergency email is optional
    };
    
    setValidationErrors(errors);
    
    return !Object.values(errors).some(error => error);
  };
  
  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    
    if (validateForm()) {
      // Navigate to the next step or submit data
      // For now, we'll just log the data
      console.log({
        stayDetails: { hotelName, checkInDate, checkOutDate, roomNumber },
        tripPlan: { itinerary, travelMode, tripStartDate, tripEndDate },
        contactInfo: { mobileNumber, email },
        addressDetails: { permanentAddress, localStayAddress },
        emergencyContact: { emergencyName, relationship, emergencyMobile, emergencyEmail }
      });
      
      // Navigate to success page instead of stay details
      navigate('/register/success');
    }
  };
  
  // Handle back button
  const handleBack = () => {
    navigate('/register/kyc-information');
  };

  return (
    <div className="w-full bg-white pt-4 pb-8">
      <div className="max-w-7xl mx-auto w-full space-y-6 p-10 bg-white border border-gray-200 rounded-2xl shadow-lg mt-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Step 2 of 2: User Details
          </h1>
          <p className="mt-3 text-sm text-gray-600 px-2 max-w-3xl mx-auto">
            Please provide your stay details, trip plan, and emergency contact information to help us ensure your safety during your visit.
          </p>
        </div>

        <form className="mt-8 w-full" onSubmit={handleSubmit}>
          <div className="flex flex-col space-y-10 items-center w-full">
            {/* Stay Details Section */}
            <div className="w-full max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Stay Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6">
                {/* First row: Hotel Name and Room Number */}
                <div className="w-full">
                  <label 
                    htmlFor="hotelName" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Hotel / Lodge Name
                  </label>
                  <input
                    id="hotelName"
                    name="hotelName"
                    type="text"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.hotelName && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="Enter hotel or lodge name"
                    required
                  />
                  
                  {validationErrors.hotelName && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a hotel or lodge name
                    </p>
                  )}
                </div>
                
                <div className="w-full">
                  <label 
                    htmlFor="roomNumber" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Room Number
                  </label>
                  <input
                    id="roomNumber"
                    name="roomNumber"
                    type="text"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200"
                    placeholder="Enter room or apartment number (optional)"
                  />
                </div>
                
                {/* Second row: Check-in Date and Check-out Date */}
                <div className="w-full">
                  <label 
                    htmlFor="checkInDate" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Check-in Date
                  </label>
                  <input
                    id="checkInDate"
                    name="checkInDate"
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.checkInDate && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    required
                  />
                  
                  {validationErrors.checkInDate && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please select a check-in date
                    </p>
                  )}
                </div>
                
                <div className="w-full">
                  <label 
                    htmlFor="checkOutDate" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Check-out Date
                  </label>
                  <input
                    id="checkOutDate"
                    name="checkOutDate"
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    min={checkInDate} // Ensures check-out is not before check-in
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.checkOutDate && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    required
                  />
                  
                  {validationErrors.checkOutDate && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please select a valid check-out date (same as or after check-in)
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Trip Plan & Duration Section */}
            <div className="w-full max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Trip Plan & Duration</h2>
              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6">
                {/* First row: Start Date and End Date of Trip (swapped to be first) */}
                <div className="w-full">
                  <label 
                    htmlFor="tripStartDate" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Start Date of Trip
                  </label>
                  <input
                    id="tripStartDate"
                    name="tripStartDate"
                    type="date"
                    value={tripStartDate}
                    onChange={(e) => setTripStartDate(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.tripStartDate && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    required
                  />
                  
                  {validationErrors.tripStartDate && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please select a trip start date
                    </p>
                  )}
                </div>
                
                <div className="w-full">
                  <label 
                    htmlFor="tripEndDate" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    End Date of Trip
                  </label>
                  <input
                    id="tripEndDate"
                    name="tripEndDate"
                    type="date"
                    value={tripEndDate}
                    onChange={(e) => setTripEndDate(e.target.value)}
                    min={tripStartDate} // Ensures end date is not before start date
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.tripEndDate && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    required
                  />
                  
                  {validationErrors.tripEndDate && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please select a valid end date (same as or after start date)
                    </p>
                  )}
                </div>
                
                {/* Second row: Travel Mode and Planned Itinerary (swapped order) */}
                <div className="w-full">
                  <label 
                    htmlFor="travelMode" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Travel Mode
                  </label>
                  <select
                    id="travelMode"
                    name="travelMode"
                    value={travelMode}
                    onChange={(e) => setTravelMode(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200"
                  >
                    <option value="">Select travel mode</option>
                    {travelModeOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                
                <div className="w-full">
                  <label 
                    htmlFor="itinerary" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Planned Itinerary
                  </label>
                  <textarea
                    id="itinerary"
                    name="itinerary"
                    value={itinerary}
                    onChange={(e) => setItinerary(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200"
                    placeholder="List the locations you plan to visit (optional)"
                    rows={4}
                  />
                </div>
              </div>
            </div>
            
            {/* Contact Information Section */}
            <div className="w-full max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tourist Mobile Number */}
                <div className="w-full">
                  <label 
                    htmlFor="mobileNumber" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Tourist Mobile Number
                  </label>
                  <input
                    id="mobileNumber"
                    name="mobileNumber"
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.mobileNumber && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                  />
                  
                  {validationErrors.mobileNumber && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a valid 10-digit mobile number
                    </p>
                  )}
                </div>
                
                {/* Email ID */}
                <div className="w-full">
                  <label 
                    htmlFor="email" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Email ID
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.email && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="Enter email address (optional)"
                  />
                  
                  {validationErrors.email && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a valid email address
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Address Details Section */}
            <div className="w-full max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Address Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Permanent Address */}
                <div className="w-full">
                  <label 
                    htmlFor="permanentAddress" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Permanent Address
                  </label>
                  <textarea
                    id="permanentAddress"
                    name="permanentAddress"
                    value={permanentAddress}
                    onChange={(e) => setPermanentAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200"
                    placeholder="Your permanent address from KYC"
                    rows={4}
                  />
                </div>
                
                {/* Local Stay Address */}
                <div className="w-full">
                  <label 
                    htmlFor="localStayAddress" 
                    className="block text-left font-medium text-gray-800 mb-2"
                  >
                    Local Stay Address
                  </label>
                  <textarea
                    id="localStayAddress"
                    name="localStayAddress"
                    value={localStayAddress}
                    onChange={(e) => setLocalStayAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200"
                    placeholder="Your address during your stay"
                    rows={4}
                  />
                </div>
              </div>
            </div>
            
            {/* Emergency Contact Section */}
            <div className="w-full max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Emergency Contact</h2>
              <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6">
                {/* First row: Name of Contact Person and Relationship (unchanged) */}
                <div className="w-full">
                  <label 
                    htmlFor="emergencyName" 
                    className="block w-full text-left font-medium text-gray-800 mb-2"
                  >
                    Name of Contact Person
                  </label>
                  <input
                    id="emergencyName"
                    name="emergencyName"
                    type="text"
                    value={emergencyName}
                    onChange={(e) => setEmergencyName(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.emergencyName && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="Full name of emergency contact"
                    required
                  />
                  
                  {validationErrors.emergencyName && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter the name of your emergency contact
                    </p>
                  )}
                </div>
                
                <div className="w-full">
                  <label 
                    htmlFor="relationship" 
                    className="block w-full text-left font-medium text-gray-800 mb-2"
                  >
                    Relationship
                  </label>
                  <select
                    id="relationship"
                    name="relationship"
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.relationship && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    required
                  >
                    <option value="">Select relationship</option>
                    {relationshipOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  
                  {validationErrors.relationship && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please select your relationship to the emergency contact
                    </p>
                  )}
                </div>
                
                {/* Second row: Mobile Number and Contact Email side by side */}
                <div className="w-full">
                  <label 
                    htmlFor="emergencyMobile" 
                    className="block w-full text-left font-medium text-gray-800 mb-2"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="emergencyMobile"
                    name="emergencyMobile"
                    type="text"
                    value={emergencyMobile}
                    onChange={(e) => setEmergencyMobile(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.emergencyMobile && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                  />
                  
                  {validationErrors.emergencyMobile && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a valid 10-digit mobile number
                    </p>
                  )}
                </div>

                <div className="w-full">
                  <label 
                    htmlFor="emergencyEmail" 
                    className="block w-full text-left font-medium text-gray-800 mb-2"
                  >
                    Contact Email
                  </label>
                  <input
                    id="emergencyEmail"
                    name="emergencyEmail"
                    type="email"
                    value={emergencyEmail}
                    onChange={(e) => setEmergencyEmail(e.target.value)}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      validationErrors.emergencyEmail && hasAttemptedSubmit ? 'border-red-500' : 'border-gray-300'
                    } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                    placeholder="Enter email address (optional)"
                  />
                  
                  {validationErrors.emergencyEmail && hasAttemptedSubmit && (
                    <p className="mt-1 text-xs text-red-500">
                      Please enter a valid email address
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            {/* Navigation buttons */}
            <div className="flex justify-center space-x-6 w-full pt-10">
              <button
                type="button"
                onClick={handleBack}
                className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-200 focus:outline-none"
              >
                Back
              </button>
              
              <button
                type="submit"
                className="px-8 py-3 bg-[#1D61E7] text-white rounded-lg hover:bg-[#1a56cd] transition-all duration-200 focus:outline-none"
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserDetails;