import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiSearch, FiMessageCircle, FiUser, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const menuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  const linkHoverVariants = {
    hover: { 
      scale: 1.05, 
      color: '#007BFF',
      transition: { duration: 0.2 } 
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05, 
      backgroundColor: '#0056b3',
      transition: { duration: 0.2 } 
    }
  };

  return (
    <motion.header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}
      initial="hidden"
      animate="visible"
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <FiBriefcase className="text-blue-600 text-2xl mr-2" />
            <span className="font-bold text-xl sm:text-2xl text-gray-900">JobConnect</span>
          </motion.div>
          
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <motion.a 
              whileHover="hover" 
              variants={linkHoverVariants} 
              className="text-gray-700 hover:text-blue-600 font-medium flex items-center"
              href="#"
            >
              <FiBriefcase className="mr-1" /> Offres
            </motion.a>
            <motion.a 
              whileHover="hover" 
              variants={linkHoverVariants} 
              className="text-gray-700 hover:text-blue-600 font-medium flex items-center"
              href="#"
            >
              <FiSearch className="mr-1" /> Rechercher
            </motion.a>
            <motion.a 
              whileHover="hover" 
              variants={linkHoverVariants} 
              className="text-gray-700 hover:text-blue-600 font-medium flex items-center"
              href="#"
            >
              <FiMessageCircle className="mr-1" /> Messagerie
            </motion.a>
            <motion.a 
              whileHover="hover" 
              variants={linkHoverVariants} 
              className="text-gray-700 hover:text-blue-600 font-medium flex items-center"
              href="#"
            >
              <FiUser className="mr-1" /> Mon Profil
            </motion.a>
            <motion.button
              whileHover="hover"
              variants={buttonVariants}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              Connexion
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 focus:outline-none">
              {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg"
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants}
      >
        <div className="flex flex-col p-4 space-y-4">
          <a className="text-gray-700 hover:text-blue-600 font-medium flex items-center" href="#">
            <FiBriefcase className="mr-2" /> Offres
          </a>
          <a className="text-gray-700 hover:text-blue-600 font-medium flex items-center" href="#">
            <FiSearch className="mr-2" /> Rechercher
          </a>
          <a className="text-gray-700 hover:text-blue-600 font-medium flex items-center" href="#">
            <FiMessageCircle className="mr-2" /> Messagerie
          </a>
          <a className="text-gray-700 hover:text-blue-600 font-medium flex items-center" href="#">
            <FiUser className="mr-2" /> Mon Profil
          </a>
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors w-full">
            Connexion
          </button>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
