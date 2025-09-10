"use client"
import React from 'react';
import { FiArrowRight, FiCheckCircle, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function TermsAndConditions() {
  const [expandedSections, setExpandedSections] = React.useState({
  0: true // First section expanded by default
});

  const toggleSection = (index) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const sections = [
    {
      title: "Introduction",
      content: (
        <>
          <p className="mb-4">Welcome to our service. These Terms and Conditions govern your use of our website and services. By accessing or using our service, you agree to be bound by these terms.</p>
          <p>If you disagree with any part of the terms, you may not access the service. Our Terms and Conditions were created with the help of legal professionals to ensure clarity and fairness.</p>
        </>
      )
    },
    {
      title: "User Accounts",
      content: (
        <>
          <p className="mb-4">When you create an account with us, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account and password.</p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li>You must be at least 18 years old to use this service</li>
            <li>You are responsible for all activities that occur under your account</li>
            <li>You must notify us immediately of any unauthorized use of your account</li>
          </ul>
          <p>We reserve the right to refuse service, terminate accounts, or remove content at our sole discretion.</p>
        </>
      )
    },
    {
      title: "Intellectual Property",
      content: (
        <>
          <p className="mb-4">The service and its original content, features, and functionality are and will remain the exclusive property of our company and its licensors.</p>
          <p>Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent. All other trademarks not owned by us that appear on the service are the property of their respective owners.</p>
        </>
      )
    },
    {
      title: "Prohibited Uses",
      content: (
        <>
          <p className="mb-4">You may use the service only for lawful purposes and in accordance with these Terms. You agree not to use the service:</p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li>In any way that violates any applicable law or regulation</li>
            <li>To exploit, harm, or attempt to exploit or harm minors</li>
            <li>To transmit any advertising or promotional material without our consent</li>
            <li>To impersonate or attempt to impersonate our company or employees</li>
            <li>To engage in any conduct that restricts others from using the service</li>
          </ul>
        </>
      )
    },
    {
      title: "Limitation of Liability",
      content: (
        <>
          <p className="mb-4">In no event will we be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this service.</p>
          <p>We make no warranties or representations about the accuracy or completeness of the service's content and assume no liability for any errors or omissions.</p>
        </>
      )
    },
    {
      title: "Changes to Terms",
      content: (
        <>
          <p className="mb-4">We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this page.</p>
          <p>Your continued use of the service after any such changes constitutes your acceptance of the new Terms. Please review this page periodically for updates.</p>
        </>
      )
    },
    {
      title: "Governing Law",
      content: (
        <>
          <p className="mb-4">These Terms shall be governed and construed in accordance with the laws of the jurisdiction where our company is established, without regard to its conflict of law provisions.</p>
          <p>Any disputes arising under these Terms will be resolved in the courts of the aforementioned jurisdiction. You agree to submit to the personal jurisdiction of these courts.</p>
        </>
      )
    },
    {
      title: "Contact Information",
      content: (
        <>
          <p className="mb-4">If you have any questions about these Terms, please contact us:</p>
          <ul className="space-y-2">
            <li>Email: legal@company.com</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Address: 123 Legal Street, Suite 100, San Francisco, CA 94107</li>
          </ul>
        </>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Terms and Conditions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto font-light text-indigo-100"
          >
            Last updated: June 15, 2023
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 ">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          {/* Summary Card */}
          <div className="p-6 md:p-8 bg-indigo-50 border-b border-indigo-100">
            <div className="flex items-start gap-4">
              <FiCheckCircle className="text-indigo-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-2">Key Points Summary</h2>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <FiArrowRight className="text-indigo-500 mt-1 flex-shrink-0" size={14} />
                    <span>By using our service, you agree to these terms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FiArrowRight className="text-indigo-500 mt-1 flex-shrink-0" size={14} />
                    <span>You must be at least 18 years old to use our service</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FiArrowRight className="text-indigo-500 mt-1 flex-shrink-0" size={14} />
                    <span>We may update these terms periodically</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <FiArrowRight className="text-indigo-500 mt-1 flex-shrink-0" size={14} />
                    <span>See full terms below for complete details</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Terms Sections */}
          <div className="divide-y divide-gray-200">
            {sections.map((section, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full text-left p-6 md:p-8 hover:bg-gray-50 transition-colors flex justify-between items-center"
                >
                  <h3 className="text-lg font-medium text-gray-800">
                    <span className="text-indigo-600 mr-2">{index + 1}.</span>
                    {section.title}
                  </h3>
                  {expandedSections[index] ? (
                    <FiChevronUp className="text-gray-500" />
                  ) : (
                    <FiChevronDown className="text-gray-500" />
                  )}
                </button>
                
                {expandedSections[index] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 md:px-8 pb-6 md:pb-8 text-gray-600"
                  >
                    {section.content}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Acceptance Section */}
          <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-medium text-gray-800 mb-1">Acceptance of Terms</h3>
                <p className="text-sm text-gray-500">By using our service, you acknowledge that you have read and agree to these Terms and Conditions.</p>
              </div>
              <button className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm whitespace-nowrap">
                I Understand
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}