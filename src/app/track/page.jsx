"use client"
import React, { useState } from 'react';
import { FiCheckCircle, FiClock, FiAlertCircle, FiTruck, FiSettings, FiAward, FiSearch, FiUser, FiMail, FiPhone } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ServiceTrackingPage() {
  const [activeStep, setActiveStep] = useState(2);
  const [serviceId, setServiceId] = useState('');

  const steps = [
    {
      id: 1,
      name: 'Request Received',
      description: 'We have received your service request',
      icon: <FiCheckCircle className="w-5 h-5" />,
      status: 'completed',
      date: 'May 15, 2023'
    },
    {
      id: 2,
      name: 'Diagnosis',
      description: 'Our technicians are diagnosing the issue',
      icon: <FiSettings className="w-5 h-5" />,
      status: 'current',
      date: 'May 16, 2023'
    },
    {
      id: 3,
      name: 'Parts Ordered',
      description: 'Waiting for replacement parts to arrive',
      icon: <FiTruck className="w-5 h-5" />,
      status: 'pending',
      date: 'Estimated May 18, 2023'
    },
    {
      id: 4,
      name: 'In Progress',
      description: 'Repair work is being performed',
      icon: <FiSettings className="w-5 h-5" />,
      status: 'pending',
      date: 'Estimated May 20, 2023'
    },
    {
      id: 5,
      name: 'Quality Check',
      description: 'Final testing and quality assurance',
      icon: <FiAward className="w-5 h-5" />,
      status: 'pending',
      date: 'Estimated May 22, 2023'
    },
    {
      id: 6,
      name: 'Completed',
      description: 'Your device is ready for pickup/delivery',
      icon: <FiCheckCircle className="w-5 h-5" />,
      status: 'pending',
      date: 'Estimated May 23, 2023'
    }
  ];

  const handleTrackService = (e) => {
    e.preventDefault();
    console.log('Tracking service:', serviceId);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 md:py-24"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Service Tracking
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto font-light"
          >
            Real-time updates on your service request
          </motion.p>
        </div>
      </motion.div>

      {/* Floating Tracking Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="container mx-auto px-4 -mt-12"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto border border-gray-100">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Track Your Service</h2>
          <form onSubmit={handleTrackService} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                placeholder="Enter your service ID (e.g. SRV-2023-05-0015)"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
            >
              Track Now
            </button>
          </form>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Status Overview Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-indigo-500 hover:shadow-md transition-shadow"
          >
            <h3 className="font-bold text-lg mb-2 text-gray-800">Current Status</h3>
            <p className="text-indigo-600 font-medium">In Diagnosis</p>
            <p className="text-gray-500 mt-2 text-sm">Our technicians are working on identifying the issue</p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-500 hover:shadow-md transition-shadow"
          >
            <h3 className="font-bold text-lg mb-2 text-gray-800">Estimated Completion</h3>
            <p className="text-green-600 font-medium">May 23, 2023</p>
            <p className="text-gray-500 mt-2 text-sm">Subject to change based on parts availability</p>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-purple-500 hover:shadow-md transition-shadow"
          >
            <h3 className="font-bold text-lg mb-2 text-gray-800">Service Advisor</h3>
            <p className="text-purple-600 font-medium flex items-center gap-2">
              <FiUser className="inline" /> Sarah Johnson
            </p>
            <p className="text-gray-500 mt-2 text-sm flex items-center gap-2">
              <FiMail className="inline" /> sarah.johnson@example.com
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-2">
              <FiPhone className="inline" /> (555) 123-4567
            </p>
          </motion.div>
        </motion.div>

        {/* Enhanced Timeline */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800">Service Progress</h2>
            <p className="text-gray-500">Service ID: SRV-2023-05-0015</p>
          </div>

          <div className="p-6 md:p-8">
            <div className="relative">
              {/* Progress line */}
              <div className="absolute left-5 top-0 h-full w-0.5 bg-gradient-to-b from-indigo-400 via-purple-400 to-pink-400 transform translate-x-1/2"></div>

              {/* Steps */}
              <div className="space-y-10">
                {steps.map((step) => (
                  <motion.div 
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * step.id }}
                    className="relative flex gap-6 group"
                  >
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center z-10 border-2 ${
                      step.status === 'completed' ? 'border-green-500 bg-green-50 text-green-600' : 
                      step.status === 'current' ? 'border-indigo-500 bg-indigo-50 text-indigo-600 animate-pulse' : 
                      'border-gray-200 bg-gray-50 text-gray-400'
                    } transition-all duration-300 group-hover:scale-110`}>
                      {step.icon}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 pb-8 ${
                      step.id === steps.length ? '' : 'border-b border-gray-100'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h3 className={`text-lg font-medium ${
                          step.status === 'current' ? 'text-indigo-600' : 
                          step.status === 'completed' ? 'text-gray-800' : 'text-gray-600'
                        }`}>
                          {step.name}
                        </h3>
                        <span className={`text-sm ${
                          step.status === 'completed' ? 'text-green-600' : 
                          step.status === 'current' ? 'text-indigo-600' : 
                          'text-gray-400'
                        }`}>
                          {step.date}
                        </span>
                      </div>
                      <p className={`mt-1 ${
                        step.status === 'completed' ? 'text-gray-500' : 'text-gray-400'
                      }`}>
                        {step.description}
                      </p>
                      
                      {step.status === 'current' && (
                        <div className="mt-3 flex items-center text-sm text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full w-max">
                          <FiClock className="mr-1.5" />
                          <span>Currently at this step</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modern CTA Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-4"
          >
            Need Immediate Assistance?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto"
          >
            Our support team is available 24/7 to help with your service needs
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2">
              <FiPhone /> Call Support
            </button>
            <button className="px-6 py-3 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-indigo-600 transition-colors flex items-center justify-center gap-2">
              <FiMail /> Email Us
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}