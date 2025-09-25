import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'

const Contact = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [formStatus, setFormStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm()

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

  const contactMethods = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'abhinyaay@gmail.com',
      href: 'mailto:abhinyaay@gmail.com',
      color: '#4f8fff'
    },
    {
      icon: 'fab fa-linkedin',
      title: 'LinkedIn',
      value: '/in/abhinyaay',
      href: 'https://linkedin.com/in/abhinyaay',
      color: '#0077b5'
    },
    {
      icon: 'fab fa-github',
      title: 'GitHub',
      value: '/abhinyaay',
      href: 'https://github.com/abhinyaay',
      color: '#181717'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      color: '#10b981'
    }
  ]

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setFormStatus('loading')

    try {
      const response = await fetch('https://formspree.io/f/xdkoqpko', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _replyto: data.email,
          _subject: `Portfolio Contact: ${data.subject}`
        })
      })

      if (response.ok) {
        setFormStatus('success')
        reset()
        setTimeout(() => setFormStatus(''), 8000)
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setFormStatus('error')
      setTimeout(() => setFormStatus(''), 12000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Could add a toast notification here
      console.log('Copied to clipboard:', text)
    })
  }

  return (
    <section id="contact" className="py-20 bg-bg-primary">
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
            Let's Connect
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-6">
                  Get In Touch
                </h3>
                <p className="text-lg text-text-secondary leading-relaxed mb-8">
                  I'm always excited to discuss new opportunities, innovative projects, 
                  or just chat about technology. Feel free to reach out through any of 
                  these channels!
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={index}
                    className="glass-bg rounded-2xl p-4 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
                    whileHover={{ x: 10, scale: 1.02 }}
                    onClick={() => method.href.startsWith('mailto:') || method.href.startsWith('tel:') ? 
                      window.open(method.href) : 
                      method.href.startsWith('http') ? 
                      window.open(method.href, '_blank') : 
                      copyToClipboard(method.value)
                    }
                  >
                    <div className="flex items-center gap-4">
                      <motion.div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${method.color}20` }}
                        whileHover={{ rotate: 5, scale: 1.1 }}
                      >
                        <i 
                          className={`${method.icon} text-xl`}
                          style={{ color: method.color }}
                        ></i>
                      </motion.div>
                      <div>
                        <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                          {method.title}
                        </h4>
                        <p className="text-text-secondary group-hover:text-text-primary transition-colors">
                          {method.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={itemVariants}>
              <div className="glass-bg rounded-2xl p-6 lg:p-8">
                <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      Name *
                    </label>
                    <input
                      {...register('name', { 
                        required: 'Name is required',
                        minLength: { value: 2, message: 'Name must be at least 2 characters' }
                      })}
                      className={`w-full px-4 py-3 bg-glass-bg border rounded-xl text-text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                        errors.name ? 'border-error' : 'border-glass-border focus:border-primary'
                      }`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <motion.p
                        className="text-error text-sm mt-1"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.name.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      Email *
                    </label>
                    <input
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email address'
                        }
                      })}
                      className={`w-full px-4 py-3 bg-glass-bg border rounded-xl text-text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                        errors.email ? 'border-error' : 'border-glass-border focus:border-primary'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <motion.p
                        className="text-error text-sm mt-1"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.email.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      Subject *
                    </label>
                    <input
                      {...register('subject', { 
                        required: 'Subject is required',
                        minLength: { value: 5, message: 'Subject must be at least 5 characters' }
                      })}
                      className={`w-full px-4 py-3 bg-glass-bg border rounded-xl text-text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
                        errors.subject ? 'border-error' : 'border-glass-border focus:border-primary'
                      }`}
                      placeholder="What's this about?"
                    />
                    {errors.subject && (
                      <motion.p
                        className="text-error text-sm mt-1"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.subject.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-text-primary font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      {...register('message', { 
                        required: 'Message is required',
                        minLength: { value: 10, message: 'Message must be at least 10 characters' }
                      })}
                      rows={5}
                      className={`w-full px-4 py-3 bg-glass-bg border rounded-xl text-text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-vertical ${
                        errors.message ? 'border-error' : 'border-glass-border focus:border-primary'
                      }`}
                      placeholder="Tell me about your project or just say hello!"
                    />
                    {errors.message && (
                      <motion.p
                        className="text-error text-sm mt-1"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        {errors.message.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      isSubmitting 
                        ? 'bg-gray-500 cursor-not-allowed' 
                        : 'bg-gradient-1 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1'
                    } text-white`}
                    whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.i
                          className="fas fa-spinner"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane"></i>
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Form Status */}
                {formStatus && (
                  <motion.div
                    className={`mt-4 p-4 rounded-xl text-center font-medium ${
                      formStatus === 'success' 
                        ? 'bg-success/20 text-success border border-success/30' :
                      formStatus === 'error'
                        ? 'bg-error/20 text-error border border-error/30' :
                        'bg-primary/20 text-primary border border-primary/30'
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {formStatus === 'loading' && 'Sending your message...'}
                    {formStatus === 'success' && 'Message sent successfully! I\'ll get back to you soon.'}
                    {formStatus === 'error' && 'Failed to send message. Please try emailing me directly at abhinyaay@gmail.com'}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
