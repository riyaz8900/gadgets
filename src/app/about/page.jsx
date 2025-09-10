"use client"
import React from 'react';
import { FiUsers, FiAward, FiBriefcase, FiGlobe } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { fadeIn, staggerContainer, textVariant, zoomIn } from '../components/animation'; // Your animation variants

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="show"
        variants={staggerContainer}
        className="relative py-20 overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <motion.h1 
              variants={textVariant(0.1)}
              className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            >
              We're <span className="text-blue-600">redefining</span> the future
            </motion.h1>
            <motion.p 
              variants={textVariant(0.2)}
              className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto"
            >
              Our mission is to deliver exceptional value through innovation, quality, and customer-centric solutions.
            </motion.p>
            <motion.div variants={textVariant(0.3)}>
              <button className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
                Discover Our Story
              </button>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500 rounded-l-full filter blur-3xl"></div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-16 bg-white"
      >
        <div className="container mx-auto px-4">
          <motion.div 
            variants={fadeIn('up', 'tween', 0.1, 1)}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: <FiUsers className="w-8 h-8" />, number: "10K+", label: "Happy Customers" },
              { icon: <FiBriefcase className="w-8 h-8" />, number: "150+", label: "Projects Completed" },
              { icon: <FiAward className="w-8 h-8" />, number: "25+", label: "Industry Awards" },
              { icon: <FiGlobe className="w-8 h-8" />, number: "5+", label: "Global Offices" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                variants={zoomIn(index * 0.1, 0.5)}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all"
              >
                <div className="text-blue-600 mb-4 flex justify-center">{stat.icon}</div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Story Section */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="py-20"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              variants={fadeIn('right', 'tween', 0.2, 1)}
              className="md:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                  alt="Our team" 
                  className="rounded-2xl shadow-xl w-full h-auto"
                />
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -bottom-6 -right-6 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg"
                >
                  <span className="font-bold">Since 2023</span>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              variants={fadeIn('left', 'tween', 0.2, 1)}
              className="md:w-1/2"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2023, we started as a small team with big dreams. Today, we've grown into a leading innovator in our industry, 
                but we've never lost sight of our core values: integrity, excellence, and customer satisfaction.
              </p>
              <div className="space-y-4">
                {[
                  "Innovative solutions for modern problems",
                  "Dedicated team of industry experts",
                  "Sustainable and ethical business practices",
                  "Customer-first approach in everything we do"
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    </div>
                    <p className="ml-3 text-gray-700">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-gray-900 text-white"
      >
        <div className="container mx-auto px-4">
          <motion.div 
            variants={textVariant(0.1)}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The brilliant minds driving our vision forward
            </p>
          </motion.div>
          <motion.div 
            variants={fadeIn('up', 'tween', 0.2, 1)}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { 
                name: "Alex Johnson", 
                role: "CEO & Founder", 
                bio: "Visionary leader with 15+ years of industry experience.",
                img: "https://randomuser.me/api/portraits/men/32.jpg"
              },
              { 
                name: "Sarah Williams", 
                role: "CTO", 
                bio: "Technology innovator and product development expert.",
                img: "https://randomuser.me/api/portraits/women/44.jpg"
              },
              { 
                name: "Michael Chen", 
                role: "COO", 
                bio: "Operations specialist focused on scaling excellence.",
                img: "https://randomuser.me/api/portraits/men/75.jpg"
              }
            ].map((member, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                variants={fadeIn('up', 'tween', 0.2 + index * 0.1, 1)}
                className="bg-gray-800 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden h-64">
                  <motion.img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-blue-400 mb-4">{member.role}</p>
                  <p className="text-gray-300">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="py-20 bg-blue-600 text-white"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            variants={textVariant(0.1)}
            className="text-4xl font-bold mb-6"
          >
            Ready to work with us?
          </motion.h2>
          <motion.p 
            variants={textVariant(0.2)}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Join thousands of satisfied customers who trust us with their business needs.
          </motion.p>
          <motion.div 
            variants={fadeIn('up', 'tween', 0.3, 1)}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
              Contact Us
            </button>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}