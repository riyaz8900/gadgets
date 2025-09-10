"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const ClientPartnersSlider = () => {
  // Partner logos data - replace with your actual logos
  const partners = [
    { id: 1, name: 'Microsoft', logo: '/logos/microsoft.svg' },
    { id: 2, name: 'Google', logo: '/logos/google.svg' },
    { id: 3, name: 'Amazon', logo: '/logos/amazon.svg' },
    { id: 4, name: 'Apple', logo: '/logos/apple.svg' },
    { id: 5, name: 'Facebook', logo: '/logos/facebook.svg' },
    { id: 6, name: 'Tesla', logo: '/logos/tesla.svg' },
    { id: 7, name: 'Netflix', logo: '/logos/netflix.svg' },
    { id: 8, name: 'Adobe', logo: '/logos/adobe.svg' },
  ];

  // Duplicate the array to create seamless looping
  const duplicatedPartners = [...partners, ...partners];
  const sliderRef = useRef(null);
  const [sliderWidth, setSliderWidth] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (sliderRef.current) {
      setSliderWidth(sliderRef.current.scrollWidth / 2);
    }
  }, []);

  return (
    <div className="container mx-auto  py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Our Trusted Partners
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Collaborating with industry leaders to deliver excellence
          </p>
        </div>

        <div 
          className="relative"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.div
            ref={sliderRef}
            className="flex"
            animate={{
              x: [0, -sliderWidth],
              transition: {
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 20,
                  ease: "linear",
                },
              },
            }}
            style={{ width: 'max-content' }}
          >
            {duplicatedPartners.map((partner, index) => (
              <motion.div
                key={`${partner.id}-${index}`}
                className="flex-shrink-0 mx-8 w-40 h-40 flex items-center justify-center"
                whileHover={{ scale: hovered ? 1.1 : 1 }}
              >
                <div className="bg-white p-6 rounded-lg shadow-md w-full h-full flex items-center justify-center">
                  {/* Replace with actual logo image */}
                  <div className="text-2xl font-bold text-gray-400">
                    {partner.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Gradient overlays for smooth edges */}
          <div className="absolute top-0 left-0 w-24 h-full  z-10" />
          <div className="absolute top-0 right-0 w-24 h-full  z-10" />
        </div>
      </div>
    </div>
  );
};

export default ClientPartnersSlider;