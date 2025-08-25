import React from 'react';
import { motion } from 'framer-motion';
import { FiUserPlus, FiBriefcase, FiSearch, FiMessageCircle, FiCheckCircle } from 'react-icons/fi';

const HowItWorks: React.FC = () => {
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

  const steps = [
    {
      icon: <FiUserPlus className="text-white text-2xl" />,
      title: "Créer un compte",
      description: "Inscrivez-vous gratuitement en tant qu'employeur ou chercheur d'emploi en quelques minutes.",
      color: "bg-blue-600"
    },
    {
      icon: <FiBriefcase className="text-white text-2xl" />,
      title: "Publier ou rechercher",
      description: "Publiez votre offre d'emploi ou recherchez des missions qui correspondent à vos compétences.",
      color: "bg-indigo-600"
    },
    {
      icon: <FiMessageCircle className="text-white text-2xl" />,
      title: "Échanger",
      description: "Communiquez directement via notre messagerie pour discuter des détails et organiser le travail.",
      color: "bg-purple-600"
    },
    {
      icon: <FiCheckCircle className="text-white text-2xl" />,
      title: "Travailler ensemble",
      description: "Finalisez l'accord et commencez à travailler ensemble pour une collaboration réussie.",
      color: "bg-green-600"
    }
  ];

  return (
    <motion.section 
      className="py-20 bg-gray-50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Une procédure simple et rapide pour connecter employeurs et jeunes talents
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              variants={itemVariants}
            >
              <div className="relative mb-8">
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center shadow-lg`}>
                  {step.icon}
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute top-1/2 left-full transform -translate-y-1/2 w-full h-1 bg-gray-200 hidden lg:block">
                    <motion.div 
                      className="h-full bg-blue-600" 
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
                    />
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-center">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 flex justify-center"
          variants={itemVariants}
        >
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-3xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2">
                <img 
                  src="https://images.pexels.com/photos/7551442/pexels-photo-7551442.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Personne qui cherche du travail" 
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Simple et efficace
                </h3>
                <p className="text-gray-600 mb-6">
                  Notre plateforme est conçue pour être intuitive et rapide. 
                  En quelques clics, vous pouvez trouver des opportunités ou des talents 
                  qui correspondent parfaitement à vos besoins.
                </p>
                <motion.button
                  className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg flex items-center justify-center w-full"
                  whileHover={{ scale: 1.03, boxShadow: '0px 5px 15px rgba(0, 123, 255, 0.3)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  <FiSearch className="mr-2" />
                  <span>Explorer les opportunités</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HowItWorks;
