# 🚀 Abhinay Kumar - Modern React Portfolio

A stunning, interactive portfolio website built with React, featuring physics-based animations, interactive skill showcases, and a modern dark theme with glass morphism effects.

![Portfolio Preview](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-4.5.14-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎨 Modern Design
- **Dark Theme** with elegant blue accents (#4f8fff)
- **Glass Morphism** effects with backdrop blur
- **Smooth Animations** powered by Framer Motion
- **Fully Responsive** design for all devices
- **Interactive UI** with hover effects and transitions

### ⚡ Physics-Based Interactions
- **Interactive Skills Universe** - Particle physics simulation showcasing programming languages
- **Electromagnetic Effects** - Featured skills (JavaScript, Python, React.js) with special particle interactions
- **Floating Particles** - Mouse-responsive particle system throughout the site
- **Matter.js Integration** - Realistic physics engine for interactive elements
- **Cursor Trail** - Glowing particle trail following mouse movement

### 🎯 Key Sections
- **Hero Section** - Animated introduction with floating tech icons
- **About Section** - Professional overview with expertise highlights
- **Skills Section** - Interactive skill showcase with:
  - Programming Languages (JavaScript, Python, React.js featured)
  - Frontend Frameworks
  - Backend Development
  - DevOps & Cloud
  - Tools & Technologies
- **Projects Section** - Featured projects with dual view modes (carousel & grid)
- **Contact Section** - Interactive contact form with validation
- **JavaScript/React Showcase** - Live code demonstrations

### 🌟 Featured Technologies
- **JavaScript (95%)** - Featured with special animations
- **React.js (92%)** - Featured with interactive demonstrations
- **Python (95%)** - Featured in programming languages
- **TypeScript, Node.js, AWS, Docker, Kubernetes** and more

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)
*Hero section with animated floating elements and smooth scroll indicators*

### Skills Section
![Skills Section](screenshots/skills.png)
*Interactive physics simulation showcasing programming languages with JavaScript and React.js featured*

### Projects Section
![Projects Section](screenshots/projects.png)
*Dual view mode: Featured carousel and grid layout for all projects*

### Contact Section
![Contact Section](screenshots/contact.png)
*Interactive contact form with real-time validation and fallback options*

## 🛠️ Technologies Used

### Frontend
- **React 18.2.0** - Modern UI library
- **Vite 4.5.14** - Fast build tool and dev server
- **Framer Motion** - Smooth animations and transitions
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form validation and management
- **React Intersection Observer** - Scroll-triggered animations

### Physics & Effects
- **Matter.js** - Physics engine for interactive elements
- **Canvas API** - Custom particle systems and animations
- **Web Animations API** - Performance-optimized animations

### Icons & Assets
- **Font Awesome 6.0** - Icon library
- **Custom SVG Graphics** - Animated logo and geometric shapes

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v7 or higher) or **yarn**

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/abhinyaay/portfolio-v2.git
cd portfolio-v2
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

The portfolio will be available at:
- **Local**: http://localhost:3000
- **Network**: Check terminal for network URL

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
portfolio-v2/
├── public/                 # Static assets
│   ├── favicon.svg
│   └── site.webmanifest
├── src/
│   ├── components/         # React components
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CursorTrail.jsx
│   │   ├── FloatingElements.jsx
│   │   ├── FloatingParticles.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── JavaScriptShowcase.jsx
│   │   ├── Navbar.jsx
│   │   ├── PhysicsBackground.jsx
│   │   ├── PhysicsSkillsAnimation.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   └── index.css       # Global styles and Tailwind
│   ├── App.jsx             # Main application component
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── README.md              # This file
```

## 🎮 Interactive Features

### Physics Simulation
- **Mouse Interaction**: Move your mouse over the skills section to see particles respond
- **Featured Skills**: JavaScript, Python, and React.js have special electromagnetic effects
- **Particle Connections**: Dynamic connections between related skills

### Navigation
- **Smooth Scrolling**: Click navigation links for smooth section transitions
- **Mobile Menu**: Hamburger menu for mobile devices
- **Active States**: Visual indicators for current section

### Animations
- **Scroll Animations**: Elements fade in as you scroll
- **Hover Effects**: Interactive hover states on cards and buttons
- **Loading States**: Smooth transitions and loading indicators

## 🎨 Customization

### Colors
Edit CSS variables in `src/styles/index.css`:

```css
:root {
  --primary-color: #4f8fff;
  --secondary-color: #6366f1;
  --bg-primary: #0f0f0f;
  --text-primary: #ffffff;
  /* ... more variables */
}
```

### Skills
Modify skills in `src/components/Skills.jsx`:

```javascript
const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', level: 95, featured: true },
      // Add more skills...
    ]
  }
]
```

### Projects
Update projects in `src/components/Projects.jsx`:

```javascript
const projects = [
  {
    title: 'Your Project',
    description: 'Project description',
    technologies: ['React', 'Node.js'],
    // ... more project details
  }
]
```

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge

*Note: For best performance and visual effects, use a modern browser with hardware acceleration enabled.*

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors

## 📞 Contact

- **Email**: abhinyaay@gmail.com
- **LinkedIn**: [linkedin.com/in/abhinyaay](https://linkedin.com/in/abhinyaay)
- **GitHub**: [github.com/abhinyaay](https://github.com/abhinyaay)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Matter.js](https://brm.io/matter-js/) - Physics engine
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Font Awesome](https://fontawesome.com/) - Icons
- [Vite](https://vitejs.dev/) - Build tool

---

**Built with ❤️ and React** ⚡

*Showcasing modern web development skills with interactive physics and beautiful animations.*
