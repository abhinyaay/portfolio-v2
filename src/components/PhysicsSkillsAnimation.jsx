import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const PhysicsSkillsAnimation = ({ skills, isVisible }) => {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const animationFrameRef = useRef(null)
  const [hoveredSkill, setHoveredSkill] = useState(null)

  // Physics simulation state
  const particlesRef = useRef([])
  const connectionsRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!isVisible || !canvasRef.current || !containerRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const container = containerRef.current
    
    // Set canvas size
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize particles for each skill
    particlesRef.current = skills.map((skill, index) => {
      const angle = (index / skills.length) * Math.PI * 2
      const radius = Math.min(canvas.width, canvas.height) * 0.25
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2

      return {
        id: skill.name,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        targetX: centerX + Math.cos(angle) * radius,
        targetY: centerY + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        radius: 8 + (skill.level / 100) * 12,
        color: skill.color,
        skill: skill,
        mass: skill.level / 10,
        charge: skill.featured ? 2 : 1,
        glowIntensity: 0,
        pulsing: false
      }
    })

    // Mouse interaction
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    canvas.addEventListener('mousemove', handleMouseMove)

    // Physics simulation
    const simulate = () => {
      const particles = particlesRef.current
      const mouse = mouseRef.current

      particles.forEach((particle, i) => {
        // Mouse attraction/repulsion
        const mouseDistance = Math.sqrt(
          Math.pow(mouse.x - particle.x, 2) + Math.pow(mouse.y - particle.y, 2)
        )

        if (mouseDistance < 100) {
          const force = (100 - mouseDistance) / 100
          const angle = Math.atan2(mouse.y - particle.y, mouse.x - particle.x)
          
          // Attraction for featured skills, repulsion for others
          const multiplier = particle.skill.featured ? 0.5 : -0.8
          particle.vx += Math.cos(angle) * force * multiplier
          particle.vy += Math.sin(angle) * force * multiplier
          
          particle.glowIntensity = Math.min(1, force * 2)
          particle.pulsing = true
        } else {
          particle.glowIntensity *= 0.95
          particle.pulsing = false
        }

        // Particle interactions
        particles.forEach((other, j) => {
          if (i !== j) {
            const dx = other.x - particle.x
            const dy = other.y - particle.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            
            if (distance < 150) {
              // Electromagnetic-like forces
              const force = (particle.charge * other.charge) / (distance * distance) * 0.1
              const angle = Math.atan2(dy, dx)
              
              // Same charge repels, opposite attracts
              const repulsion = particle.skill.featured === other.skill.featured ? -force : force * 0.5
              
              particle.vx -= Math.cos(angle) * repulsion
              particle.vy -= Math.sin(angle) * repulsion
            }
          }
        })

        // Spring force to original position
        const springForce = 0.02
        const dampening = 0.98
        
        particle.vx += (particle.targetX - particle.x) * springForce
        particle.vy += (particle.targetY - particle.y) * springForce
        
        // Apply velocity with dampening
        particle.vx *= dampening
        particle.vy *= dampening
        
        particle.x += particle.vx
        particle.y += particle.vy

        // Boundary constraints
        const margin = particle.radius
        particle.x = Math.max(margin, Math.min(canvas.width - margin, particle.x))
        particle.y = Math.max(margin, Math.min(canvas.height - margin, particle.y))
      })
    }

    // Render function
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const particles = particlesRef.current

      // Draw connections
      ctx.strokeStyle = 'rgba(79, 143, 255, 0.1)'
      ctx.lineWidth = 1
      
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(other => {
          const distance = Math.sqrt(
            Math.pow(other.x - particle.x, 2) + Math.pow(other.y - particle.y, 2)
          )
          
          if (distance < 120) {
            const opacity = (120 - distance) / 120 * 0.3
            ctx.strokeStyle = `rgba(79, 143, 255, ${opacity})`
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })
      })

      // Draw particles
      particles.forEach(particle => {
        const { x, y, radius, color, skill, glowIntensity, pulsing } = particle
        
        // Glow effect
        if (glowIntensity > 0.1 || skill.featured) {
          const glowRadius = radius + (pulsing ? Math.sin(Date.now() * 0.01) * 5 : 0)
          const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius * 2)
          gradient.addColorStop(0, `${color}${Math.floor((skill.featured ? 0.8 : glowIntensity) * 255).toString(16).padStart(2, '0')}`)
          gradient.addColorStop(1, 'transparent')
          
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(x, y, glowRadius * 2, 0, Math.PI * 2)
          ctx.fill()
        }

        // Main particle
        const particleRadius = radius + (pulsing ? Math.sin(Date.now() * 0.005) * 2 : 0)
        
        // Outer ring for featured skills
        if (skill.featured) {
          ctx.strokeStyle = color
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.arc(x, y, particleRadius + 8, 0, Math.PI * 2)
          ctx.stroke()
        }
        
        // Main circle
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(x, y, particleRadius, 0, Math.PI * 2)
        ctx.fill()
        
        // Inner highlight
        const highlight = ctx.createRadialGradient(
          x - particleRadius * 0.3, 
          y - particleRadius * 0.3, 
          0, 
          x, 
          y, 
          particleRadius
        )
        highlight.addColorStop(0, 'rgba(255, 255, 255, 0.6)')
        highlight.addColorStop(1, 'transparent')
        
        ctx.fillStyle = highlight
        ctx.beginPath()
        ctx.arc(x, y, particleRadius, 0, Math.PI * 2)
        ctx.fill()

        // Skill level indicator
        const levelRadius = particleRadius * 0.6
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(x, y, levelRadius, -Math.PI / 2, -Math.PI / 2 + (skill.level / 100) * Math.PI * 2)
        ctx.stroke()
      })
    }

    // Animation loop
    const animate = () => {
      simulate()
      render()
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      canvas.removeEventListener('mousemove', handleMouseMove)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isVisible, skills])

  // Handle skill hover from external components
  useEffect(() => {
    if (hoveredSkill && particlesRef.current) {
      const particle = particlesRef.current.find(p => p.id === hoveredSkill)
      if (particle) {
        particle.glowIntensity = 1
        particle.pulsing = true
      }
    }
  }, [hoveredSkill])

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-bg-tertiary/50 to-bg-secondary/50 backdrop-blur-sm"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Skill labels */}
      <div className="absolute inset-0 pointer-events-none">
        {particlesRef.current.map((particle, index) => (
          <motion.div
            key={particle.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            style={{
              left: particle.x,
              top: particle.y + particle.radius + 20,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setHoveredSkill(particle.id)}
            onMouseLeave={() => setHoveredSkill(null)}
          >
            <div className={`px-3 py-1 rounded-lg text-xs font-medium backdrop-blur-sm border ${
              particle.skill.featured 
                ? 'bg-gradient-1 text-white border-primary/50' 
                : 'bg-glass-bg text-text-secondary border-glass-border'
            }`}>
              <i className={`${particle.skill.icon} mr-1`}></i>
              {particle.skill.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Physics info overlay */}
      <div className="absolute top-4 right-4 text-xs text-text-secondary/70">
        <div className="glass-bg rounded-lg p-2">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-gradient-1"></div>
            <span>Featured Skills</span>
          </div>
          <div className="text-xs opacity-70">
            Hover to interact • Physics simulation active
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhysicsSkillsAnimation
