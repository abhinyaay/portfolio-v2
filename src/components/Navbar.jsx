import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95' : 'bg-black/90'
      } backdrop-blur-lg border-b border-white/8`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.svg
              className="w-10 h-10 sm:w-12 sm:h-12"
              viewBox="0 0 60 60"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="30" cy="30" r="28" fill="none" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.8"/>
              <polygon points="30,8 45,18 45,38 30,48 15,38 15,18" fill="none" stroke="url(#logoGradient)" strokeWidth="1.5" opacity="0.6"/>
              <circle cx="30" cy="30" r="3" fill="url(#logoGradient)"/>
              <circle cx="22" cy="22" r="2" fill="#00f5ff" opacity="0.8"/>
              <circle cx="38" cy="22" r="2" fill="#7c3aed" opacity="0.8"/>
              <circle cx="22" cy="38" r="2" fill="#ff0080" opacity="0.8"/>
              <circle cx="38" cy="38" r="2" fill="#ff6b35" opacity="0.8"/>
              <line x1="22" y1="22" x2="30" y2="30" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.5"/>
              <line x1="38" y1="22" x2="30" y2="30" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.5"/>
              <line x1="22" y1="38" x2="30" y2="30" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.5"/>
              <line x1="38" y1="38" x2="30" y2="30" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.5"/>
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:"#00f5ff", stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:"#7c3aed", stopOpacity:1}} />
                </linearGradient>
              </defs>
            </motion.svg>
            <span className="text-xl sm:text-2xl font-bold gradient-text tracking-wide">
              Abhinay
            </span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="text-text-secondary hover:text-primary transition-colors duration-300 font-medium relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-1 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
            onClick={toggleMenu}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
          >
            <motion.span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <motion.span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <motion.span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden absolute top-full left-0 w-full bg-bg-secondary/95 backdrop-blur-lg border-b border-white/8"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-6 space-y-4">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="block text-text-secondary hover:text-primary transition-colors duration-300 font-medium text-lg py-2 px-4 rounded-lg hover:bg-white/5"
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navbar
