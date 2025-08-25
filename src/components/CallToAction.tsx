import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const CallToAction: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.section 
      className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white overflow-hidden relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <motion.div 
          className="absolute top-0 left-0 w-72 h-72 bg-white opacity-5 rounded-full"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            ease: "easeInOut",
            repeat: Infinity,
            delay: 1,
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            variants={itemVariants}
          >
            Prêt à transformer votre façon de trouver des missions ou des talents ?
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl mb-10 text-blue-100"
            variants={itemVariants}
          >
            Rejoignez des milliers d'utilisateurs qui ont déjà simplifié leurs recherches de travail ou de candidats.
            L'inscription ne prend que quelques minutes !
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={itemVariants}
          >
            <motion.button
              className="bg-white text-blue-600 font-medium px-8 py-4 rounded-lg flex items-center justify-center shadow-lg"
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.2)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>S'inscrire gratuitement</span>
              <FiArrowRight className="ml-2" />
            </motion.button>
            
            <motion.button
              className="bg-transparent text-white border-2 border-white font-medium px-8 py-4 rounded-lg flex items-center justify-center"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>En savoir plus</span>
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="mt-12 flex flex-col items-center"
            variants={itemVariants}
          >
            <p className="text-blue-100 mb-4">Téléchargez notre application mobile</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                className="bg-black text-white px-6 py-3 rounded-lg flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.9,17.39A4.8,4.8,0,0,1,16.05,21a4.4,4.4,0,0,1-2.05.87,4.89,4.89,0,0,1-2-.46A5.79,5.79,0,0,1,10,20.28a5.88,5.88,0,0,1-2,1.13,5,5,0,0,1-2,.46,4.4,4.4,0,0,1-2-.87A4.68,4.68,0,0,1,2.05,17.4,9.32,9.32,0,0,1,1,12.78a9.93,9.93,0,0,1,1.56-5.08A7.33,7.33,0,0,1,6,4.86,5.67,5.67,0,0,1,9,3.95a6,6,0,0,1,2.17.54A4.26,4.26,0,0,1,12.25,5a4.42,4.42,0,0,1,1.12-.58A5.61,5.61,0,0,1,15,3.95a5.67,5.67,0,0,1,3,1.12,7.21,7.21,0,0,1,2.35,2.54,7.59,7.59,0,0,1,1,2.87,3.45,3.45,0,0,0-1.63,1.33,4.35,4.35,0,0,0-.82,2.62A4.52,4.52,0,0,0,19.77,16,4.76,4.76,0,0,0,17.9,17.39ZM12.08,7.32a5.6,5.6,0,0,0-1.36-3.7A4.17,4.17,0,0,0,7.68,2,3.78,3.78,0,0,0,7.75,3,5.3,5.3,0,0,0,9,6.55,4.35,4.35,0,0,0,12.08,7.32Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs">Télécharger sur</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </motion.button>
              <motion.button
                className="bg-black text-white px-6 py-3 rounded-lg flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.69a1.24,1.24,0,0,1-.2-.62V4a1.11,1.11,0,0,1,.2-.62L10.6,12Zm7.84-5.4,2.9-2.9L5.63,3.86a1,1,0,0,0-.23,0,.84.84,0,0,0-.67.43ZM10.84,19a.86.86,0,0,0,.9-.43l8.33-8.32-2.89-2.9Zm9.4-9.39.35-.35a1.25,1.25,0,0,0,0-1.75l-.94-.94L17,9.24Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs">Télécharger sur</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default CallToAction;
