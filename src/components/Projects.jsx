import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [activeView, setActiveView] = useState('featured')
  const [activeProject, setActiveProject] = useState(0)

  const projects = [
    {
      id: 'streamsupport',
      title: 'StreamSupport',
      category: 'Full-Stack',
      description: 'A comprehensive streaming platform management system with real-time analytics, user management, and content optimization.',
      image: '/api/placeholder/400/300',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'AWS'],
      features: ['Real-time Analytics', 'User Management', 'Content Optimization', 'Live Streaming'],
      status: 'Featured',
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      id: 'ar-fitness',
      title: 'AR Fitness Trainer',
      category: 'AI/ML',
      description: 'An AR-powered fitness application that provides real-time form correction and workout guidance using computer vision.',
      image: '/api/placeholder/400/300',
      technologies: ['React Native', 'Python', 'TensorFlow', 'ARCore', 'Firebase'],
      features: ['Pose Detection', 'Real-time Feedback', 'Workout Tracking', 'Progress Analytics'],
      status: 'Innovative',
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      id: 'devops-dashboard',
      title: 'DevOps Dashboard',
      category: 'DevOps',
      description: 'A centralized dashboard for monitoring and managing cloud infrastructure, deployments, and system metrics.',
      image: '/api/placeholder/400/300',
      technologies: ['Vue.js', 'Python', 'Docker', 'Kubernetes', 'Prometheus'],
      features: ['Infrastructure Monitoring', 'Deployment Management', 'Alert System', 'Resource Optimization'],
      status: 'Production',
      links: {
        demo: '#',
        github: '#'
      }
    },
    {
      id: 'ai-chatbot',
      title: 'AI Customer Support',
      category: 'AI/ML',
      description: 'An intelligent chatbot system with natural language processing for automated customer support.',
      image: '/api/placeholder/400/300',
      technologies: ['React.js', 'Python', 'OpenAI', 'FastAPI', 'PostgreSQL'],
      features: ['NLP Processing', 'Multi-language Support', 'Learning System', 'Analytics Dashboard'],
      status: 'Featured',
      links: {
        demo: '#',
        github: '#'
      }
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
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

  const ProjectCard = ({ project, index }) => (
    <motion.div
      className="glass-bg rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer"
      variants={itemVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={() => setActiveProject(index)}
    >
      {/* Project Image */}
      <div className="relative h-48 bg-gradient-2 overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            project.status === 'Featured' ? 'bg-gradient-1 text-white' :
            project.status === 'Innovative' ? 'bg-gradient-2 text-white' :
            'bg-success/20 text-success border border-success/30'
          }`}>
            {project.status}
          </span>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-20 h-20 bg-gradient-1 rounded-2xl flex items-center justify-center"
            whileHover={{ rotate: 5, scale: 1.1 }}
          >
            <i className="fas fa-rocket text-2xl text-white"></i>
          </motion.div>
        </div>
      </div>

      {/* Project Info */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <span className="text-sm text-primary font-medium bg-primary/10 px-2 py-1 rounded-lg">
            {project.category}
          </span>
        </div>

        <p className="text-text-secondary mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 3).map((tech, techIndex) => (
            <span
              key={techIndex}
              className="text-xs bg-glass-bg border border-glass-border px-2 py-1 rounded-lg text-text-secondary"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs text-primary">
              +{project.technologies.length - 3} more
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.a
            href={project.links.demo}
            className="flex-1 bg-gradient-1 text-white text-center py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <i className="fas fa-external-link-alt mr-2"></i>
            Demo
          </motion.a>
          <motion.a
            href={project.links.github}
            className="flex-1 bg-transparent text-primary border-2 border-primary text-center py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <i className="fab fa-github mr-2"></i>
            Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  )

  const FeaturedProject = ({ project }) => (
    <motion.div
      className="glass-bg rounded-2xl p-8 mb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Project Visual */}
        <div className="relative">
          <div className="bg-gradient-2 rounded-2xl h-64 lg:h-80 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <motion.div
              className="w-24 h-24 bg-gradient-1 rounded-3xl flex items-center justify-center z-10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <i className="fas fa-rocket text-3xl text-white"></i>
            </motion.div>
          </div>
        </div>

        {/* Project Details */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${
              project.status === 'Featured' ? 'bg-gradient-1 text-white' :
              project.status === 'Innovative' ? 'bg-gradient-2 text-white' :
              'bg-success/20 text-success border border-success/30'
            }`}>
              {project.status}
            </span>
            <span className="text-primary font-medium">{project.category}</span>
          </div>

          <h3 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            {project.title}
          </h3>

          <p className="text-text-secondary mb-6 leading-relaxed text-lg">
            {project.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <i className="fas fa-check text-primary"></i>
                <span className="text-text-secondary text-sm">{feature}</span>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-sm font-medium border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <motion.a
              href={project.links.demo}
              className="bg-gradient-1 text-white px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-external-link-alt"></i>
              Live Demo
            </motion.a>
            <motion.a
              href={project.links.github}
              className="bg-transparent text-primary border-2 border-primary px-6 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fab fa-github"></i>
              View Code
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  )

  return (
    <section id="projects" className="py-20 bg-bg-secondary">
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
            Featured Projects
          </motion.h2>

          {/* View Toggle */}
          <motion.div
            className="flex justify-center mb-12"
            variants={itemVariants}
          >
            <div className="glass-bg rounded-2xl p-2 flex gap-2">
              <button
                onClick={() => setActiveView('featured')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeView === 'featured'
                    ? 'bg-gradient-1 text-white'
                    : 'text-text-secondary hover:text-primary'
                }`}
              >
                <i className="fas fa-star"></i>
                Featured
              </button>
              <button
                onClick={() => setActiveView('grid')}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeView === 'grid'
                    ? 'bg-gradient-1 text-white'
                    : 'text-text-secondary hover:text-primary'
                }`}
              >
                <i className="fas fa-th"></i>
                All Projects
              </button>
            </div>
          </motion.div>

          {/* Projects Display */}
          <AnimatePresence mode="wait">
            {activeView === 'featured' ? (
              <motion.div
                key="featured"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FeaturedProject project={projects[activeProject]} />
                
                {/* Project Navigation */}
                <div className="flex justify-center gap-4 flex-wrap">
                  {projects.map((project, index) => (
                    <motion.button
                      key={project.id}
                      onClick={() => setActiveProject(index)}
                      className={`p-4 rounded-2xl transition-all duration-300 min-w-[120px] ${
                        activeProject === index
                          ? 'glass-bg border-primary/50'
                          : 'glass-bg hover:border-primary/30'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-center">
                        <i className="fas fa-rocket text-primary text-xl mb-2 block"></i>
                        <span className="text-sm font-medium text-text-primary">
                          {project.title}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                variants={containerVariants}
              >
                {projects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
