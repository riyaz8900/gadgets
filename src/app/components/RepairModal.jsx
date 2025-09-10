"use client";
import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useEffect } from 'react';
import { 
  X, Smartphone, Laptop, Tablet, Watch, Camera, Headphones, 
  CheckCircle, Wrench, Home, Truck, CircleAlert, Loader2,
  MapPin, ChevronDown, Search, Star, Clock, Phone, ArrowRight,
  ChevronLeft, ChevronRight, Navigation, AlertCircle
} from 'lucide-react';
import { useGeolocated } from "react-geolocated";

// Enhanced store data with more details
const sampleStores = [
  {
    id: 1,
    name: "TechFix Pro - Downtown",
    distance: 0.8,
    address: "123 Main St, City Center",
    hours: "Mon-Fri: 9AM-7PM, Sat: 10AM-5PM",
    rating: 4.7,
    reviews: 124,
    services: ["Screen repair", "Battery replacement", "Water damage", "Data recovery"],
    image: "/store1.jpg",
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 2,
    name: "Mobile Care Hub",
    distance: 1.2,
    address: "456 Oak Ave, Downtown",
    hours: "Mon-Sat: 8AM-8PM",
    rating: 4.5,
    reviews: 89,
    services: ["Mobile diagnostics", "Charging port repair", "Camera fix"],
    image: "/store2.jpg",
    coordinates: { lat: 40.7138, lng: -74.0070 }
  },
  {
    id: 3,
    name: "Laptop Experts - Westside",
    distance: 2.5,
    address: "789 Tech Blvd, Innovation District",
    hours: "Mon-Fri: 8:30AM-6:30PM",
    rating: 4.9,
    reviews: 215,
    services: ["Keyboard replacement", "Motherboard repair", "OS installation"],
    image: "/store3.jpg",
    coordinates: { lat: 40.7148, lng: -74.0080 }
  },
  {
    id: 4,
    name: "Gadget Genie Mall Location",
    distance: 3.1,
    address: "321 Gadget Lane, Shopping District",
    hours: "Mon-Sun: 10AM-9PM",
    rating: 4.3,
    reviews: 67,
    services: ["Mobile & laptop repair", "Accessories", "Trade-ins"],
    image: "/store4.jpg",
    coordinates: { lat: 40.7158, lng: -74.0090 }
  }
];

