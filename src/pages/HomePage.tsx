import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';
import Header from '../components/Header';

const HomePage: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ opacity: 1 });
  }, [controls]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={controls}
      className="w-full min-h-screen overflow-x-hidden bg-gradient-to-b from-blue-50 to-white"
    >
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CallToAction />
      <Footer />
    </motion.div>
  );
};

export default HomePage;
