import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  }

  const highlights = [
    {
      icon: 'fas fa-code',
      title: 'Full-Stack Development',
      description: 'Building modern web applications with React, Node.js, Python, and cutting-edge technologies.'
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud & DevOps',
      description: 'Expertise in AWS, Docker, Kubernetes, and CI/CD pipelines for scalable infrastructure.'
    },
    {
      icon: 'fas fa-robot',
      title: 'Automation & AI',
      description: 'Creating intelligent solutions with machine learning and process automation.'
    }
  ]

  return (
    <section id="about" className="py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Title */}
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-center mb-16 gradient-text"
            variants={itemVariants}
          >
            About Me
          </motion.h2>

          {/* Introduction */}
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            variants={itemVariants}
          >
            <p className="text-lg sm:text-xl text-text-secondary leading-relaxed">
              I'm a passionate Software Developer and DevOps Engineer with a love for creating 
              innovative solutions. With expertise spanning full-stack development, cloud 
              infrastructure, and automation, I transform complex challenges into elegant, 
              scalable solutions that drive business success.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                className="glass-bg rounded-2xl p-6 lg:p-8 text-center hover:border-primary/50 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.2 }
                }}
              >
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 bg-gradient-1 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 5 }}
                >
                  <i className={`${highlight.icon} text-2xl text-white`}></i>
                </motion.div>
                
                <h3 className="text-xl font-bold text-text-primary mb-4">
                  {highlight.title}
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <div className="glass-bg rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-text-primary mb-6">
                What Drives Me
              </h3>
              <p className="text-text-secondary leading-relaxed text-lg">
                I believe in the power of technology to solve real-world problems. Whether it's 
                optimizing infrastructure for better performance, building user-friendly 
                applications, or automating complex workflows, I'm always excited to tackle 
                new challenges and learn emerging technologies. My goal is to create solutions 
                that not only work perfectly but also provide exceptional user experiences.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