export default function RepairModal({ isOpen, onClose }) {
  // Geolocation hook
  const { coords, isGeolocationAvailable, isGeolocationEnabled } = useGeolocated({
    positionOptions: {
      enableHighAccuracy: true,
    },
    userDecisionTimeout: 5000,
  });

  const [step, setStep] = useState(1);
  const [selectedDevice, setSelectedDevice] = useState('');
  const [selectedIssue, setSelectedIssue] = useState('');
  const [customIssue, setCustomIssue] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceOption, setServiceOption] = useState('store');
  const [selectedStore, setSelectedStore] = useState(null);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [storeSearch, setStoreSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);

  // Detect user location
  useEffect(() => {
    if (coords) {
      setUserLocation({
        lat: coords.latitude,
        lng: coords.longitude
      });
    } else if (!isGeolocationAvailable) {
      setLocationError("Geolocation is not available");
    } else if (!isGeolocationEnabled) {
      setLocationError("Geolocation is not enabled");
    }
  }, [coords, isGeolocationAvailable, isGeolocationEnabled]);

  const devices = [
    { name: 'Smartphone', icon: <Smartphone className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { name: 'Laptop', icon: <Laptop className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600' },
    { name: 'Tablet', icon: <Tablet className="w-6 h-6" />, color: 'bg-pink-100 text-pink-600' },
    { name: 'Smartwatch', icon: <Watch className="w-6 h-6" />, color: 'bg-green-100 text-green-600' },
    { name: 'Camera', icon: <Camera className="w-6 h-6" />, color: 'bg-red-100 text-red-600' },
    { name: 'Headphones', icon: <Headphones className="w-6 h-6" />, color: 'bg-yellow-100 text-yellow-600' },
  ];

  const issues = {
    'Smartphone': ['Cracked Screen', 'Battery Replacement', 'Water Damage', 'Charging Port', 'Software Issues'],
    'Laptop': ['Screen Replacement', 'Keyboard Issues', 'Battery Problems', 'Overheating', 'Performance Issues'],
    'Tablet': ['Cracked Screen', 'Touch Issues', 'Battery Problems', 'Charging Issues'],
    'Smartwatch': ['Screen Damage', 'Battery Life', 'Water Damage', 'Syncing Issues'],
    'Camera': ['Lens Issues', 'Sensor Problems', 'Water Damage', 'Battery Issues'],
    'Headphones': ['No Sound', 'Broken Ear Cushions', 'Connection Issues', 'Charging Problems'],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    setSuccess(true);
    setStep(4);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedDevice('');
    setSelectedIssue('');
    setCustomIssue('');
    setName('');
    setEmail('');
    setPhone('');
    setServiceOption('store');
    setSelectedStore(null);
    setSuccess(false);
    onClose();
  };

  // Filter stores based on search
  const filteredStores = sampleStores.filter(store => 
    store.name.toLowerCase().includes(storeSearch.toLowerCase()) ||
    store.address.toLowerCase().includes(storeSearch.toLowerCase()) ||
    store.services.some(service => 
      service.toLowerCase().includes(storeSearch.toLowerCase())
    )
  );

  // Render star ratings
  const renderStars = (rating) => {
    return (
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star}
            className={`w-4 h-4 ${star <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  // Store Selection Modal
  const StoreSelectionModal = () => (
    <Transition appear show={showStoreModal} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => setShowStoreModal(false)}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full md:w-1/2 transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-2xl transition-all">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <Dialog.Title as="h3" className="text-xl font-bold text-gray-900">
                      Select a Store Location
                    </Dialog.Title>
                    <button
                      onClick={() => setShowStoreModal(false)}
                      className="p-1 rounded-full hover:bg-gray-100"
                    >
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>

                  {/* Location status */}
                  {userLocation ? (
                    <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-2 rounded-lg mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>Showing stores near your location</span>
                    </div>
                  ) : locationError ? (
                    <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 p-2 rounded-lg mb-4">
                      <AlertCircle className="w-4 h-4" />
                      <span>{locationError}. Using default location.</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 p-2 rounded-lg mb-4">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Detecting your location...</span>
                    </div>
                  )}

                  {/* Search bar */}
                  <div className="relative mb-4">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={storeSearch}
                      onChange={(e) => setStoreSearch(e.target.value)}
                      placeholder="Search stores by name, address or services"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    />
                  </div>

                  {/* Map placeholder (would be interactive in real app) */}
                  <div className="h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 mx-auto mb-2" />
                      <p>Interactive Map Preview</p>
                    </div>
                  </div>

                  {/* Stores list */}
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {filteredStores.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        No stores found matching your search
                      </div>
                    ) : (
                      filteredStores.map(store => (
                        <div 
                          key={store.id}
                          onClick={() => {
                            setSelectedStore(store);
                            setShowStoreModal(false);
                          }}
                          className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-indigo-300 hover:shadow-sm ${
                            selectedStore?.id === store.id 
                              ? 'border-indigo-500 bg-indigo-50' 
                              : 'border-gray-200'
                          }`}
                        >
                          <div className="flex gap-3">
                            <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                              {store.image ? (
                                <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                  <MapPin className="w-6 h-6" />
                                </div>
                              )}
                            </div>
                            <div className="flex-grow">
                              <h4 className="font-medium">{store.name}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                {renderStars(store.rating)}
                                <span className="text-xs text-gray-500">
                                  {store.rating} ({store.reviews} reviews)
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                <MapPin className="w-3 h-3" />
                                <span>{store.distance} km away · {store.address}</span>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {store.services.slice(0, 3).map(service => (
                                  <span 
                                    key={service} 
                                    className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                                  >
                                    {service}
                                  </span>
                                ))}
                                {store.services.length > 3 && (
                                  <span className="px-2 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-full">
                                    +{store.services.length - 3} more
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex-shrink-0 flex items-center">
                              <ArrowRight className="w-5 h-5 text-gray-400" />
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );

  return (
    <>
      <StoreSelectionModal />
      
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full h-[60vh] md:w-1/2 transform overflow-auto rounded-2xl bg-white text-left align-middle shadow-2xl transition-all border border-gray-100 dark:border-gray-800 dark:bg-gray-900">
                  {/* Header */}
                  <div className="relative bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-white">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
                      <div 
                        className="h-full bg-green-500 transition-all duration-500 ease-out" 
                        style={{ width: `${(step - 1) * 33.33}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <Dialog.Title as="h3" className="text-2xl font-bold">
                          {step === 1 && 'Device Repair'}
                          {step === 2 && 'Repair Details'}
                          {step === 3 && 'Contact Info'}
                          {step === 4 && success && 'Request Sent!'}
                        </Dialog.Title>
                        <p className="mt-1 text-indigo-100">
                          {step === 1 && 'What device needs service?'}
                          {step === 2 && 'What seems to be the problem?'}
                          {step === 3 && 'How can we reach you?'}
                          {step === 4 && success && 'We\'ll be in touch soon'}
                        </p>
                      </div>
                      <button
                        onClick={resetForm}
                        className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    {/* Step Indicators */}
                    <div className="flex w-full justify-center mb-6">
                      {[1, 2, 3].map((stepNumber) => (
                        <div key={stepNumber} className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all
                            ${step >= stepNumber ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                            {stepNumber}
                          </div>
                          {stepNumber < 3 && (
                            <div className={`w-12 h-1 mx-1 transition-colors ${step > stepNumber ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'}`} />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Step 1: Device Selection */}
                    {step === 1 && (
                      <div className="grid grid-cols-2 gap-3">
                        {devices.map((device) => (
                          <button
                            key={device.name}
                            onClick={() => {
                              setSelectedDevice(device.name);
                              setStep(2);
                            }}
                            className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all
                              ${selectedDevice === device.name ? 
                                'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 shadow-md scale-[98%]' : 
                                'border-gray-200 dark:border-gray-700 hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:bg-gray-800'}`}
                          >
                            <div className={`p-3 rounded-full ${device.color}`}>
                              {device.icon}
                            </div>
                            <span className="font-medium text-sm">{device.name}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Step 2: Issue Selection */}
                    {step === 2 && selectedDevice && (
                      <div className="space-y-3">
                        {(issues[selectedDevice] || []).map((issue) => (
                          <button
                            key={issue}
                            onClick={() => {
                              setSelectedIssue(issue);
                              setStep(3);
                            }}
                            className={`w-full p-4 rounded-xl text-left flex items-center gap-4 transition-all
                              ${selectedIssue === issue ? 
                                'bg-indigo-600 text-white shadow-md' : 
                                'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                          >
                            <div className="p-2 bg-white/20 rounded-lg">
                              <Wrench className="w-5 h-5" />
                            </div>
                            <span>{issue}</span>
                          </button>
                        ))}
                        <button
                          onClick={() => {
                            setSelectedIssue('Other');
                            setStep(3);
                          }}
                          className={`w-full p-4 rounded-xl text-left flex items-center gap-4 transition-all
                            ${selectedIssue === 'Other' ? 
                              'bg-indigo-600 text-white shadow-md' : 
                              'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                        >
                          <div className="p-2 bg-white/20 rounded-lg">
                            <Wrench className="w-5 h-5" />
                          </div>
                          <span>Other Issue (Please specify)</span>
                        </button>
                      </div>
                    )}

                    {/* Step 3: User Details */}
                    {step === 3 && (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        {selectedIssue === 'Other' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Describe Your Issue
                            </label>
                            <textarea
                              value={customIssue}
                              onChange={(e) => setCustomIssue(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white dark:bg-gray-800"
                              rows={3}
                              placeholder="Please describe your issue in detail..."
                              required
                            />
                          </div>
                        )}

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white dark:bg-gray-800"
                              placeholder="John Doe"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Email
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white dark:bg-gray-800"
                              placeholder="your@email.com"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-white dark:bg-gray-800"
                              placeholder="+1 (123) 456-7890"
                              required
                            />
                          </div>
                        </div>

                        <div className="pt-2">
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Service Option
                          </label>
                          <div className="grid grid-cols-2 gap-3 mb-4">
                            <button
                              type="button"
                              onClick={() => setServiceOption('store')}
                              className={`flex items-center justify-center gap-3 p-4 border rounded-xl transition-all text-sm
                                ${serviceOption === 'store' ? 
                                  'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 shadow-md' : 
                                  'border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                            >
                              <Home className="w-5 h-5" />
                              Visit Store
                            </button>
                            <button
                              type="button"
                              onClick={() => setServiceOption('pickup')}
                              className={`flex items-center justify-center gap-3 p-4 border rounded-xl transition-all text-sm
                                ${serviceOption === 'pickup' ? 
                                  'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 shadow-md' : 
                                  'border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                            >
                              <Truck className="w-5 h-5" />
                              Pickup Service
                            </button>
                          </div>

                          {serviceOption === 'store' && (
                            <div className="mb-4">
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Select Store Location
                              </label>
                              
                              {selectedStore ? (
                                <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <h4 className="font-medium">{selectedStore.name}</h4>
                                      <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        <MapPin className="w-4 h-4" />
                                        <span>{selectedStore.distance} km away</span>
                                      </div>
                                    </div>
                                    <button 
                                      onClick={() => setShowStoreModal(true)}
                                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                                    >
                                      Change
                                    </button>
                                  </div>
                                  
                                  <div className="mt-3 flex items-start gap-3">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                                      {selectedStore.image ? (
                                        <img src={selectedStore.image} alt={selectedStore.name} className="w-full h-full object-cover" />
                                      ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                          <MapPin className="w-5 h-5" />
                                        </div>
                                      )}
                                    </div>
                                    <div className="text-sm">
                                      <div className="flex items-center gap-2">
                                        {renderStars(selectedStore.rating)}
                                        <span className="text-gray-500">
                                          {selectedStore.rating} ({selectedStore.reviews} reviews)
                                        </span>
                                      </div>
                                      <div className="mt-1 text-gray-500">
                                        <p>{selectedStore.address}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                          <Clock className="w-4 h-4" />
                                          <span>{selectedStore.hours}</span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setShowStoreModal(true)}
                                  className="w-full px-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-left flex flex-col items-center justify-center gap-2 hover:border-indigo-300 hover:bg-indigo-50/50 transition-colors"
                                >
                                  <MapPin className="w-6 h-6 text-indigo-500" />
                                  <span className="font-medium text-indigo-600">Select a store location</span>
                                  <span className="text-sm text-gray-500">Choose from nearby service centers</span>
                                </button>
                              )}
                            </div>
                          )}

                          {serviceOption === 'pickup' && (
                            <div className="mt-3 flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-amber-700 dark:text-amber-300 text-sm">
                              <CircleAlert className="w-5 h-5 mt-0.5 flex-shrink-0" />
                              <p>Pickup service available for an additional fee. We'll contact you to schedule a time.</p>
                            </div>
                          )}
                        </div>

                        <div className="flex justify-between pt-6">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="px-5 py-2.5 text-gray-600 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={loading || (serviceOption === 'store' && !selectedStore)}
                            className="px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                          >
                            {loading ? (
                              <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Submitting...
                              </>
                            ) : (
                              'Submit Request'
                            )}
                          </button>
                        </div>
                      </form>
                    )}

                    {/* Step 4: Confirmation */}
                    {step === 4 && success && (
                      <div className="text-center py-4">
                        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 mb-5">
                          <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                          Thank You For Your Request!
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                          We've received your repair request and will contact you within 24 hours to discuss next steps.
                        </p>
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl mb-6 text-sm">
                          <p className="font-medium text-indigo-700 dark:text-indigo-300">Request Summary:</p>
                          <p className="text-gray-600 dark:text-gray-400 mt-1">{selectedDevice} - {selectedIssue === 'Other' ? customIssue : selectedIssue}</p>
                          {serviceOption === 'store' && selectedStore && (
                            <>
                              <p className="text-gray-600 dark:text-gray-400 mt-1">
                                Store: {selectedStore.name} ({selectedStore.distance} km away)
                              </p>
                              <div className="mt-2 flex items-center gap-2 text-xs">
                                <Phone className="w-4 h-4" />
                                <span>{selectedStore.phone}</span>
                              </div>
                            </>
                          )}
                          {serviceOption === 'pickup' && (
                            <p className="text-gray-600 dark:text-gray-400 mt-1">Service: Device Pickup Requested</p>
                          )}
                        </div>
                        <button
                          onClick={resetForm}
                          className="w-full py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                          Close
                        </button>
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}