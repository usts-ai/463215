import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiSearch, FiMessageCircle, FiMapPin, FiClock, FiTrendingUp } from 'react-icons/fi';

const Features: React.FC = () => {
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

  const features = [
    {
      icon: <FiBriefcase className="text-blue-600 text-2xl" />,
      title: "Publication d'Offres",
      description: "Créez et publiez facilement des offres d'emploi pour des missions ponctuelles en quelques clics."
    },
    {
      icon: <FiSearch className="text-blue-600 text-2xl" />,
      title: "Recherche Avancée",
      description: "Filtrez les offres selon la localisation, le type de travail et la rémunération proposée."
    },
    {
      icon: <FiMessageCircle className="text-blue-600 text-2xl" />,
      title: "Messagerie Intégrée",
      description: "Communiquez directement avec les employeurs ou les candidats via notre système de messagerie."
    },
    {
      icon: <FiMapPin className="text-blue-600 text-2xl" />,
      title: "Géolocalisation",
      description: "Trouvez des missions près de chez vous grâce à notre système de géolocalisation intelligent."
    },
    {
      icon: <FiClock className="text-blue-600 text-2xl" />,
      title: "Réponse Rapide",
      description: "Postulez en un clic et recevez des réponses dans des délais très courts."
    },
    {
      icon: <FiTrendingUp className="text-blue-600 text-2xl" />,
      title: "Suivi de Candidature",
      description: "Suivez en temps réel l'évolution de vos candidatures ou des réponses à vos offres."
    }
  ];

  return (
    <motion.section 
      className="py-20 bg-white"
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
            Fonctionnalités Principales
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Notre plateforme offre tout ce dont vous avez besoin pour trouver rapidement
            des opportunités ou des talents pour vos projets.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Features;
