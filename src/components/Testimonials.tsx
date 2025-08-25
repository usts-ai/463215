import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sophie Martin",
      role: "Étudiante en informatique",
      image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=600",
      stars: 5,
      text: "Grâce à cette plateforme, j'ai trouvé plusieurs missions ponctuelles qui m'ont permis de financer mes études tout en acquérant de l'expérience professionnelle. L'interface est super intuitive et j'ai reçu des réponses très rapidement !"
    },
    {
      id: 2,
      name: "Thomas Dubois",
      role: "Restaurant 'Le Gourmet'",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600",
      stars: 5,
      text: "En tant que gérant de restaurant, j'ai souvent besoin d'aide pour des événements spéciaux. Cette application m'a permis de trouver des serveurs qualifiés rapidement. Le processus est simple et les profils sont vraiment pertinents."
    },
    {
      id: 3,
      name: "Julie Leroy",
      role: "Lycéenne",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
      stars: 4,
      text: "J'ai pu trouver des petits jobs pendant les vacances scolaires très facilement. La messagerie intégrée est vraiment pratique pour discuter directement avec les employeurs et organiser les missions."
    },
    {
      id: 4,
      name: "Marc Petit",
      role: "Entreprise de déménagement",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600",
      stars: 5,
      text: "Nous avons régulièrement besoin de main-d'œuvre pour nos chantiers de déménagement. Cette plateforme nous a permis de trouver rapidement des jeunes motivés et disponibles, même pour des missions de dernière minute."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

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

  // Version simplifiée des animations pour éviter les erreurs TypeScript
  const initialAnimation = { opacity: 0, x: 300 };
  const animateAnimation = { opacity: 1, x: 0 };
  const exitAnimation = { opacity: 0, x: -300 };
  
  const slideTransition = {
    duration: 0.5,
    type: "tween" as const
  };

  return (
    <motion.section
      className="py-20 bg-white overflow-hidden"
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
            Ce qu'en disent nos utilisateurs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez les expériences de ceux qui ont déjà utilisé notre plateforme
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-2xl shadow-xl p-6 md:p-10"
            initial={initialAnimation}
            animate={animateAnimation}
            exit={exitAnimation}
            transition={slideTransition}
            key={currentIndex}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden flex-shrink-0 border-4 border-blue-50">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={`${i < testimonials[currentIndex].stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} text-xl`}
                    />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-6 italic text-lg">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">{testimonials[currentIndex].name}</h4>
                  <p className="text-blue-600">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute top-1/2 -left-4 -translate-y-1/2 hidden md:block">
            <motion.button
              onClick={handlePrev}
              className="bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous testimonial"
            >
              <FiChevronLeft className="text-2xl" />
            </motion.button>
          </div>

          <div className="absolute top-1/2 -right-4 -translate-y-1/2 hidden md:block">
            <motion.button
              onClick={handleNext}
              className="bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next testimonial"
            >
              <FiChevronRight className="text-2xl" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Testimonials;
