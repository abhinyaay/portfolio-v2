import React, { useEffect, useRef } from 'react'

const CursorTrail = () => {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      
      // Add particle with reduced frequency for better performance
      if (Math.random() < 0.2) {
        addParticle()
      }
    }

    const addParticle = () => {
      const particle = {
        x: mouseRef.current.x + (Math.random() - 0.5) * 15,
        y: mouseRef.current.y + (Math.random() - 0.5) * 15,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        life: 1,
        decay: Math.random() * 0.015 + 0.008,
        size: Math.random() * 2.5 + 1
      }

      particlesRef.current.push(particle)
      
      // Limit particles for performance
      if (particlesRef.current.length > 50) {
        particlesRef.current.shift()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life -= particle.decay

        if (particle.life <= 0) {
          particlesRef.current.splice(index, 1)
          return
        }

        ctx.save()
        ctx.globalAlpha = particle.life
        ctx.fillStyle = '#00f5ff'
        ctx.shadowBlur = 10
        ctx.shadowColor = '#00f5ff'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    document.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}

export default CursorTrail
