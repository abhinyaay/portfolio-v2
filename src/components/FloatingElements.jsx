import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const FloatingElements = () => {
  const containerRef = useRef(null)
  
  const elements = [
    { icon: 'fab fa-python', color: '#3776ab', delay: 0 },
    { icon: 'fab fa-aws', color: '#ff9900', delay: 1 },
    { icon: 'fab fa-docker', color: '#2496ed', delay: 2 },
    { icon: 'fab fa-react', color: '#61dafb', delay: 3 },
    { icon: 'fab fa-js-square', color: '#f7df1e', delay: 0.5 },
    { icon: 'fab fa-node-js', color: '#339933', delay: 1.5 },
  ]

  const createBurstEffect = (element) => {
    const rect = element.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div')
      particle.style.cssText = `
        position: fixed;
        left: ${centerX}px;
        top: ${centerY}px;
        width: 4px;
        height: 4px;
        background: #00f5ff;
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        box-shadow: 0 0 8px #00f5ff;
      `
      
      document.body.appendChild(particle)

      const angle = (i / 8) * Math.PI * 2
      const distance = 100
      
      particle.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { 
          transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, 
          opacity: 0 
        }
      ], {
        duration: 800,
        easing: 'ease-out'
      }).onfinish = () => {
        particle.remove()
      }
    }
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[400px] lg:h-[400px]"
    >
      {elements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full glass-bg flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-primary/10"
          style={{
            top: `${20 + Math.sin((index * 60) * Math.PI / 180) * 30}%`,
            left: `${20 + Math.cos((index * 60) * Math.PI / 180) * 30}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 1,
            y: [0, -20, 0],
          }}
          transition={{ 
            scale: { delay: element.delay, duration: 0.5 },
            opacity: { delay: element.delay, duration: 0.5 },
            y: { 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: element.delay 
            }
          }}
          whileHover={{ scale: 1.2, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => createBurstEffect(e.currentTarget)}
        >
          <i 
            className={`${element.icon} text-2xl sm:text-3xl`}
            style={{ color: element.color }}
          />
        </motion.div>
      ))}
      
      {/* Central glowing orb */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-1 flex items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          rotate: 360,
        }}
        transition={{ 
          scale: { delay: 0.5, duration: 0.8 },
          opacity: { delay: 0.5, duration: 0.8 },
          rotate: { duration: 20, repeat: Infinity, ease: "linear" }
        }}
        style={{
          boxShadow: '0 0 40px rgba(79, 143, 255, 0.5)',
        }}
      >
        <motion.div
          className="w-3 h-3 bg-white rounded-full"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      {/* Connecting lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {elements.map((_, index) => {
          const angle = (index * 60) * Math.PI / 180
          const x1 = 50 // center
          const y1 = 50 // center
          const x2 = 20 + Math.cos(angle) * 30
          const y2 = 20 + Math.sin(angle) * 30
          
          return (
            <motion.line
              key={`line-${index}`}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="url(#connectionGradient)"
              strokeWidth="1"
              opacity="0.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1 + index * 0.2, duration: 1 }}
            />
          )
        })}
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export default FloatingElements
