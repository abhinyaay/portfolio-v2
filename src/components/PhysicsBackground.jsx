import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js'

const PhysicsBackground = () => {
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const renderRef = useRef(null)
  const geometricShapesRef = useRef(null)
  const networkCanvasRef = useRef(null)
  const animationFrameRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Matter.js setup
    const Engine = Matter.Engine
    const Render = Matter.Render
    const World = Matter.World
    const Bodies = Matter.Bodies
    const Mouse = Matter.Mouse
    const MouseConstraint = Matter.MouseConstraint

    const engine = Engine.create()
    engineRef.current = engine
    
    engine.world.gravity.y = 0.5
    engine.world.gravity.x = 0

    const render = Render.create({
      canvas: canvas,
      engine: engine,
      options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'transparent',
        showVelocity: false,
        showAngleIndicator: false,
        showDebug: false
      }
    })
    renderRef.current = render

    // Mouse control
    const mouse = Mouse.create(canvas)
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    })

    World.add(engine.world, mouseConstraint)

    // Create boundaries
    const walls = [
      Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 30, window.innerWidth, 60, { 
        isStatic: true,
        render: { visible: false }
      }),
      Bodies.rectangle(window.innerWidth / 2, -30, window.innerWidth, 60, { 
        isStatic: true,
        render: { visible: false }
      }),
      Bodies.rectangle(-30, window.innerHeight / 2, 60, window.innerHeight, { 
        isStatic: true,
        render: { visible: false }
      }),
      Bodies.rectangle(window.innerWidth + 30, window.innerHeight / 2, 60, window.innerHeight, { 
        isStatic: true,
        render: { visible: false }
      })
    ]

    World.add(engine.world, walls)

    // Start engine and render
    Render.run(render)
    Engine.run(engine)

    // Create geometric shapes
    createGeometricShapes()
    createParticleNetwork()

    // Handle resize
    const handleResize = () => {
      if (render && canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        render.canvas.width = window.innerWidth
        render.canvas.height = window.innerHeight
        render.options.width = window.innerWidth
        render.options.height = window.innerHeight
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (engineRef.current) {
        Engine.clear(engineRef.current)
      }
      if (renderRef.current) {
        Render.stop(renderRef.current)
      }
      if (geometricShapesRef.current) {
        document.body.removeChild(geometricShapesRef.current)
      }
      if (networkCanvasRef.current && networkCanvasRef.current.parentNode) {
        document.body.removeChild(networkCanvasRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  const createGeometricShapes = () => {
    const shapeContainer = document.createElement('div')
    shapeContainer.id = 'geometric-shapes'
    shapeContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      overflow: hidden;
    `
    document.body.appendChild(shapeContainer)
    geometricShapesRef.current = shapeContainer

    const shapes = ['triangle', 'square', 'hexagon', 'diamond']
    const colors = ['#00f5ff', '#7c3aed', '#ff0080', '#ff6b35']
    
    for (let i = 0; i < 12; i++) {
      const shape = document.createElement('div')
      const shapeType = shapes[i % shapes.length]
      const size = Math.random() * 30 + 15
      
      shape.className = `geometric-shape ${shapeType}`
      shape.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: 0.6;
        transform-origin: center;
        animation: rotate-${i % 4} ${8 + Math.random() * 6}s linear infinite,
                  drift-${i % 3} ${10 + Math.random() * 5}s ease-in-out infinite;
        transition: all 0.3s ease;
      `
      
      // Set shape-specific styles
      if (shapeType === 'triangle') {
        shape.style.width = '0'
        shape.style.height = '0'
        shape.style.borderLeft = `${size/2}px solid transparent`
        shape.style.borderRight = `${size/2}px solid transparent`
        shape.style.borderBottom = `${size}px solid ${colors[i % colors.length]}`
        shape.style.filter = `drop-shadow(0 0 8px ${colors[i % colors.length]})`
      } else if (shapeType === 'square') {
        shape.style.background = colors[i % colors.length]
        shape.style.boxShadow = `0 0 15px ${colors[i % colors.length]}`
      } else if (shapeType === 'hexagon') {
        shape.style.background = colors[i % colors.length]
        shape.style.clipPath = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
        shape.style.filter = `drop-shadow(0 0 12px ${colors[i % colors.length]})`
      } else if (shapeType === 'diamond') {
        shape.style.background = colors[i % colors.length]
        shape.style.transform += ' rotate(45deg)'
        shape.style.boxShadow = `0 0 18px ${colors[i % colors.length]}`
      }
      
      shapeContainer.appendChild(shape)
    }
  }

  const createParticleNetwork = () => {
    const networkCanvas = document.createElement('canvas')
    networkCanvas.id = 'particle-network'
    networkCanvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: -1;
      opacity: 0.7;
    `
    networkCanvas.width = window.innerWidth
    networkCanvas.height = window.innerHeight
    document.body.appendChild(networkCanvas)
    networkCanvasRef.current = networkCanvas
    
    const ctx = networkCanvas.getContext('2d')
    const particles = []
    
    // Create fewer particles for better performance
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2 + 1,
        color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
      })
    }
    
    let frameCount = 0
    const animate = () => {
      frameCount++
      
      // Only update every 2 frames for better performance
      if (frameCount % 2 === 0) {
        ctx.clearRect(0, 0, networkCanvas.width, networkCanvas.height)
        
        // Update and draw particles
        particles.forEach(particle => {
          particle.x += particle.vx
          particle.y += particle.vy
          
          // Bounce off edges
          if (particle.x < 0 || particle.x > networkCanvas.width) particle.vx *= -1
          if (particle.y < 0 || particle.y > networkCanvas.height) particle.vy *= -1
          
          // Draw particle
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
          ctx.fillStyle = particle.color
          ctx.fill()
        })
        
        // Draw connections (reduced frequency)
        if (frameCount % 4 === 0) {
          particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(other => {
              const dx = particle.x - other.x
              const dy = particle.y - other.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              
              if (distance < 100) {
                ctx.beginPath()
                ctx.moveTo(particle.x, particle.y)
                ctx.lineTo(other.x, other.y)
                ctx.strokeStyle = `rgba(0, 245, 255, ${(100 - distance) / 100 * 0.15})`
                ctx.lineWidth = 0.5
                ctx.stroke()
              }
            })
          })
        }
      }
      
      animationFrameRef.current = requestAnimationFrame(animate)
    }
    
    animate()
  }

  return <canvas ref={canvasRef} id="physics-canvas" className="fixed inset-0 -z-10 pointer-events-auto" />
}

export default PhysicsBackground
