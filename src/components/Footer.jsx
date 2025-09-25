import React from 'react'
import { motion } from 'framer-motion'

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'fab fa-github',
      href: 'https://github.com/abhinyaay',
      color: '#181717'
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin',
      href: 'https://linkedin.com/in/abhinyaay',
      color: '#0077b5'
    },
    {
      name: 'Twitter',
      icon: 'fab fa-twitter',
      href: 'https://twitter.com/abhinyaay',
      color: '#1da1f2'
    },
    {
      name: 'Email',
      icon: 'fas fa-envelope',
      href: 'mailto:abhinyaay@gmail.com',
      color: '#4f8fff'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="bg-bg-secondary border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <motion.div
              className="flex items-center justify-center md:justify-start gap-3 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <motion.svg
                className="w-10 h-10"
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
              <span className="text-2xl font-bold gradient-text">Abhinay Kumar</span>
            </motion.div>
            <p className="text-text-secondary leading-relaxed max-w-xs mx-auto md:mx-0">
              Software Developer & DevOps Engineer passionate about creating 
              innovative solutions with cutting-edge technology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <motion.a
                    href={link.href}
                    className="text-text-secondary hover:text-primary transition-colors duration-300 inline-block"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-right">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Connect With Me</h3>
            <div className="flex justify-center md:justify-end gap-4 mb-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-glass-bg border border-glass-border rounded-lg flex items-center justify-center hover:border-primary/50 transition-all duration-300 group"
                  whileHover={{ 
                    scale: 1.1, 
                    backgroundColor: `${social.color}20`,
                    borderColor: social.color
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <i 
                    className={`${social.icon} text-lg group-hover:text-primary transition-colors duration-300`}
                    style={{ color: social.color }}
                  ></i>
                </motion.a>
              ))}
            </div>
            <p className="text-text-secondary text-sm">
              Let's build something amazing together!
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-glass-border mt-8 pt-8 text-center">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-text-secondary text-sm">
              © {new Date().getFullYear()} Abhinay Kumar. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-text-secondary">
              <motion.span
                className="hover:text-primary cursor-pointer transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Privacy Policy
              </motion.span>
              <motion.span
                className="hover:text-primary cursor-pointer transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                Terms of Service
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
