"use client";
import React, { useState } from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin, FiX } from 'react-icons/fi';
import { RiToolsFill } from 'react-icons/ri';
import Link from 'next/link';
import { motion } from 'framer-motion';

function Footer() {
  const currentYear = new Date().getFullYear();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    storeName: '',
    location: '',
    experience: '',
    documents: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, documents: e.target.files[0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsModalOpen(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      storeName: '',
      location: '',
      experience: '',
      documents: null
    });
  };

  return (
    <>
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="bg-gray-900 text-gray-300 w-full overflow-hidden"
        aria-label="Footer"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 w-full">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ x: -50 }}
              whileInView={{ x: 0 }}
              transition={{ type: "spring" }}
              className="px-2"
            >
              <div className="flex items-center space-x-2 mb-4">
                <RiToolsFill className="text-blue-500 text-2xl" aria-hidden="true" />
                <span className="text-xl font-bold text-white">GadgetFix</span>
              </div>
              <p className="text-gray-400 mb-6">
                Your trusted partner for all electronic gadget repairs with quality service and warranty.
              </p>
              <div className="flex space-x-4">
                {[
                  { icon: <FiFacebook className="text-xl" />, label: "Facebook" },
                  { icon: <FiTwitter className="text-xl" />, label: "Twitter" },
                  { icon: <FiInstagram className="text-xl" />, label: "Instagram" },
                  { icon: <FiLinkedin className="text-xl" />, label: "LinkedIn" }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ y: -3 }}
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ y: 50 }}
              whileInView={{ y: 0 }}
              transition={{ type: "spring", delay: 0.1 }}
              className="px-2"
            >
              <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {[
                  { name: "Repair Services", href: "/services" },
                  { name: "Track Repair", href: "/track" },
                  { name: "Our Stores", href: "/stores" },
                  { name: "Pricing", href: "/pricing" },
                  { name: "Repair Blog", href: "/blog" }
                ].map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                  >
                    <Link 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ y: 50 }}
              whileInView={{ y: 0 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="px-2"
            >
              <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
              <ul className="space-y-3">
                {[
                  { name: "FAQ", href: "/faq" },
                  { name: "Warranty", href: "/warranty" },
                  { name: "Contact Us", href: "/contact" },
                  { name: "Privacy Policy", href: "/privacy" },
                  { name: "Terms of Service", href: "/TermsAndConditions" }
                ].map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                  >
                    <Link 
                      href={link.href} 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ x: 50 }}
              whileInView={{ x: 0 }}
              transition={{ type: "spring" }}
              className="px-2"
            >
              <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
              <ul className="space-y-4">
                {[
                  { icon: <FiMapPin className="text-blue-500 mt-1" />, text: "123 Tech Street, Gadget City" },
                  { icon: <FiMail className="text-blue-500 mt-1" />, text: "support@gadgetfix.com" },
                  { icon: <FiPhone className="text-blue-500 mt-1" />, text: "+1 (800) 123-4567" }
                ].map((contact, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span aria-hidden="true">{contact.icon}</span>
                    <span className="text-gray-400">{contact.text}</span>
                  </li>
                ))}
              </ul>
             <a href='/storeRegister'>
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Join Our Franchise
              </motion.button>
             </a>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
            className="border-t border-gray-800 my-12"
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row justify-between items-center px-2"
          >
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} GadgetFix. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {[
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
                { name: "Cookies", href: "/cookies" }
              ].map((link, index) => (
                <Link 
                  key={index}
                  href={link.href} 
                  className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.footer>

      {/* Franchise Registration Modal */}
      {isModalOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="bg-gray-800 rounded-lg max-w-2xl w-full p-6 relative mx-2"
          >
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
              aria-label="Close modal"
            >
              <FiX className="text-xl" />
            </button>
            
            <h2 className="text-2xl font-bold text-white mb-6">Join Our Franchise Network</h2>
            <p className="text-gray-300 mb-6">
              Fill out this form to apply for our franchise program. Our team will verify your details and contact you for the next steps.
            </p>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-gray-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="storeName" className="block text-gray-300 mb-1">Store Name</label>
                  <input
                    type="text"
                    id="storeName"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="location" className="block text-gray-300 mb-1">Store Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="experience" className="block text-gray-300 mb-1">Repair Experience (Years)</label>
                  <input
                    type="number"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="documents" className="block text-gray-300 mb-1">Business Documents (PDF)</label>
                  <input
                    type="file"
                    id="documents"
                    name="documents"
                    onChange={handleFileChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white"
                    accept=".pdf"
                    required
                  />
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
              >
                Submit Application
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

export default Footer;