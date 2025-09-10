import Link from 'next/link';
import React from 'react';
import { FaTools, FaStore, FaMobileAlt, FaCalendarAlt, FaMapMarkerAlt, FaShieldAlt, FaChartLine } from 'react-icons/fa';

function ServicePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Your Gadget Solution Hub</h1>
          <p className="text-xl md:text-2xl mb-8">
            Connecting customers with stores and service centers for all electronic gadget needs
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
              Find a Service Center
            </button>
          <a href="/storeRegister">
            <button className="bg-transparent border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300">
            Join franchise
            </button>
          </a>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-blue-600 mb-4">
              <FaTools className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Expert Repairs</h3>
            <p className="text-gray-600">
              Skilled technicians ready to diagnose and repair all your electronic devices with genuine parts.
            </p>
          </div>
          
          {/* Service Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-purple-600 mb-4">
              <FaStore className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Find Nearby Stores</h3>
            <p className="text-gray-600">
              Discover authorized service centers and stores near you for quick and reliable service.
            </p>
          </div>
          
          {/* Service Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-green-600 mb-4">
              <FaMobileAlt className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Pickup & Repair</h3>
            <p className="text-gray-600">
              Don't know the issue? We'll send a technician to collect your device and handle everything.
            </p>
          </div>
          
          {/* Service Card 4 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-yellow-600 mb-4">
              <FaCalendarAlt className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Easy Booking</h3>
            <p className="text-gray-600">
              Schedule appointments online at your convenience with real-time availability.
            </p>
          </div>
          
          {/* Service Card 5 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-red-600 mb-4">
              <FaShieldAlt className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Warranty Support</h3>
            <p className="text-gray-600">
              Get help with warranty claims and authorized service for all major brands.
            </p>
          </div>
          
          {/* Service Card 6 */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div className="text-indigo-600 mb-4">
              <FaChartLine className="text-4xl" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Store Growth</h3>
            <p className="text-gray-600">
              Stores can register to increase visibility, customer reach, and sales through our platform.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center text-blue-600 text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Describe Your Issue</h3>
              <p className="text-gray-600">
                Tell us about your device problem or select "I don't know" for technician assistance.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center text-purple-600 text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Choose Service Option</h3>
              <p className="text-gray-600">
                Pick between visiting a nearby store or having a technician collect your device.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center text-green-600 text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get It Fixed</h3>
              <p className="text-gray-600">
                Your device gets repaired by experts and returned to you in perfect condition.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Store Registration CTA */}
      <div className="bg-blue-700 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Are You a Store Owner?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join our network to increase your visibility, connect with more customers, and grow your business.
          </p>
         <a href='/storeRegister'>
           <button className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition duration-300">
            Register Your Store Now
          </button>
         </a>
        </div>
      </div>

      {/* Impact Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Making an Impact</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Connecting Communities with Technology Solutions</h3>
            <p className="text-gray-600 mb-6">
              Our platform bridges the gap between customers needing gadget repairs and local businesses that can help. 
              We're creating a sustainable ecosystem where:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Customers get convenient, reliable service options</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Local stores and service centers gain more customers</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>E-waste is reduced through repairs instead of replacements</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Technicians find meaningful employment opportunities</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-gray-200 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
              alt="Technician repairing device" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicePage;