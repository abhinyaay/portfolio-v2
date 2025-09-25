import React from 'react'
import { motion } from 'framer-motion'
import FloatingElements from './FloatingElements'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black mb-4 lg:mb-6 leading-tight"
              variants={itemVariants}
            >
              <span className="gradient-text">Abhinay Kumar</span>
            </motion.h1>
            
            <motion.h2
              className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl text-text-secondary mb-6 lg:mb-8 font-light"
              variants={itemVariants}
            >
              Software Developer & DevOps Engineer
            </motion.h2>
            
            <motion.p
              className="text-base sm:text-lg lg:text-xl text-text-secondary mb-8 lg:mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              variants={itemVariants}
            >
              Passionate about automation, cloud infrastructure, and building scalable solutions.
              Transforming ideas into reality with cutting-edge technology.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-1 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.button>
              
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-primary border-2 border-primary font-semibold rounded-full transition-all duration-300 hover:bg-primary hover:text-bg-primary hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Projects
              </motion.button>
            </motion.div>
          </div>

          {/* Visual Elements */}
          <motion.div
            className="flex justify-center items-center relative order-1 lg:order-2"
            variants={itemVariants}
          >
            <FloatingElements />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-text-secondary"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div
          className="w-0.5 h-8 bg-gradient-1 mb-2"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="text-xs font-medium">Scroll</span>
      </motion.div>
    </section>
  )
}

export default Hero
