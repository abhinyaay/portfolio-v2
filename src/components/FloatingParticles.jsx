import React, { useEffect, useRef } from 'react'

const FloatingParticles = ({ density = 50, interactive = true }) => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = []
      for (let i = 0; i < density; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          hue: Math.random() * 60 + 180, // Blue to purple range
          life: 1,
          maxLife: Math.random() * 300 + 200,
          pulsing: Math.random() > 0.7,
          magnetism: Math.random() * 0.5 + 0.5
        })
      }
    }

    initParticles()

    // Mouse tracking
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const particles = particlesRef.current
      const mouse = mouseRef.current

      particles.forEach((particle, index) => {
        // Mouse interaction
        if (interactive && mouse.x && mouse.y) {
          const dx = mouse.x - particle.x
          const dy = mouse.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 150) {
            const force = (150 - distance) / 150 * 0.02
            particle.vx += (dx / distance) * force * particle.magnetism
            particle.vy += (dy / distance) * force * particle.magnetism
            
            // Enhance particle when near mouse
            particle.opacity = Math.min(1, particle.opacity + 0.02)
            particle.size = Math.min(4, particle.size + 0.05)
          } else {
            particle.opacity *= 0.995
            particle.size *= 0.999
          }
        }

        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Boundary wrapping
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Add some drift
        particle.vx += (Math.random() - 0.5) * 0.01
        particle.vy += (Math.random() - 0.5) * 0.01

        // Velocity damping
        particle.vx *= 0.99
        particle.vy *= 0.99

        // Pulsing effect
        let currentSize = particle.size
        if (particle.pulsing) {
          currentSize += Math.sin(Date.now() * 0.005 + index) * 0.5
        }

        // Draw particle
        const alpha = particle.opacity
        ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${alpha})`
        
        // Glow effect
        ctx.shadowBlur = currentSize * 3
        ctx.shadowColor = `hsla(${particle.hue}, 70%, 60%, ${alpha * 0.8})`
        
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2)
        ctx.fill()
        
        // Reset shadow for next particle
        ctx.shadowBlur = 0
      })

      // Draw connections between nearby particles
      ctx.strokeStyle = 'rgba(79, 143, 255, 0.1)'
      ctx.lineWidth = 0.5
      
      particles.forEach((particle, i) => {
        particles.slice(i + 1, i + 5).forEach(other => { // Limit connections for performance
          const dx = other.x - particle.x
          const dy = other.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 100) {
            const opacity = (100 - distance) / 100 * 0.2
            ctx.strokeStyle = `rgba(79, 143, 255, ${opacity})`
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        })
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [density, interactive])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ 
        mixBlendMode: 'screen',
        opacity: 0.6
      }}
    />
  )
}

export default FloatingParticles
