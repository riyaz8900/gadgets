'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from "next/image";
import { FiArrowRight, FiCheck, FiClock, FiShield, FiTruck } from "react-icons/fi";
import { RiToolsFill } from "react-icons/ri";
import Link from "next/link";
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Head from 'next/head';
import ClientPartnersSlider from './components/ClientPartnersSlider';
import RepairModal from './components/RepairModal';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const statsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Hero section parallax effects
  const { scrollYProgress: heroScrollY } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const backgroundY = useTransform(heroScrollY, [0, 1], ["0%", "20%"]);
  const imageY = useTransform(heroScrollY, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    setMounted(true);

    // Animations
    gsap.from(".hero-text", {
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 1,
      ease: "power3.out"
    });

    // Circuit board animation
    gsap.to(".circuit-path", {
      strokeDashoffset: 0,
      duration: 3,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".circuit-container",
        start: "top center",
        toggleActions: "play none none none"
      }
    });

    // Floating device animation
    gsap.to(".floating-device", {
      y: 20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Service card animations
    gsap.utils.toArray(".service-card").forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    });
  }, []);

  const repairServices = [
    {
      name: "Screen Replacement",
      image: "/screen.jpg",
      time: "1-2 hours",
      icon: "📱",
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Battery Replacement",
      image: "/battery.jpg",
      time: "30-60 mins",
      icon: "🔋",
      color: "from-green-500 to-green-600"
    },
    {
      name: "Water Damage Repair",
      image: "/laptop.jpg",
      time: "2-4 hours",
      icon: "💧",
      color: "from-cyan-500 to-cyan-600"
    },
    {
      name: "Software Issues",
      image: "/lcd.jpg",
      time: "30 mins",
      icon: "💻",
      color: "from-purple-500 to-purple-600"
    },
    {
      name: "Camera Repair",
      image: "/laptop.jpg",
      time: "1-2 hours",
      icon: "📷",
      color: "from-amber-500 to-amber-600"
    },
    {
      name: "Charging Port Fix",
      image: "/screen.jpg",
      time: "45 mins",
      icon: "⚡",
      color: "from-red-500 to-red-600"
    }
  ];

  return (
    <>
      <Head>
        <title>Fast Gadget Repairs | Screen & Battery Replacement | Same Day Service</title>
        <meta name="description" content="Professional gadget repair services with same-day turnaround. We fix screens, batteries, water damage, and more with 12-month warranty." />
        <meta name="keywords" content="phone repair, gadget repair, screen replacement, battery replacement, water damage repair" />
        <meta property="og:title" content="Fast Gadget Repairs | Professional Device Repair Services" />
        <meta property="og:description" content="Same-day repair services for smartphones, tablets, and laptops with warranty." />
        <meta property="og:image" content="/images/og-image.jpg" />
        <meta property="og:url" content="https://yourrepairwebsite.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://yourrepairwebsite.com" />
      </Head>

      <div className="min-h-screen flex flex-col">
        {/* Hero Section with Circuit Board Background */}
        <section 
          ref={heroRef}
          className="relative  pt-32 pb-20 overflow-hidden h-screen min-h-[800px]"
          aria-labelledby="main-heading"
        >
          <motion.div 
            style={{ y: backgroundY }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-[url('/images/circuit-board.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent "></div>
          </motion.div>
          
          {/* Animated circuit paths */}
          <div className="circuit-container absolute inset-0 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none">
              <path 
                className="circuit-path"
                d="M0,200 C200,100 400,300 600,200 C800,100 1000,300 1200,200 C1400,100 1600,300 1800,200"
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                fill="none"
              />
              <path 
                className="circuit-path"
                d="M0,400 C200,500 400,300 600,400 C800,500 1000,300 1200,400 C1400,500 1600,300 1800,400"
                stroke="rgba(16, 185, 129, 0.3)"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                fill="none"
              />
              <path 
                className="circuit-path"
                d="M0,600 C200,700 400,500 600,600 C800,700 1000,500 1200,600 C1400,700 1600,500 1800,600"
                stroke="rgba(139, 92, 246, 0.3)"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
                fill="none"
              />
            </svg>
          </div>
          
          <div className="container mx-auto px-4 relative z-10 h-full">
            <div className="flex flex-col md:flex-row items-center h-full">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <motion.h1 
                  id="main-heading"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                >
                  <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                    Precision Device Repairs
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-lg md:text-xl  mb-8 max-w-lg"
                >
                  We bring your devices back to life with expert care and premium components. 
                  Fast, reliable repairs backed by our 12-month warranty.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
                >
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-lg font-bold hover:shadow-xl transition-all hover:scale-105 transform shadow-lg glow-on-hover"
                    aria-label="Book a repair"
                  >
                    Book Repair Now
                  </button>
                  <Link 
                    href="/stores" 
                    className="px-8 py-4 border-2 border-blue-400/50 text-blue-400 rounded-lg font-bold hover:border-blue-400 hover:text-blue-300 transition-colors hover:shadow-md"
                    aria-label="Find nearest store"
                  >
                    Find Nearest Store
                  </Link>
                </motion.div>
              </div>
              
              <div className="md:w-1/2 relative">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ y: imageY }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="floating-device relative w-full h-80 md:h-[40rem]"
                >
                  <Image
                    src="/dummy.webp"
                    alt="Professional technician repairing smartphone"
                    fill
                    className="object-contain"
                    priority
                    quality={100}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section with Holographic Cards */}
      {/* Services Section with Holographic Cards */}
<section 
  ref={servicesRef}
  className="py-20 bg-gray-50"
  aria-labelledby="services-heading"
>
  <div className="container mx-auto px-4">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <h2 id="services-heading" className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
          Advanced Repair Solutions
        </span>
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Cutting-edge diagnostics and repair techniques for all modern devices
      </p>
    </motion.div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {repairServices.map((service, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ 
            opacity: 1, 
            y: -10, // This makes the "hover" effect permanent
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" // Permanent shadow
          }}
          viewport={{ once: true }}
          transition={{ 
            duration: 0.5, 
            delay: index * 0.1,
            type: "spring", // Adds a bouncy effect
            stiffness: 100
          }}
          className="service-card group relative overflow-hidden rounded-2xl shadow-xl"
        >
          <div className="relative h-60 w-full overflow-hidden">
            <Image
              src={service.image}
              alt={`${service.name} service`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className={`absolute top-4 right-4 bg-gradient-to-br ${service.color} rounded-full w-14 h-14 flex items-center justify-center text-2xl shadow-lg`}>
              {service.icon}
            </div>
          </div>
          
          <div className="p-6 bg-white relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/10 rounded-full scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
              <div className="flex items-center text-gray-500 mb-4">
                <FiClock className="mr-2 text-blue-500" />
                <span className="font-medium">{service.time}</span>
              </div>
              {/* <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-bold shadow-lg transition-all duration-300 translate-x-1"
                aria-label={`Book ${service.name} service`}
              >
                Book Now <FiArrowRight className="ml-2 transition-all duration-300 translate-x-1" />
              </button> */}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

        {/* How It Works Section with Animated Steps */}
        <section className="py-20 " ref={processRef}>
          <div className="container mx-auto px-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-800 to-cyan-300">
                  Our Repair Process
                </span>
              </h2>
              <p className="text-lg text-black max-w-2xl mx-auto">
                Seamless experience from diagnosis to fully repaired device
              </p>
            </motion.div>
            
            <div className="relative">
              {/* Timeline */}
              <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500/30 via-cyan-500/50 to-purple-500/30 transform -translate-x-1/2"></div>
              
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    title: "Diagnostic Scan",
                    description: "Advanced diagnostics pinpoint the exact issues",
                    icon: <FiCheck className="text-3xl" />,
                    delay: 0.1,
                    color: "from-blue-500 to-blue-600"
                  },
                  {
                    title: "Parts Matching",
                    description: "We source premium OEM or equivalent parts",
                    icon: <FiTruck className="text-3xl" />,
                    delay: 0.2,
                    color: "from-cyan-500 to-cyan-600"
                  },
                  {
                    title: "Precision Repair",
                    description: "Certified technicians perform the repair",
                    icon: <RiToolsFill className="text-3xl" />,
                    delay: 0.3,
                    color: "from-purple-500 to-purple-600"
                  },
                  {
                    title: "Quality Testing",
                    description: "Rigorous testing ensures perfect functionality",
                    icon: <FiShield className="text-3xl" />,
                    delay: 0.4,
                    color: "from-green-500 to-green-600"
                  }
                ].map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -10 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: step.delay }}
                    className={`process-step bg-gradient-to-br ${step.color} p-8 rounded-xl hover:shadow-lg transition-all text-center relative overflow-hidden group`}
                  >
                    <div className="absolute -inset-1 bg-white/10 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative z-10">
                      <div className="flex justify-center mb-6">
                        <div className="p-4 bg-white/10 backdrop-blur-sm rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                          {step.icon}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                      <p className="text-gray-200">{step.description}</p>
                      <div className="mt-4 text-xs font-mono text-white/50">STEP {index + 1}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section with Animated Grid */}
    <section 
  ref={statsRef}
  className="py-20 relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800"
  aria-label="Our statistics"
>
  {/* Animated grid background */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] bg-[length:50px_50px]"></div>
  </div>
  
  {/* Floating particles animation */}
  <div className="absolute inset-0 overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-white/10"
        initial={{
          x: Math.random() * 100 + '%',
          y: Math.random() * 100 + '%',
          width: Math.random() * 10 + 2,
          height: Math.random() * 10 + 2,
          opacity: Math.random() * 0.3 + 0.1
        }}
        animate={{
          y: [null, Math.random() * 100 - 50],
          x: [null, Math.random() * 100 - 50]
        }}
        transition={{
          duration: Math.random() * 20 + 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear"
        }}
      />
    ))}
  </div>
  
  {/* Gradient overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-cyan-900/20"></div>
  
  <div className="container mx-auto px-4 relative z-10">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
        <span className="relative flex h-2 w-2 mr-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
        </span>
        <span className="text-sm font-medium text-cyan-300">Trusted by Thousands</span>
      </div>
      
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
          By The Numbers
        </span>
      </h2>
      <p className="text-xl text-gray-300 max-w-2xl mx-auto">
        Quantifying our excellence in device repair services
      </p>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="grid md:grid-cols-4 gap-8 text-center"
    >
      <StatCounter 
        endValue={10000} 
        suffix="+" 
        label="Devices Repaired" 
        icon={<RiToolsFill className="text-3xl mb-4 mx-auto text-cyan-300" />}
        color="bg-gradient-to-br from-blue-600/20 to-blue-800/20"
        borderColor="border-blue-500/30"
      />
      <StatCounter 
        endValue={95} 
        suffix="%" 
        label="Success Rate" 
        icon={<FiCheck className="text-3xl mb-4 mx-auto text-green-300" />}
        color="bg-gradient-to-br from-green-600/20 to-green-800/20"
        borderColor="border-green-500/30"
      />
      <StatCounter 
        endValue={30} 
        suffix="min" 
        label="Avg. Response Time" 
        icon={<FiClock className="text-3xl mb-4 mx-auto text-amber-300" />}
        color="bg-gradient-to-br from-amber-600/20 to-amber-800/20"
        borderColor="border-amber-500/30"
      />
      <StatCounter 
        endValue={12} 
        suffix="mo" 
        label="Warranty Period" 
        icon={<FiShield className="text-3xl mb-4 mx-auto text-purple-300" />}
        color="bg-gradient-to-br from-purple-600/20 to-purple-800/20"
        borderColor="border-purple-500/30"
      />
    </motion.div>
    
    {/* Animated divider */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 1.5, ease: "circOut" }}
      className="mt-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
    />
  </div>
</section>

       <section className="py-28 bg-white relative overflow-hidden border-t border-gray-100">
  {/* Floating tech elements */}
  <div className="absolute inset-0 overflow-hidden">
    {/* Blue grid overlay */}
    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#3b82f612_1px,transparent_1px),linear-gradient(to_bottom,#3b82f612_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    
    {/* Floating abstract shapes */}
    {[...Array(12)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-blue-100/50"
        initial={{
          x: Math.random() * 100 + '%',
          y: Math.random() * 100 + '%',
          width: Math.random() * 200 + 50,
          height: Math.random() * 200 + 50,
          opacity: Math.random() * 0.3 + 0.1
        }}
        animate={{
          y: [null, Math.random() * 100 - 50],
          x: [null, Math.random() * 100 - 50],
          rotate: [0, Math.random() * 360]
        }}
        transition={{
          duration: Math.random() * 30 + 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear"
        }}
      />
    ))}
    
    {/* Floating device mockups */}
    <motion.div 
      className="absolute left-[15%] hidden md:block lg:block top-[30%] w-32 h-56 rounded-3xl border border-blue-100 bg-white shadow-lg"
      initial={{ y: -20, rotate: -5 }}
      animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <div className="absolute inset-1 rounded-2xl bg-gray-50 overflow-hidden border border-gray-100">
        <div className="absolute inset-0 bg-[url('/images/screen-pattern.svg')] opacity-10"></div>
        <div className="absolute bottom-2 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
      </div>
    </motion.div>
    
    <motion.div 
      className="absolute right-[15%] hidden md:block lg:block bottom-[25%] w-40 h-40 rounded-2xl border border-blue-100 bg-white shadow-lg"
      initial={{ y: 20, rotate: 5 }}
      animate={{ y: [20, -10, 20], rotate: [5, -5, 5] }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2
      }}
    >
      <div className="absolute inset-1 rounded-xl bg-gray-50 overflow-hidden border border-gray-100">
        <div className="absolute inset-0 bg-[url('/images/circuit-pattern.svg')] opacity-10"></div>
      </div>
    </motion.div>
  </div>
  
  {/* Subtle blue glow effects */}
 <div className="absolute -left-20 -top-20 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
