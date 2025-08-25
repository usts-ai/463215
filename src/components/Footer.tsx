import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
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

  const footerLinks = {
    plateforme: [
      { name: "À propos", href: "#" },
      { name: "Comment ça marche", href: "#" },
      { name: "Témoignages", href: "#" },
      { name: "Tarifs", href: "#" },
      { name: "FAQ", href: "#" }
    ],
    utilisateurs: [
      { name: "Employeurs", href: "#" },
      { name: "Jeunes talents", href: "#" },
      { name: "Télécharger l'application", href: "#" },
      { name: "Partenaires", href: "#" }
    ],
    ressources: [
      { name: "Guide de l'utilisateur", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Actualités", href: "#" },
      { name: "Conseils emploi", href: "#" }
    ],
    legal: [
      { name: "Conditions d'utilisation", href: "#" },
      { name: "Politique de confidentialité", href: "#" },
      { name: "Mentions légales", href: "#" },
      { name: "Cookies", href: "#" }
    ]
  };

  return (
    <motion.footer 
      className="bg-gray-900 text-white pt-16 pb-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10"
          variants={itemVariants}
        >
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <FiBriefcase className="text-blue-400 text-3xl mr-3" />
              <span className="text-2xl font-bold">JobConnect</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Une plateforme innovante qui connecte les employeurs et les jeunes pour des missions ponctuelles. Simple, rapide et efficace.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiFacebook className="text-xl" />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiTwitter className="text-xl" />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiInstagram className="text-xl" />
              </motion.a>
              <motion.a 
                href="#" 
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-800 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiLinkedin className="text-xl" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Plateforme</h3>
            <ul className="space-y-3">
              {footerLinks.plateforme.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Utilisateurs</h3>
            <ul className="space-y-3">
              {footerLinks.utilisateurs.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-200">Ressources</h3>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div 
          className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center"
          variants={itemVariants}
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} JobConnect. Tous droits réservés.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {footerLinks.legal.map((link, index) => (
              <a 
                key={index} 
                href={link.href} 
                className="text-gray-500 text-sm hover:text-gray-300 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
