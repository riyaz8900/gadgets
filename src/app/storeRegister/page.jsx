"use client";
import React, { useState, useRef } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiLock, FiEye, FiEyeOff, FiCheck, FiUpload, FiChevronRight } from 'react-icons/fi';
import { RiStore2Line, RiShieldCheckLine } from 'react-icons/ri';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

const StoreRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    storeName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    documents: null,
    logo: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  // Parallax refs
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  // Parallax effects
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSuccess(true);
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-green-500 text-3xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Registration Successful!</h2>
          <p className="text-gray-600 mb-6">
            Your store registration has been submitted. Our team will review your application and contact you within 2 business days.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg mb-6 text-left">
            <div className="flex items-start">
              <RiShieldCheckLine className="text-blue-500 text-xl mt-0.5 mr-2" />
              <div>
                <h4 className="font-medium text-blue-800">What's next?</h4>
                <p className="text-sm text-blue-600">Check your email for verification and next steps.</p>
              </div>
            </div>
          </div>
          <Link href="/store/login">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
            >
              Proceed to Login <FiChevronRight className="ml-1" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden" ref={containerRef}>
      {/* Parallax Hero Section */}
      <div className="relative h-[40vh] overflow-hidden">
        <motion.div 
          style={{ y: yBg }}
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-700"
        >
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
        </motion.div>
        
        <motion.div 
          style={{ y: yText, opacity }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
          >
            <RiStore2Line className="text-5xl text-white mb-4 mx-auto" />
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">Join Our franchise</h1>
          <p className="text-blue-100 text-xl max-w-2xl">
            Become a partner store and grow your business with us
          </p>
        </motion.div>
      </div>

      {/* Registration Form */}
      <div className="relative mb-5 z-10">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="bg-white rounded-t-3xl shadow-xl overflow-hidden w-full max-w-4xl mx-auto -mt-16"
        >
          <div className="md:flex ">
            {/* Benefits Sidebar */}
            <div className="md:w-1/2 bg-gradient-to-br  from-black to-blue-600 p-8 text-white hidden md:block">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="h-full flex flex-col justify-center"
              >
                <div className='flex items-center justify-center mb-8'>
                  <RiStore2Line className="text-5xl" />
                </div>
                <h2 className="text-3xl font-bold mb-6 text-center">Why Partner With Us?</h2>
                
                <div className="space-y-5">
                  {[
                    { 
                      title: "Increased Visibility", 
                      desc: "Get discovered by thousands of potential customers in your area",
                      icon: "👁️"
                    },
                    { 
                      title: "Marketing Support", 
                      desc: "We'll promote your store through our digital channels",
                      icon: "📢"
                    },
                    { 
                      title: "Business Tools", 
                      desc: "Access our dashboard to manage appointments and customers",
                      icon: "🛠️"
                    },
                    { 
                      title: "Training Resources", 
                      desc: "Stay updated with the latest repair techniques",
                      icon: "🎓"
                    },
                    { 
                      title: "Competitive Rates", 
                      desc: "Keep more of what you earn with our fair commission structure",
                      icon: "💰"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start">
                        <span className="text-xl mr-3">{item.icon}</span>
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                          <p className="text-blue-100 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            {/* Registration Form */}
            <div className="md:w-1/2 p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">Store Registration</h2>
                    <p className="text-gray-600">Complete the form to join our network</p>
                  </div>
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    Step {currentStep} of 3
                  </div>
                </div>
                
                {/* Progress Steps */}
                <div className="mb-8">
                  <div className="flex items-center">
                    {[1, 2, 3].map((step) => (
                      <React.Fragment key={step}>
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}
                        >
                          {step}
                        </div>
                        {step < 3 && (
                          <div 
                            className={`h-1 flex-1 mx-2 ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}`}
                          ></div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-sm text-gray-500">
                    <span className={currentStep === 1 ? 'font-medium text-blue-600' : ''}>Personal</span>
                    <span className={currentStep === 2 ? 'font-medium text-blue-600' : ''}>Business</span>
                    <span className={currentStep === 3 ? 'font-medium text-blue-600' : ''}>Documents</span>
                  </div>
                </div>
                
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: 'spring' }}
                      className="space-y-4"
                    >
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <h3 className="font-medium text-blue-800 mb-3 flex items-center">
                          <FiUser className="mr-2" /> Personal Information
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <div className="relative">
                              <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="John Doe"
                                required
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <div className="relative">
                              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="your@email.com"
                                required
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <div className="relative">
                              <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="+1 (123) 456-7890"
                                required
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="relative">
                              <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="••••••••"
                                required
                                minLength="8"
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                              </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Minimum 8 characters</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end">
                        <motion.button
                          type="button"
                          onClick={nextStep}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-all flex items-center"
                        >
                          Next <FiChevronRight className="ml-1" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Step 2: Business Information */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: 'spring' }}
                      className="space-y-4"
                    >
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <h3 className="font-medium text-blue-800 mb-3 flex items-center">
                          <RiStore2Line className="mr-2" /> Business Information
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="storeName" className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                            <div className="relative">
                              <RiStore2Line className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="text"
                                id="storeName"
                                name="storeName"
                                value={formData.storeName}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="GadgetFix Downtown"
                                required
                              />
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
                              <input
                                type="text"
                                id="city"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                required
                              />
                            </div>
                            <div>
                              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">State</label>
                              <input
                                type="text"
                                id="state"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                required
                              />
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Full Address</label>
                            <div className="relative">
                              <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="text"
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                placeholder="123 Main St"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between">
                        <motion.button
                          type="button"
                          onClick={prevStep}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 rounded-lg transition-all flex items-center"
                        >
                          <FiChevronRight className="mr-1 transform rotate-180" /> Back
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={nextStep}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-all flex items-center"
                        >
                          Next <FiChevronRight className="ml-1" />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Step 3: Documents */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: 'spring' }}
                      className="space-y-4"
                    >
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                        <h3 className="font-medium text-blue-800 mb-3 flex items-center">
                          <FiUpload className="mr-2" /> Business Documents
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <label htmlFor="documents" className="block text-sm font-medium text-gray-700 mb-1">Business License (PDF)</label>
                            <div className="relative">
                              <input
                                type="file"
                                id="documents"
                                name="documents"
                                onChange={handleFileChange}
                                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:hidden transition-all"
                                accept=".pdf"
                                required
                              />
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <FiUpload className="text-gray-400 mb-2" />
                                <p className="text-sm text-gray-500 text-center">
                                  {formData.documents ? (
                                    <span className="text-blue-600 font-medium">{formData.documents.name}</span>
                                  ) : (
                                    "Drag & drop or click to upload"
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-1">Store Logo</label>
                            <div className="relative">
                              <input
                                type="file"
                                id="logo"
                                name="logo"
                                onChange={handleFileChange}
                                className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 file:hidden transition-all"
                                accept="image/*"
                                required
                              />
                              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <FiUpload className="text-gray-400 mb-2" />
                                <p className="text-sm text-gray-500 text-center">
                                  {formData.logo ? (
                                    <span className="text-blue-600 font-medium">{formData.logo.name}</span>
                                  ) : (
                                    "Drag & drop or click to upload logo"
                                  )}
                                </p>
                              </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Recommended size: 500x500px (JPG, PNG)</p>
                          </div>
                          
                          <div className="bg-white p-4 rounded-lg border border-gray-200">
                            <div className="flex items-start">
                              <RiShieldCheckLine className="text-blue-500 text-xl mt-0.5 mr-2" />
                              <div>
                                <h4 className="font-medium text-gray-800">Security Notice</h4>
                                <p className="text-sm text-gray-600">
                                  Your documents are securely encrypted and will only be used for verification purposes.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between">
                        <motion.button
                          type="button"
                          onClick={prevStep}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="text-gray-600 hover:text-gray-800 font-medium py-2 px-4 rounded-lg transition-all flex items-center"
                        >
                          <FiChevronRight className="mr-1 transform rotate-180" /> Back
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting}
                          className={`bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-all shadow-md flex items-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center">
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Processing...
                            </span>
                          ) : (
                            <>
                              Submit Application <FiChevronRight className="ml-1" />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </form>
                
                <div className="mt-6 text-center">
                  <p className="text-gray-600">
                    Already have an account?{' '}
                    <Link href="/store/login" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
                      Sign in
                    </Link>
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Floating decorative elements */}
      <motion.div 
        style={{ y: yBg }}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      >
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-400 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-indigo-400 rounded-full filter blur-3xl opacity-20"></div>
        <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-purple-400 rounded-full filter blur-3xl opacity-20"></div>
      </motion.div>
    </div>
  );
};

export default StoreRegister;