<div className="absolute -right-20 -bottom-20 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

<div className="container mx-auto px-4 sm:px-6 text-center relative z-10 py-8 sm:py-12">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <div className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-2 bg-blue-50 rounded-full border border-blue-100 mb-4 sm:mb-6">
      <span className="relative flex h-2 w-2 sm:h-3 sm:w-3 mr-1 sm:mr-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-blue-500"></span>
      </span>
      <span className="text-xs sm:text-sm font-medium text-blue-600">Fast & Reliable</span>
    </div>
    
    <motion.h2 
      className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight"
    >
      Ready for <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">Premium Repair?</span>
    </motion.h2>
    
    <motion.p 
      className="text-base sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-0"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.6 }}
    >
      Experience white-glove service with our certified technicians and <span className="font-semibold text-blue-600">12-month warranty</span>
    </motion.p>
  </motion.div>
  
  <motion.div 
    className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-2 sm:px-0"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.4, duration: 0.6 }}
  >
    <button
      onClick={() => setIsModalOpen(true)}
      className="relative px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl hover:shadow-xl transition-all duration-300 group overflow-hidden text-sm sm:text-base"
    >
      <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-2">
        <span>Book Repair Now</span>
        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
        </svg>
      </span>
      <span className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
    </button>
    
    <Link 
      href="/contact" 
      className="relative px-6 py-3 sm:px-8 sm:py-4 border-2 border-blue-600 text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 group overflow-hidden text-sm sm:text-base"
    >
      <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-2">
        <span>Contact Support</span>
        <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      </span>
      <span className="absolute inset-0 bg-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
    </Link>
  </motion.div>
  
  <motion.div 
    className="mt-8 sm:mt-12 flex justify-center"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.6 }}
  >
    <div className="flex items-center text-xs sm:text-sm text-gray-500">
      <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-blue-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
      </svg>
      Same-day repairs available at all locations
    </div>
  </motion.div>
</div>
</section>
        
        <div>
          <ClientPartnersSlider/>
        </div>
        
        <RepairModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
      
      <style jsx global>{`
        .glow-on-hover {
          position: relative;
          overflow: hidden;
        }
        .glow-on-hover::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: 0.5s;
        }
        .glow-on-hover:hover::before {
          left: 100%;
        }
      `}</style>
    </>
  );
}

function StatCounter({ endValue, suffix = "", label, icon, color = "bg-white/10" }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef();
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          const obj = { value: 0 };
          
          gsap.to(obj, {
            duration: 2.5,
            value: endValue,
            ease: "elastic.out(1, 0.5)",
            onUpdate: () => {
              setCount(Math.floor(obj.value));
            }
          });
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [endValue]);

  return (
    <motion.div
      ref={counterRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`p-8 ${color} backdrop-blur-sm rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg`}
    >
      <div className="text-blue-300 mb-4">{icon}</div>
      <div className="text-5xl font-bold mb-2 text-white">
        {count}{suffix}
      </div>
      <div className="text-blue-200 text-lg font-medium">{label}</div>
    </motion.div>
  );
}