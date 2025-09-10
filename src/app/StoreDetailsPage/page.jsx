"use client"
import Link from 'next/link';
import { useRouter } from "next/navigation";
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaClock, FaStar, FaTools, FaCalendarAlt, FaUser, FaMobileAlt } from 'react-icons/fa';

function StoreDetailsPage() {
  const router = useRouter();
  const { id } = router.query; // Get store ID from URL

  // Sample store data (in a real app, you'd fetch this based on the ID)
  const [store, setStore] = useState({
    id: id || '1',
    name: 'TechFix Solutions',
    rating: 4.7,
    reviewCount: 128,
    address: '123 Main Street, Tech City, TC 10001',
    phone: '(555) 123-4567',
    hours: 'Mon-Fri: 9AM-7PM, Sat: 10AM-5PM, Sun: Closed',
    services: ['Phone Repair', 'Laptop Repair', 'Tablet Repair', 'Data Recovery'],
    description: 'Specializing in quick, affordable repairs for all major brands with 90-day warranty on all services.',
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  });

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    deviceType: 'Smartphone',
    issue: '',
    preferredDate: '',
    preferredTime: '',
    serviceOption: 'drop-off',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Booking submitted:', { storeId: store.id, ...formData });
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Store Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full md:w-1/3 lg:w-1/4">
              <img 
                src={store.imageUrl} 
                alt={store.name} 
                className="w-full h-auto rounded-lg object-cover"
              />
            </div>
            <div className="w-full md:w-2/3 lg:w-3/4">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{store.name}</h1>
              
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < Math.floor(store.rating) ? 'text-yellow-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-gray-600">{store.rating} ({store.reviewCount} reviews)</span>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-gray-500 mr-2" />
                  <span>{store.address}</span>
                </div>
                <div className="flex items-center">
                  <FaPhone className="text-gray-500 mr-2" />
                  <span>{store.phone}</span>
                </div>
                <div className="flex items-center">
                  <FaClock className="text-gray-500 mr-2" />
                  <span>{store.hours}</span>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-lg mb-2">Services Offered:</h3>
                <div className="flex flex-wrap gap-2">
                  {store.services.map((service, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
              
              <p className="text-gray-700">{store.description}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Booking Form */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Book Repair Service</h2>
            <p className="text-gray-600">Fill out the form to schedule your repair with {store.name}</p>
          </div>
          
          {submitSuccess ? (
            <div className="p-6 bg-green-50 text-green-800">
              <div className="font-bold text-lg mb-2">Booking Submitted Successfully!</div>
              <p>Thank you for your booking. {store.name} will contact you shortly to confirm your appointment.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <FaUser className="mr-2 text-blue-500" /> Personal Information
                  </h3>
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                {/* Device Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <FaMobileAlt className="mr-2 text-blue-500" /> Device Information
                  </h3>
                  
                  <div>
                    <label htmlFor="deviceType" className="block text-sm font-medium text-gray-700 mb-1">
                      Device Type *
                    </label>
                    <select
                      id="deviceType"
                      name="deviceType"
                      value={formData.deviceType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Smartphone">Smartphone</option>
                      <option value="Laptop">Laptop</option>
                      <option value="Tablet">Tablet</option>
                      <option value="Smartwatch">Smartwatch</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="issue" className="block text-sm font-medium text-gray-700 mb-1">
                      Describe the Issue *
                    </label>
                    <textarea
                      id="issue"
                      name="issue"
                      value={formData.issue}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="E.g., Screen is cracked, battery drains quickly, won't turn on..."
                    />
                  </div>
                </div>
                
                {/* Service Options */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <FaTools className="mr-2 text-blue-500" /> Service Options
                  </h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Method *
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="serviceOption"
                          value="drop-off"
                          checked={formData.serviceOption === 'drop-off'}
                          onChange={handleChange}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2">I will drop off at store</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="serviceOption"
                          value="pickup"
                          checked={formData.serviceOption === 'pickup'}
                          onChange={handleChange}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2">Request pickup by technician (additional fee may apply)</span>
                      </label>
                    </div>
                  </div>
                </div>
                
                {/* Scheduling */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <FaCalendarAlt className="mr-2 text-blue-500" /> Scheduling
                  </h3>
                  
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-1">
                      Preferred Time *
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select a time</option>
                      <option value="09:00-11:00">Morning (9AM-11AM)</option>
                      <option value="11:00-13:00">Late Morning (11AM-1PM)</option>
                      <option value="13:00-15:00">Early Afternoon (1PM-3PM)</option>
                      <option value="15:00-17:00">Late Afternoon (3PM-5PM)</option>
                      <option value="17:00-19:00">Evening (5PM-7PM)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Any special instructions or details..."
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      
      {/* Store Policies */}
      <div className="max-w-7xl mx-auto pb-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">Store Policies</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Warranty Information</h3>
                <p className="text-gray-600">All repairs come with a 90-day warranty on parts and labor unless otherwise noted.</p>
              </div>
              <div>
                <h3 className="font-semibold">Cancellation Policy</h3>
                <p className="text-gray-600">Please cancel at least 24 hours in advance to avoid cancellation fees.</p>
              </div>
              <div>
                <h3 className="font-semibold">Payment Options</h3>
                <p className="text-gray-600">We accept all major credit cards, cash, and select insurance plans.</p>
              </div>
              <div>
                <h3 className="font-semibold">Data Backup</h3>
                <p className="text-gray-600">We recommend backing up your data before service as we're not responsible for data loss during repairs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoreDetailsPage;