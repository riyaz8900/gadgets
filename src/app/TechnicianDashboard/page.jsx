"use client"
import React, { useState } from 'react';
import { FiCheckCircle, FiClock, FiAlertCircle, FiTruck, FiSettings, FiAward, FiSearch, FiUser, FiMail, FiPhone, FiEdit, FiSave, FiChevronDown } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function TechnicianDashboard() {
  const [activeStep, setActiveStep] = useState(2);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [notes, setNotes] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Sample service requests data
  const serviceRequests = [
    {
      id: 'SRV-2023-05-0015',
      customer: 'John Smith',
      device: 'MacBook Pro 16" (2021)',
      issue: 'Battery replacement and keyboard not working',
      status: 'Diagnosis',
      priority: 'High',
      steps: [
        {
          id: 1,
          name: 'Request Received',
          status: 'completed',
          date: 'May 15, 2023'
        },
        {
          id: 2,
          name: 'Diagnosis',
          status: 'current',
          date: 'May 16, 2023'
        },
        {
          id: 3,
          name: 'Parts Ordered',
          status: 'pending',
          date: 'Estimated May 18, 2023'
        },
        {
          id: 4,
          name: 'In Progress',
          status: 'pending',
          date: 'Estimated May 20, 2023'
        },
        {
          id: 5,
          name: 'Quality Check',
          status: 'pending',
          date: 'Estimated May 22, 2023'
        },
        {
          id: 6,
          name: 'Completed',
          status: 'pending',
          date: 'Estimated May 23, 2023'
        }
      ],
      notes: 'Customer reported keyboard intermittent issues. Battery health at 72%.',
      contact: {
        email: 'john.smith@example.com',
        phone: '(555) 987-6543'
      },
      technician: 'Sarah Johnson'
    },
    {
      id: 'SRV-2023-05-0016',
      customer: 'Emily Davis',
      device: 'iPhone 13 Pro',
      issue: 'Screen replacement',
      status: 'Parts Ordered',
      priority: 'Medium',
      steps: [
        // similar step structure
      ],
      notes: 'Original screen cracked. Waiting for replacement part.',
      contact: {
        email: 'emily.davis@example.com',
        phone: '(555) 123-4567'
      },
      technician: 'Mike Chen'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const foundService = serviceRequests.find(sr => sr.id === searchQuery);
    setSelectedService(foundService);
    setActiveStep(foundService?.steps.findIndex(step => step.status === 'current') + 1 || 1);
  };

  const updateStatus = (newStep) => {
    if (!selectedService) return;
    
    const updatedSteps = selectedService.steps.map(step => {
      if (step.id < newStep) return { ...step, status: 'completed' };
      if (step.id === newStep) return { ...step, status: 'current', date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) };
      return { ...step, status: 'pending' };
    });
    
    setSelectedService({
      ...selectedService,
      steps: updatedSteps,
      status: updatedSteps.find(step => step.status === 'current')?.name || 'Completed'
    });
    
    setActiveStep(newStep);
  };

  const saveNotes = () => {
    if (!selectedService) return;
    setSelectedService({
      ...selectedService,
      notes: notes
    });
    setIsEditing(false);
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
    <div className="min-h-screen md:mt-5 bg-gray-50">
      {/* Header */}
    

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-800">Find Service Request</h2>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter service ID (e.g. SRV-2023-05-0015)"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                required
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
            >
              Search
            </button>
          </form>
        </motion.div>

        {selectedService ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Service Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Service Info Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedService.id}</h2>
                    <p className="text-gray-500">{selectedService.device}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedService.priority === 'High' ? 'bg-red-100 text-red-800' :
                    selectedService.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {selectedService.priority} Priority
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Customer</h3>
                    <p className="text-gray-800">{selectedService.customer}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Reported Issue</h3>
                    <p className="text-gray-800">{selectedService.issue}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Current Status</h3>
                    <p className="text-indigo-600 font-medium">{selectedService.status}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Assigned Technician</h3>
                    <p className="text-gray-800">{selectedService.technician}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setShowDetails(!showDetails)}
                  className="flex items-center text-indigo-600 font-medium text-sm"
                >
                  {showDetails ? 'Hide' : 'View'} contact details
                  <FiChevronDown className={`ml-1 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
                </button>

                {showDetails && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <FiMail className="text-gray-400" />
                      <span className="text-gray-700">{selectedService.contact.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiPhone className="text-gray-400" />
                      <span className="text-gray-700">{selectedService.contact.phone}</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Progress Update Card */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Update Service Progress</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Current Step</h3>
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        selectedService.steps.find(step => step.status === 'current')?.status === 'current' ? 
                        'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {activeStep === 1 && <FiCheckCircle />}
                        {activeStep === 2 && <FiSettings />}
                        {activeStep === 3 && <FiTruck />}
                        {activeStep === 4 && <FiSettings />}
                        {activeStep === 5 && <FiAward />}
                        {activeStep === 6 && <FiCheckCircle />}
                      </div>
                      <span className="font-medium">
                        {selectedService.steps.find(step => step.status === 'current')?.name || 'Completed'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3">Update to:</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {selectedService.steps.map((step) => (
                        <button
                          key={step.id}
                          onClick={() => updateStatus(step.id)}
                          disabled={step.id < activeStep}
                          className={`py-2 px-3 rounded-lg border text-sm font-medium transition-all ${
                            step.id === activeStep ? 
                            'border-indigo-500 bg-indigo-50 text-indigo-600' :
                            step.id < activeStep ?
                            'border-green-100 bg-green-50 text-green-600 cursor-not-allowed' :
                            'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {step.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-medium text-gray-500">Service Notes</h3>
                      {isEditing ? (
                        <button 
                          onClick={saveNotes}
                          className="flex items-center gap-1 text-sm text-indigo-600 font-medium"
                        >
                          <FiSave size={14} /> Save
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            setNotes(selectedService.notes);
                            setIsEditing(true);
                          }}
                          className="flex items-center gap-1 text-sm text-indigo-600 font-medium"
                        >
                          <FiEdit size={14} /> Edit
                        </button>
                      )}
                    </div>
                    {isEditing ? (
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                        rows={4}
                        placeholder="Add detailed notes about the service..."
                      />
                    ) : (
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 whitespace-pre-line">
                        {selectedService.notes || 'No notes added yet'}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Sidebar */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 h-fit sticky top-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Service Timeline</h2>
              
              <div className="relative">
                {/* Progress line */}
                <div className="absolute left-5 top-0 h-full w-0.5 bg-gray-200 transform translate-x-1/2"></div>
                <div 
                  className="absolute left-5 top-0 w-0.5 bg-indigo-500 transform translate-x-1/2 transition-all duration-500"
                  style={{ height: `${(activeStep / selectedService.steps.length) * 100}%` }}
                ></div>

                {/* Steps */}
                <div className="space-y-8">
                  {selectedService.steps.map((step) => (
                    <div key={step.id} className="relative flex gap-4">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center z-10 border-2 ${
                        step.status === 'completed' ? 'border-green-500 bg-green-50 text-green-600' : 
                        step.status === 'current' ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 
                        'border-gray-200 bg-gray-50 text-gray-400'
                      }`}>
                        {step.id === 1 && <FiCheckCircle />}
                        {step.id === 2 && <FiSettings />}
                        {step.id === 3 && <FiTruck />}
                        {step.id === 4 && <FiSettings />}
                        {step.id === 5 && <FiAward />}
                        {step.id === 6 && <FiCheckCircle />}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className={`font-medium ${
                          step.status === 'current' ? 'text-indigo-600' : 
                          step.status === 'completed' ? 'text-gray-800' : 'text-gray-600'
                        }`}>
                          {step.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{step.date}</p>
                        {step.status === 'current' && (
                          <div className="mt-2 flex items-center text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full w-max">
                            <FiClock className="mr-1" />
                            <span>Current Step</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100"
          >
            <div className="max-w-md mx-auto">
              <FiSearch className="mx-auto text-gray-300 w-12 h-12 mb-4" />
              <h3 className="text-lg font-medium text-gray-500 mb-2">Search for a service request</h3>
              <p className="text-gray-400">Enter a service ID in the search box above to view and update its status</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}