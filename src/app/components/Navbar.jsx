"use client";
import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSearch, FiUser, FiShoppingBag, FiMapPin } from 'react-icons/fi';
import { RiToolsFill } from 'react-icons/ri';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import AuthModal from './AuthModal';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import RepairModal from './RepairModal';
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState('login');
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle mobile menu body overflow
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: "Services", href: "/service" },
    { name: "Track Repair", href: "/track" },
    { name: "Find Stores", href: "/stores" },
    { name: "About Us", href: "/about" }
  ];

  const handleBookRepair = () => {
    if (status === 'authenticated') {
      router.push('/book');
    } else {
      setAuthType('login');
      setShowAuthModal(true);
    }
  };
  const repair = ()=>{
    setIsModalOpen(!isModalOpen)
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsOpen(false);
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    router.push('/book');
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4'}`}
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2" aria-label="GadgetFix Home">
              <RiToolsFill className="text-blue-600 text-2xl" aria-hidden="true" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                GadgetFix
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-8">
                {navItems.map((item) => (
                  <Link 
                    key={item.name}
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 font-medium transition-colors relative group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                  </Link>
                ))}
              </div>

              <div className="flex items-center space-x-4 ml-8">
                <button 
                  className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label="Find stores"
                  onClick={() => router.push('/stores')}
                >
                  <FiMapPin className="text-lg" aria-hidden="true" />
                </button>
                {status === 'authenticated' ? (
                  <button 
                    className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="User account"
                    onClick={() => router.push('/account')}
                  >
                    <FiUser className="text-lg" aria-hidden="true" />
                  </button>
                ) : (
                  <button 
                    className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Sign in"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setAuthType('login');
                      setShowAuthModal(true);
                    }}
                  >
                    <FiUser className="text-lg" aria-hidden="true" />
                  </button>
                )}
               
              </div>

              <div className="ml-6">
                <button
                   onClick={() => {
                       repair()
                      }}
                  className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-medium hover:shadow-lg transition-all hover:scale-105 transform"
                  aria-label="Book a repair"
                >
                  Book Repair
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <button 
                className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Search"
                onClick={() => {
                  setIsOpen(true);
                  document.getElementById('mobile-search-input')?.focus();
                }}
              >
                <FiSearch className="text-lg" aria-hidden="true" />
              </button>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-600 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation with Animation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4">
                {/* Mobile Search */}
                <div className="flex mb-4">
                  <input
                    id="mobile-search-input"
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Search input"
                  />
                  <button
                    onClick={handleSearch}
                    className="px-4 py-2 bg-blue-600 text-white rounded-r-full hover:bg-blue-700 transition-colors"
                    aria-label="Submit search"
                  >
                    <FiSearch className="text-lg" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <Link 
                      key={`mobile-${item.name}`}
                      href={item.href}
                      className="text-gray-700 hover:text-blue-600 font-medium py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="flex space-x-4">
                    {status === 'authenticated' ? (
                      <button
                        onClick={() => {
                          router.push('/account');
                          setIsOpen(false);
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-full font-medium hover:border-blue-600 hover:text-blue-600 transition-colors text-center"
                      >
                        My Account
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setAuthType('login');
                          setShowAuthModal(true);
                          setIsOpen(false);
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-full font-medium hover:border-blue-600 hover:text-blue-600 transition-colors text-center"
                        aria-haspopup="dialog"
                      >
                        Sign In
                      </button>
                    )}
                    <button
                      onClick={() => {
                       repair()
                      }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-medium hover:shadow-lg transition-all text-center"
                    >
                      Book Repair
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        type={authType}
        onSuccess={handleAuthSuccess}
        onSwitchType={() => setAuthType(authType === 'login' ? 'register' : 'login')}
      />

              <RepairModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
    </>
  );
}

export default Navbar;