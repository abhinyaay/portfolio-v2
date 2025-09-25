import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const JavaScriptShowcase = () => {
  const [currentDemo, setCurrentDemo] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const demos = [
    {
      title: 'JavaScript ES6+ Features',
      description: 'Modern JavaScript syntax and features',
      code: `// Destructuring & Spread Operator
const user = { name: 'Abhinay', skills: ['JS', 'React'] };
const { name, ...rest } = user;
const newSkills = [...rest.skills, 'Node.js'];

// Arrow Functions & Template Literals
const greet = (name) => \`Hello, \${name}!\`;

// Async/Await
const fetchData = async () => {
  try {
    const response = await fetch('/api/data');
    return await response.json();
  } catch (error) {
    console.error('Error:', error);
  }
};`,
      language: 'javascript'
    },
    {
      title: 'React Hooks & State Management',
      description: 'Modern React patterns with hooks',
      code: `// Custom Hook Example
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => 
    setCount(prev => prev + 1), []);
  
  const decrement = useCallback(() => 
    setCount(prev => prev - 1), []);
  
  return { count, increment, decrement };
}

// Component using the hook
function Counter() {
  const { count, increment, decrement } = useCounter(0);
  
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}`,
      language: 'jsx'
    },
    {
      title: 'Advanced React Patterns',
      description: 'Context API, HOCs, and Render Props',
      code: `// Context API Pattern
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom Hook for Theme
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};`,
      language: 'jsx'
    }
  ]

  const [displayedCode, setDisplayedCode] = useState('')
  const [currentLine, setCurrentLine] = useState(0)

  useEffect(() => {
    if (isRunning) {
      const code = demos[currentDemo].code
      const lines = code.split('\n')
      let lineIndex = 0
      
      const typeWriter = () => {
        if (lineIndex < lines.length) {
          setDisplayedCode(prev => prev + lines[lineIndex] + '\n')
          setCurrentLine(lineIndex)
          lineIndex++
          setTimeout(typeWriter, 150)
        } else {
          setIsRunning(false)
        }
      }
      
      setDisplayedCode('')
      setCurrentLine(0)
      typeWriter()
    }
  }, [currentDemo, isRunning])

  const startDemo = () => {
    setIsRunning(true)
  }

  const nextDemo = () => {
    setCurrentDemo((prev) => (prev + 1) % demos.length)
  }

  const prevDemo = () => {
    setCurrentDemo((prev) => (prev - 1 + demos.length) % demos.length)
  }

  return (
    <div className="glass-bg rounded-2xl p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <motion.div
          className="flex items-center justify-center gap-4 mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="w-16 h-16 bg-gradient-1 rounded-2xl flex items-center justify-center"
            whileHover={{ rotate: 5, scale: 1.1 }}
          >
            <i className="fab fa-js-square text-3xl text-white"></i>
          </motion.div>
          <motion.div
            className="w-16 h-16 bg-gradient-2 rounded-2xl flex items-center justify-center"
            whileHover={{ rotate: -5, scale: 1.1 }}
          >
            <i className="fab fa-react text-3xl text-white"></i>
          </motion.div>
        </motion.div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">
          JavaScript & React.js Showcase
        </h3>
        <p className="text-text-secondary">
          Interactive code demonstrations of modern JavaScript and React patterns
        </p>
      </div>

      {/* Demo Navigation */}
      <div className="flex justify-center gap-4 mb-6">
        <motion.button
          onClick={prevDemo}
          className="p-2 glass-bg rounded-lg hover:border-primary/50 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-chevron-left text-primary"></i>
        </motion.button>
        
        <div className="flex gap-2">
          {demos.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentDemo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentDemo ? 'bg-primary' : 'bg-glass-border'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        <motion.button
          onClick={nextDemo}
          className="p-2 glass-bg rounded-lg hover:border-primary/50 transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-chevron-right text-primary"></i>
        </motion.button>
      </div>

      {/* Current Demo */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentDemo}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="mb-6">
            <h4 className="text-xl font-bold text-text-primary mb-2">
              {demos[currentDemo].title}
            </h4>
            <p className="text-text-secondary">
              {demos[currentDemo].description}
            </p>
          </div>

          {/* Code Display */}
          <div className="bg-black/50 rounded-xl p-4 mb-6 font-mono text-sm overflow-x-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-text-secondary text-xs">
                {demos[currentDemo].language}
              </span>
            </div>
            
            <pre className="text-text-primary leading-relaxed min-h-[300px]">
              <code>
                {isRunning ? displayedCode : demos[currentDemo].code}
                {isRunning && (
                  <motion.span
                    className="bg-primary text-primary"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    |
                  </motion.span>
                )}
              </code>
            </pre>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <motion.button
              onClick={startDemo}
              disabled={isRunning}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                isRunning 
                  ? 'bg-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-1 hover:shadow-lg hover:shadow-primary/30'
              } text-white`}
              whileHover={!isRunning ? { scale: 1.05 } : {}}
              whileTap={!isRunning ? { scale: 0.95 } : {}}
            >
              {isRunning ? (
                <>
                  <motion.i
                    className="fas fa-spinner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  Running...
                </>
              ) : (
                <>
                  <i className="fas fa-play"></i>
                  Run Demo
                </>
              )}
            </motion.button>

            <motion.button
              onClick={() => {
                setDisplayedCode(demos[currentDemo].code)
                setIsRunning(false)
              }}
              className="px-6 py-3 bg-transparent text-primary border-2 border-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-code"></i>
              Show Full Code
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Skills Highlight */}
      <div className="mt-8 p-4 bg-gradient-1/10 rounded-xl border border-primary/20">
        <div className="text-center">
          <h5 className="text-lg font-semibold text-primary mb-2">
            Technologies Featured
          </h5>
          <div className="flex justify-center gap-4 flex-wrap">
            {['ES6+', 'React Hooks', 'Context API', 'Async/Await', 'Custom Hooks', 'JSX'].map((tech, index) => (
              <motion.span
                key={index}
                className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-sm font-medium"
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(79, 143, 255, 0.3)' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default JavaScriptShowcase
