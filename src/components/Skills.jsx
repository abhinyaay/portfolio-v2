import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import PhysicsSkillsAnimation from './PhysicsSkillsAnimation'
import JavaScriptShowcase from './JavaScriptShowcase'

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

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

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: 'fas fa-laptop-code',
      color: '#61dafb',
      skills: [
        { name: 'JavaScript', icon: 'fab fa-js-square', color: '#f7df1e', level: 95, featured: true },
        { name: 'React.js', icon: 'fab fa-react', color: '#61dafb', level: 92, featured: true },
        { name: 'TypeScript', icon: 'fas fa-code', color: '#3178c6', level: 85 },
        { name: 'Next.js', icon: 'fas fa-rocket', color: '#000000', level: 80 },
        { name: 'Vue.js', icon: 'fab fa-vuejs', color: '#4fc08d', level: 75 },
        { name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26', level: 95 },
        { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572b6', level: 90 },
        { name: 'Tailwind CSS', icon: 'fas fa-wind', color: '#06b6d4', level: 88 }
      ]
    },
    {
      title: 'Backend Development',
      icon: 'fas fa-server',
      color: '#339933',
      skills: [
        { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933', level: 90 },
        { name: 'Python', icon: 'fab fa-python', color: '#3776ab', level: 95 },
        { name: 'Django', icon: 'fas fa-code-branch', color: '#092e20', level: 85 },
        { name: 'FastAPI', icon: 'fas fa-bolt', color: '#009688', level: 80 },
        { name: 'Express.js', icon: 'fas fa-route', color: '#000000', level: 88 },
        { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791', level: 85 },
        { name: 'MongoDB', icon: 'fas fa-leaf', color: '#47a248', level: 80 },
        { name: 'Redis', icon: 'fas fa-memory', color: '#dc382d', level: 75 }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: 'fas fa-cloud',
      color: '#ff9900',
      skills: [
        { name: 'AWS', icon: 'fab fa-aws', color: '#ff9900', level: 90 },
        { name: 'Docker', icon: 'fab fa-docker', color: '#2496ed', level: 95 },
        { name: 'Kubernetes', icon: 'fas fa-dharmachakra', color: '#326ce5', level: 85 },
        { name: 'Jenkins', icon: 'fas fa-tools', color: '#d33833', level: 80 },
        { name: 'GitHub Actions', icon: 'fab fa-github', color: '#181717', level: 88 },
        { name: 'Terraform', icon: 'fas fa-layer-group', color: '#7b42bc', level: 75 },
        { name: 'Linux', icon: 'fab fa-linux', color: '#fcc624', level: 90 },
        { name: 'Nginx', icon: 'fas fa-server', color: '#009639', level: 85 }
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: 'fas fa-tools',
      color: '#7c3aed',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032', level: 95 },
        { name: 'VS Code', icon: 'fas fa-code', color: '#007acc', level: 90 },
        { name: 'Postman', icon: 'fas fa-paper-plane', color: '#ff6c37', level: 85 },
        { name: 'Figma', icon: 'fab fa-figma', color: '#f24e1e', level: 75 },
        { name: 'Jira', icon: 'fab fa-atlassian', color: '#0052cc', level: 80 },
        { name: 'Slack', icon: 'fab fa-slack', color: '#4a154b', level: 90 },
        { name: 'Notion', icon: 'fas fa-sticky-note', color: '#000000', level: 85 },
        { name: 'GraphQL', icon: 'fas fa-project-diagram', color: '#e10098', level: 70 }
      ]
    }
  ]

  const SkillBar = ({ skill }) => (
    <motion.div
      className={`group ${skill.featured ? 'order-first' : ''}`}
      variants={itemVariants}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <motion.div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              skill.featured ? 'bg-gradient-1' : 'bg-glass-bg'
            }`}
            whileHover={{ rotate: 5, scale: 1.1 }}
          >
            <i 
              className={`${skill.icon} text-lg ${skill.featured ? 'text-white' : ''}`}
              style={{ color: skill.featured ? 'white' : skill.color }}
            />
          </motion.div>
          <div>
            <span className={`font-medium text-sm sm:text-base ${
              skill.featured ? 'text-primary' : 'text-text-primary'
            }`}>
              {skill.name}
              {skill.featured && <span className="ml-2 text-xs bg-gradient-1 text-white px-2 py-1 rounded-full">⭐ Featured</span>}
            </span>
          </div>
        </div>
        <span className="text-text-secondary text-sm font-medium">
          {skill.level}%
        </span>
      </div>
      <div className={`w-full rounded-full h-3 overflow-hidden ${
        skill.featured ? 'bg-primary/20' : 'bg-bg-tertiary'
      }`}>
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{
            background: skill.featured 
              ? `linear-gradient(90deg, ${skill.color}, #4f8fff, ${skill.color})` 
              : `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        >
          {skill.featured && (
            <motion.div
              className="absolute inset-0 bg-white/30"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                delay: 1.5
              }}
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)'
              }}
            />
          )}
        </motion.div>
      </div>
    </motion.div>
  )

  return (
    <section id="skills" className="py-20 bg-bg-primary">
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
            Skills & Technologies
          </motion.h2>

          {/* Physics Skills Animation */}
          <motion.div
            className="mb-16"
            variants={itemVariants}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
                Interactive Skills Universe
              </h3>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Explore my skills through this interactive physics simulation. 
                JavaScript and React.js are featured prominently with special effects!
              </p>
            </div>
            <PhysicsSkillsAnimation 
              skills={skillCategories[0].skills} 
              isVisible={inView}
            />
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="glass-bg rounded-2xl p-6 lg:p-8 hover:border-primary/50 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <motion.div
                    className="w-12 h-12 bg-gradient-1 rounded-xl flex items-center justify-center"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    <i className={`${category.icon} text-xl text-white`}></i>
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar key={skillIndex} skill={skill} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* JavaScript & React Showcase */}
          <motion.div
            className="mt-16"
            variants={itemVariants}
          >
            <JavaScriptShowcase />
          </motion.div>

          {/* Additional Skills Summary */}
          <motion.div
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <div className="glass-bg rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-text-primary mb-6">
                Continuous Learning
              </h3>
              <p className="text-text-secondary leading-relaxed text-lg mb-6">
                I'm constantly expanding my skill set and staying up-to-date with the latest 
                technologies. Currently exploring AI/ML integration, Web3 development, and 
                advanced cloud architecture patterns.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {['AI/ML', 'Web3', 'Rust', 'Go', 'Blockchain', 'Microservices'].map((skill, index) => (
                  <motion.span
                    key={index}
                    className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-medium"
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(79, 143, 255, 0.2)' }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
