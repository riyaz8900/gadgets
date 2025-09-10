"use client";
import React, { useState } from 'react';
import { FiSearch, FiMapPin, FiPhone, FiClock, FiExternalLink, FiFilter, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const NearbyStoresPage = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [radius, setRadius] = useState(5);
  const [sortBy, setSortBy] = useState('distance');

  // Sample store data
  const stores = [
    {
      id: 1,
      name: "TechFix Pro",
      category: "both",
      distance: 0.8,
      rating: 4.7,
      reviews: 124,
      address: "123 Main St, City Center",
      phone: "+1 (555) 123-4567",
      hours: "Mon-Fri: 9AM-7PM, Sat: 10AM-5PM",
      services: ["Screen replacement", "Battery repair", "Software issues", "Water damage"],
      logo: "/techfix-pro.png"
    },
    {
      id: 2,
      name: "Mobile Care Hub",
      category: "mobile",
      distance: 1.2,
      rating: 4.5,
      reviews: 89,
      address: "456 Oak Ave, Downtown",
      phone: "+1 (555) 987-6543",
      hours: "Mon-Sat: 8AM-8PM",
      services: ["Mobile diagnostics", "Charging port repair", "Camera fix"],
      logo: "/mobile-care.png"
    },
    {
      id: 3,
      name: "Laptop Experts",
      category: "laptop",
      distance: 2.5,
      rating: 4.9,
      reviews: 215,
      address: "789 Tech Blvd, Innovation District",
      phone: "+1 (555) 456-7890",
      hours: "Mon-Fri: 8:30AM-6:30PM",
      services: ["Keyboard replacement", "Motherboard repair", "Data recovery", "OS installation"],
      logo: "/laptop-experts.png"
    },
    {
      id: 4,
      name: "Gadget Genie",
      category: "both",
      distance: 3.1,
      rating: 4.3,
      reviews: 67,
      address: "321 Gadget Lane, Shopping District",
      phone: "+1 (555) 234-5678",
      hours: "Mon-Sun: 10AM-9PM",
      services: ["Mobile & laptop repair", "Accessories", "Trade-ins"],
      logo: "/gadget-genie.png"
    }
  ];

  // Filter stores based on search and category
  const filteredStores = stores.filter(store => {
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         store.services.some(service => 
                           service.toLowerCase().includes(searchQuery.toLowerCase())
                         );
    const matchesCategory = selectedCategory === 'all' || 
                           store.category === selectedCategory;
    const matchesRadius = store.distance <= radius;
    
    return matchesSearch && matchesCategory && matchesRadius;
  });

  // Sort stores
  const sortedStores = [...filteredStores].sort((a, b) => {
    if (sortBy === 'distance') return a.distance - b.distance;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Find Nearby Repair Stores
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl max-w-2xl mx-auto"
          >
            Discover the best service centers for your mobile devices and laptops
          </motion.p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 -mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stores or services (e.g. 'screen repair')"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center gap-2 transition-colors"
            >
              <FiFilter />
              <span>Filters</span>
            </button>
          </div>

          {/* Filter dropdown */}
          {showFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <FiX className="text-gray-500" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="all">All Services</option>
                    <option value="mobile">Mobile Repair</option>
                    <option value="laptop">Laptop Repair</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Radius: {radius} km
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={radius}
                    onChange={(e) => setRadius(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    <option value="distance">Distance</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* Quick category filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            {['All', 'Mobile', 'Laptop', 'Screen Repair', 'Battery', 'Data Recovery'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (cat === 'All') setSelectedCategory('all');
                  else if (cat === 'Mobile') setSelectedCategory('mobile');
                  else if (cat === 'Laptop') setSelectedCategory('laptop');
                  else setSearchQuery(cat);
                }}
                className={`px-3 py-1 rounded-full text-sm ${
                  (cat.toLowerCase() === selectedCategory || 
                   (cat !== 'All' && cat !== 'Mobile' && cat !== 'Laptop' && searchQuery === cat)) 
                    ? 'bg-blue-100 text-blue-600 border border-blue-200' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Results Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {sortedStores.length} {sortedStores.length === 1 ? 'Store' : 'Stores'} Found
          </h2>
          <div className="text-sm text-gray-500">
            Showing within {radius} km radius
          </div>
        </div>

        {sortedStores.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <h3 className="text-lg font-medium text-gray-700 mb-2">No stores found</h3>
            <p className="text-gray-500">Try adjusting your filters or search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedStores.map((store) => (
              <motion.div 
                key={store.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      {store.logo ? (
                        <img src={store.logo} alt={store.name} className="w-12 h-12 object-contain" />
                      ) : (
                        <div className="text-2xl font-bold text-gray-400">
                          {store.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{store.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center text-yellow-500">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-4 h-4 fill-current ${i < Math.floor(store.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                              viewBox="0 0 20 20"
                            >
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">
                          {store.rating} ({store.reviews} reviews)
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <FiMapPin className="text-gray-400" />
                        <span>{store.distance} km away</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Services Offered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {store.services.slice(0, 4).map((service) => (
                        <span 
                          key={service} 
                          className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                      {store.services.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                          +{store.services.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <FiClock className="text-gray-400" />
                      <span>{store.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FiPhone className="text-gray-400" />
                      <span>{store.phone}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <a 
                      href={`tel:${store.phone}`}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Call Now
                    </a>
                    <button 
                      onClick={() => router.push(`/store/${store.id}`)}
                      className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Map View CTA */}
      <div className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">View Stores on Map</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            See all service centers in your area with our interactive map
          </p>
          <button className="px-6 py-3 bg-white text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-colors shadow-md">
            Open Map View
          </button>
        </div>
      </div>
    </div>
  );
};

export default NearbyStoresPage;