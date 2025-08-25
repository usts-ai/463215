import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FiArrowRight, FiBriefcase, FiUsers } from 'react-icons/fi';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    const startAnimations = async () => {
      await controls.start('visible');
    };
    startAnimations();
  }, [controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: 'beforeChildren',
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.6, 0.05, -0.01, 0.9] }
    }
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.05,
      boxShadow: '0px 5px 15px rgba(0, 123, 255, 0.4)',
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  };

  return (
    <motion.section
      className="relative pt-28 md:pt-36 pb-20 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-transparent -z-10"></div>
      
      {/* Decorative elements */}
      <motion.div 
        className="absolute top-1/4 left-0 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-20 -z-10"
        animate={{ 
          x: [0, 20, 0], 
          y: [0, -20, 0] 
        }}
        transition={{ 
          duration: 8, 
          ease: "easeInOut", 
          repeat: Infinity 
        }}
      />
      
      <motion.div 
        className="absolute bottom-1/3 right-0 w-72 h-72 bg-indigo-300 rounded-full blur-3xl opacity-20 -z-10"
        animate={{ 
          x: [0, -30, 0], 
          y: [0, 30, 0] 
        }}
        transition={{ 
          duration: 10, 
          ease: "easeInOut", 
          repeat: Infinity,
          delay: 1 
        }}
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.h1 
              className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6"
              variants={itemVariants}
            >
              Trouvez des <span className="text-blue-600">opportunités</span> <br className="hidden md:block" />
              ou des <span className="text-blue-600">talents</span> rapidement
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              Une plateforme intuitive qui connecte les employeurs et les jeunes pour des missions ponctuelles. Simple, rapide et efficace.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.button
                className="bg-blue-600 text-white font-medium px-8 py-4 rounded-lg flex items-center justify-center"
                variants={buttonHoverVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <span>Publier une offre</span>
                <FiBriefcase className="ml-2" />
              </motion.button>
              
              <motion.button
                className="bg-white text-blue-600 border-2 border-blue-600 font-medium px-8 py-4 rounded-lg flex items-center justify-center"
                variants={buttonHoverVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <span>Chercher un job</span>
                <FiArrowRight className="ml-2" />
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex items-center justify-center lg:justify-start"
              variants={itemVariants}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-${1550000000000 + i * 1000}-abcdefghijkl?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=120&h=120&q=80`}
                      alt="User" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center">
                  <span className="text-blue-600 text-xs font-medium">+2K</span>
                </div>
              </div>
              <p className="ml-4 text-gray-600">
                Rejoint par <span className="font-medium">2,000+</span> utilisateurs ce mois
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="flex-1"
            variants={itemVariants}
          >
            <motion.div
              className="relative rounded-xl overflow-hidden shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <img 
                src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Jeunes professionnels travaillant ensemble" 
                className="w-full h-auto rounded-xl"
              />
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg flex items-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <FiUsers className="text-blue-600 text-xl" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Missions créées ce mois</p>
                  <p className="text-lg font-bold text-gray-900">1,249</p>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -top-6 -left-6 bg-white p-4 rounded-lg shadow-lg flex items-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <FiBriefcase className="text-green-600 text-xl" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Taux de satisfaction</p>
                  <p className="text-lg font-bold text-gray-900">98%</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
