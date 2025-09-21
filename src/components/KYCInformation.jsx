import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const KYCInformation = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  // Form fields
  const [idNumber, setIdNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  
  // Focus states
  const [idFocused, setIdFocused] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  
  // Validation states
  const [idValidated, setIdValidated] = useState(true);
  const [nameValidated, setNameValidated] = useState(true);
  const [fileValidated, setFileValidated] = useState(true);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  // Validation for Aadhaar (12 digits) or Passport (8 alphanumeric characters)
  const validateId = (id) => {
    const aadhaarPattern = /^\d{12}$/;
    const passportPattern = /^[A-Z0-9]{8}$/i;
    
    return aadhaarPattern.test(id) || passportPattern.test(id);
  };

  // Validation for Full Name (at least 3 characters, letters, spaces, and common name characters)
  const validateName = (name) => {
    return name.trim().length >= 3;
  };

  // Validation for file upload (at least one file)
  const validateFiles = (files) => {
    return files.length > 0;
  };

  const handleIdChange = (e) => {
    const value = e.target.value;
    setIdNumber(value);
    
    if (hasAttemptedSubmit) {
      setIdValidated(validateId(value));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setFullName(value);
    
    if (hasAttemptedSubmit) {
      setNameValidated(validateName(value));
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length) {
      const newFiles = [...uploadedFiles];
      
      files.forEach(file => {
        // Check if file is already in the list
        if (!newFiles.some(f => f.name === file.name)) {
          newFiles.push(file);
        }
      });
      
      setUploadedFiles(newFiles);
      
      if (hasAttemptedSubmit) {
        setFileValidated(validateFiles(newFiles));
      }
    }
  };

  const removeFile = (fileName) => {
    const filteredFiles = uploadedFiles.filter(file => file.name !== fileName);
    setUploadedFiles(filteredFiles);
    
    if (hasAttemptedSubmit) {
      setFileValidated(validateFiles(filteredFiles));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);
    
    const isIdValid = validateId(idNumber);
    const isNameValid = validateName(fullName);
    const isFileValid = validateFiles(uploadedFiles);
    
    setIdValidated(isIdValid);
    setNameValidated(isNameValid);
    setFileValidated(isFileValid);
    
    if (isIdValid && isNameValid && isFileValid) {
      // Navigate to the next registration step
      navigate('/register/user-details');
    }
  };

  return (
    <div className="w-full bg-white pt-4 pb-8">
      <div className="max-w-7xl mx-auto w-full space-y-6 p-10 bg-white border border-gray-200 rounded-2xl shadow-lg mt-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Step 1 of 2: KYC Information
          </h1>
          <p className="mt-3 text-sm text-gray-600 px-2 max-w-3xl mx-auto">
            Welcome to the tourist safety registration system. To ensure a secure and seamless travel experience, please enter your official identification details for verification. All data is securely stored using blockchain technology to protect your privacy and prevent fraud.
          </p>
        </div>

        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="flex flex-col space-y-8 items-center w-full">
            {/* Aadhaar / Passport Field */}
            <div className="flex flex-row items-center justify-center w-full max-w-full">
              <label 
                htmlFor="idNumber" 
                className="w-60 min-w-[200px] whitespace-nowrap font-medium text-gray-800 text-right"
              >
                Aadhaar or Passport Number
              </label>
              <div className="relative w-80 ml-6">
                <input
                  id="idNumber"
                  name="idNumber"
                  type="text"
                  value={idNumber}
                  onChange={handleIdChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    !idValidated ? 'border-red-500' : 'border-gray-300'
                  } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                  placeholder="e.g., 1234-5678-9012 or M1234567"
                  required
                />
                
                {!idValidated && hasAttemptedSubmit && (
                  <p className="mt-1 text-xs text-red-500">
                    Please enter a valid 12-digit Aadhaar number or 8-character Passport ID
                  </p>
                )}
              </div>
            </div>

            {/* Full Name Field */}
            <div className="flex flex-row items-center justify-center w-full max-w-full">
              <label 
                htmlFor="fullName" 
                className="w-60 min-w-[200px] whitespace-nowrap font-medium text-gray-800 text-right"
              >
                Full Name
              </label>
              <div className="relative w-80 ml-6">
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={fullName}
                  onChange={handleNameChange}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    !nameValidated ? 'border-red-500' : 'border-gray-300'
                  } focus:border-[#1D61E7] focus:outline-none focus:ring-1 focus:ring-[#1D61E7] transition-all duration-200`}
                  placeholder="As it appears on your ID"
                  required
                />
                
                {!nameValidated && hasAttemptedSubmit && (
                  <p className="mt-1 text-xs text-red-500">
                    Please enter your full name (minimum 3 characters)
                  </p>
                )}
              </div>
            </div>

            {/* Verified Status Badge */}
            <div className="flex flex-row items-center justify-center w-full max-w-full">
              <div className="w-60 min-w-[200px] whitespace-nowrap font-medium text-gray-800 text-right">
                Verification Status
              </div>
              <div className="w-80 ml-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center justify-between">
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <p className="text-xs text-gray-600">
                    Your document is being processed
                  </p>
                </div>
                <span className="px-3 py-1 inline-flex text-xs leading-5 font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">
                  Awaiting verification
                </span>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="flex flex-row items-center justify-center w-full max-w-full">
              <label className="w-60 min-w-[200px] whitespace-nowrap font-medium text-gray-800 text-right">
                ID Document
              </label>
              <div className={`w-80 ml-6 p-5 border-2 border-dashed rounded-lg ${!fileValidated ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-gray-50'} transition-all duration-200`}>
                <div className="flex flex-col items-center">
                  <div className="text-center mb-3">
                    <p className="text-sm font-medium text-gray-700">
                      Upload a scan of your Aadhaar card or passport
                    </p>
                    <p className="text-xs text-gray-500">
                      JPG, PNG or PDF (max. 5MB)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1D61E7]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-2 h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                    Browse files
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    multiple
                  />
                </div>
                
                {uploadedFiles.length > 0 && (
                  <div className="mt-5 bg-white p-3 rounded-md border border-gray-200">
                    <p className="text-xs font-medium text-gray-700 mb-2">Uploaded files:</p>
                    <ul className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <li key={index} className="flex justify-between items-center text-sm text-gray-700 bg-gray-50 p-2 rounded-md border border-gray-200">
                          <div className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1D61E7] mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span className="truncate max-w-[200px]">{file.name}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(file.name)}
                            className="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {!fileValidated && hasAttemptedSubmit && (
                  <p className="mt-2 text-xs text-red-500 text-center">
                    Please upload at least one document for verification
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center w-full mt-8">
            <div className="w-80">
              <button
                type="submit"
                disabled={!idNumber || !fullName || uploadedFiles.length === 0}
                className={`w-full py-3 px-6 rounded-lg text-white font-medium transition-all duration-200 ${
                  idNumber && fullName && uploadedFiles.length > 0
                    ? 'bg-[#1D61E7] hover:bg-blue-700 shadow-md hover:shadow-lg'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default KYCInformation;