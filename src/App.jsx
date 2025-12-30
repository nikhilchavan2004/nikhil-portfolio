import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Mail, Phone, Github, Linkedin, ExternalLink, Code, Database, Palette, Server, Award, Users, Calendar, MapPin, Terminal, Zap, Star, ArrowRight, Globe, Cpu } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const heroRef = useRef(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Handle scroll for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: [
      { name: 'React.js', level: 90, icon: '⚛️' },
      { name: 'JavaScript (ES6+)', level: 88, icon: '🟨' },
      { name: 'HTML5/CSS3', level: 92, icon: '🎨' },
      { name: 'Tailwind CSS', level: 85, icon: '💨' },
      { name: 'Redux Toolkit', level: 80, icon: '🔄' }
    ],
    backend: [
      { name: 'Node.js', level: 85, icon: '🟢' },
      { name: 'Express.js', level: 88, icon: '🚀' },
      { name: 'RESTful APIs', level: 90, icon: '🔌' },
      { name: 'Socket.io', level: 75, icon: '⚡' }
    ],
    database: [
      { name: 'MongoDB', level: 85, icon: '🍃' },
      { name: 'MySQL', level: 70, icon: '🐬' }
    ],
    tools: [
      { name: 'Git/GitHub', level: 88, icon: '📁' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Postman', level: 85, icon: '📮' },
      { name: 'Figma', level: 75, icon: '🎨' }
    ]
  };

  const projects = [
    {
      title: 'Finxl Business School Website',
      tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS', 'JWT'],
      period: 'December 2024 – February 2025',
      description: 'Full-stack MBA college platform with comprehensive admission portal, course management, faculty profiles, and placement policy pages featuring mobile-first responsive design.',
      features: [
        '15+ responsive pages with dynamic content management',
        'JWT authentication with role-based authorization for students, faculty, and admins',
        'Interactive UI with horizontal scrollers, FAQ accordion, and real-time form validation',
        'MongoDB schema optimization achieving 40% faster load times'
      ],
      status: 'Completed',
      gradient: 'from-purple-400 to-pink-500',
      metrics: { pages: '15+', improvement: '40%', coverage: '95%' },
      liveLink: 'https://client1-frontend.onrender.com/',
      githubLink: null
    },
    {
      title: 'Real-Time Chat Application',
      tech: ['MERN Stack', 'Socket.io', 'JWT', 'Cloudinary', 'Zustand'],
      period: '2024',
      description: 'Feature-rich real-time chat application with MERN stack and Socket.io, featuring seamless real-time messaging, typing indicators, and image uploads.',
      features: [
        'Real-time messaging with Socket.io and typing indicators',
        'JWT authentication with secure user sessions',
        'Image uploads via Cloudinary with email notifications',
        'API rate limiting and responsive UI with efficient state management'
      ],
      status: 'Completed',
      gradient: 'from-green-400 to-blue-500',
      metrics: { features: '8+', realtime: '100%', responsive: '95%' },
      liveLink: null,
      githubLink: 'https://github.com/nikhilchavan2004/my-chat-app'
    },
    {
      title: 'Zeta Blogs Platform',
      tech: ['MERN Stack', 'Redux Toolkit', 'Google OAuth', 'Multer'],
      period: 'November 2024',
      description: 'Modern blogging platform with Google OAuth authentication, comprehensive CRUD operations, and an intuitive admin dashboard for content management.',
      features: [
        'Google OAuth integration for seamless authentication',
        'CRUD operations with Multer middleware for file uploads',
        'Admin dashboard with Redux Toolkit state management',
        'Role-based access control for enhanced security'
      ],
      status: 'Completed',
      gradient: 'from-blue-400 to-cyan-500',
      metrics: { features: '10+', auth: 'OAuth', admin: 'Yes' },
      liveLink: null,
      githubLink: 'https://github.com/nikhilchavan2004/Blog_website'
    }
  ];

  const experience = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Daostreet',
      location: 'Remote, California USA',
      period: 'July 2025 – September 2025',
      achievements: [
        'Developed "GreenTrace" agricultural platform using MERN stack serving 100+ farmers',
        'Implemented real-time inventory tracking with Socket.io and MongoDB aggregation framework',
        'Built secure RESTful APIs with JWT authentication and role-based access control achieving 95% mobile responsiveness',
        'Collaborated with agile teams using Git, delivering MVP within 3-month timeline'
      ],
      color: 'blue'
    },
    {
      role: 'Full Stack Developer Intern',
      company: 'Pace-Nexus Pvt. Ltd.',
      location: 'Pune, India',
      period: 'December 2024 – February 2025',
      achievements: [
        'Developed Finxl Business School website using MERN stack with 15+ responsive pages',
        'Built Express.js RESTful APIs with MongoDB and JWT authentication achieving 40% performance improvement',
        'Created interactive UI components with React.js and Tailwind CSS including horizontal scrollers, FAQ module, and contact forms',
        'Achieved 95% test coverage with comprehensive testing'
      ],
      color: 'purple'
    }
  ];

  const achievements = [
    { icon: Users, title: 'General Secretary, ACES', desc: 'Leading 350+ Computer Engineering Students' },
    { icon: Award, title: 'Academic Excellence', desc: 'CGPA: 9.09/10 in Computer Engineering' },
    { icon: Code, title: 'Problem Solver', desc: '300+ DSA challenges completed' },
    { icon: Zap, title: 'Hackathon Participant', desc: 'Smart India Hackathon & Newton School 24hr' }
  ];

  const TypingAnimation = ({ texts, className }) => {
    const [currentText, setCurrentText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
      const timeout = setTimeout(() => {
        const fullText = texts[currentIndex % texts.length];
        
        if (isDeleting) {
          setCurrentText(fullText.substring(0, currentText.length - 1));
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1000);
        } else if (isDeleting && currentText === '') {
          setIsDeleting(false);
          setCurrentIndex(prev => prev + 1);
        }
      }, isDeleting ? 50 : 100);

      return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentIndex, texts]);

    return (
      <span className={className}>
        {currentText}
        <span className="animate-pulse">|</span>
      </span>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-xl z-50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                &lt;NC/&gt;
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`relative px-4 py-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                    activeSection === item.toLowerCase() 
                      ? 'text-blue-400 bg-blue-500/10' 
                      : 'hover:text-blue-400 hover:bg-slate-800'
                  }`}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-8 h-8 flex flex-col justify-center items-center">
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 pb-4' : 'max-h-0'}`}>
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, i) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-3 px-4 hover:text-blue-400 hover:bg-slate-800 transition-all duration-200 rounded-lg"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative top-20">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="space-y-8">
            {/* Animated Profile Circle */}
            <div className="relative   mx-auto w-32 h-32 mb-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-spin" style={{ animationDuration: '3s' }}></div>
              <div className="absolute inset-2 rounded-full bg-slate-900 flex items-center justify-center">
                <Terminal className="w-12 h-12 text-blue-400 animate-pulse" />
              </div>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
              <TypingAnimation 
                texts={['Nikhil Chavan']}
                className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              />
            </h1>

            <div className="text-2xl sm:text-3xl lg:text-4xl text-slate-300 mb-8 h-16">
              <TypingAnimation 
                texts={[
                  'Full Stack Developer',
                  'MERN Stack Specialist', 
                  'React.js Expert',
                  'Node.js Developer',
                  'Team Leader'
                ]}
                className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold"
              />
            </div>

            <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Crafting <span className="text-blue-400 font-semibold">scalable web applications</span> with modern technologies. 
              Leading <span className="text-purple-400 font-semibold">350+ students</span> while delivering 
              <span className="text-pink-400 font-semibold"> impactful projects</span> that make a difference.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl mx-auto">
              {[
                { number: '1+', label: 'Years Exp', color: 'blue' },
                { number: '100+', label: 'Farmers Served', color: 'green' },
                { number: '350+', label: 'Students Led', color: 'purple' },
                { number: '300+', label: 'DSA Problems', color: 'pink' }
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:scale-110 transition-all duration-300">
                  <div className="text-2xl font-bold text-blue-400">{stat.number}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-10 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl font-bold text-lg hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="px-10 py-4 border-2 border-slate-400 rounded-xl font-bold text-lg hover:bg-slate-800 hover:border-blue-400 hover:scale-110 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-slate-400" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-400 rounded"></div>
                <p className="text-xl text-slate-300 leading-relaxed pl-8">
                  I'm a <span className="text-blue-400 font-semibold">passionate Full Stack Developer</span> with 
                  1+ year of hands-on experience building production-ready applications. Currently pursuing 
                  Computer Engineering at PVGCOET Pune while maintaining an 
                  <span className="text-purple-400 font-semibold"> exceptional academic record (9.09 CGPA)</span>.
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 rounded"></div>
                <p className="text-xl text-slate-300 leading-relaxed pl-8">
                  As <span className="text-pink-400 font-semibold">General Secretary of ACES</span>, I lead a 
                  vibrant community of 350+ computer engineering students, orchestrating technical events like 
                  Innoverse Hackfest and fostering innovation. I believe in creating solutions that 
                  <span className="text-green-400 font-semibold"> make a real impact</span>.
                </p>
              </div>

              {/* Achievement Cards */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {achievements.map((achievement, i) => (
                  <div key={i} className="group p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-blue-500/50 hover:scale-105 transition-all duration-300">
                    <achievement.icon className="w-8 h-8 text-blue-400 mb-3 group-hover:animate-pulse" />
                    <h4 className="font-bold text-blue-400 mb-1">{achievement.title}</h4>
                    <p className="text-sm text-slate-400">{achievement.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Code Window */}
            <div className="relative">
              <div className="bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="ml-4 text-slate-400 text-sm">~/nikhil-portfolio</div>
                </div>
                <div className="p-6 font-mono text-sm">
                  <div className="text-green-400">$ npm run dev</div>
                  <div className="text-blue-400 mt-2">✓ Local: http://localhost:5173</div>
                  <div className="text-purple-400">✓ Network: use --host to expose</div>
                  <div className="text-slate-400 mt-2">ready in 521ms.</div>
                  <div className="mt-4 text-slate-300">
                    <span className="text-blue-400">const</span> developer = {'{'}
                  </div>
                  <div className="ml-4 text-slate-300">
                    name: <span className="text-green-400">'Nikhil Chavan'</span>,
                  </div>
                  <div className="ml-4 text-slate-300">
                    role: <span className="text-green-400">'Full Stack Developer'</span>,
                  </div>
                  <div className="ml-4 text-slate-300">
                    passion: <span className="text-green-400">'Building Amazing Apps'</span>
                  </div>
                  <div className="text-slate-300">{'}'}</div>
                  <div className="mt-2 text-blue-400 animate-pulse">▊</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-24 px-4 sm:px-6 lg:px-8 bg-slate-800/30 transition-all duration-1000 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Journey
            </span>
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 hidden md:block"></div>
            
            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={index} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full hidden md:block group-hover:scale-150 transition-transform duration-300"></div>
                  
                  <div className="md:ml-20 bg-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                      <div>
                        <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                          {job.role}
                        </h3>
                        <p className="text-xl text-purple-400 font-semibold">{job.company}</p>
                      </div>
                      <div className="text-slate-400 mt-4 lg:mt-0 space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-blue-400" />
                          <span className="font-medium">{job.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-purple-400" />
                          <span className="font-medium">{job.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid gap-4">
                      {job.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group/item">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 group-hover/item:scale-150 transition-transform"></div>
                          <p className="text-slate-300 flex-1">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className={`group relative bg-gradient-to-br ${project.gradient} p-0.5 rounded-2xl hover:scale-105 hover:rotate-1 transition-all duration-500`}>
                <div className="bg-slate-900 rounded-2xl p-8 h-full relative overflow-hidden">
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20"></div>
                  </div>
                  
                  <div className="relative z-10">
                    {/* Project Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === 'Completed' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="text-slate-400">
                        <Code className="w-6 h-6 group-hover:text-blue-400 group-hover:animate-spin transition-all duration-300" />
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1 bg-slate-800/50 text-blue-400 rounded-lg text-sm border border-blue-500/20 hover:border-blue-400/50 hover:scale-110 transition-all duration-200"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="text-slate-400 text-sm mb-4 font-medium">{project.period}</p>
                    <p className="text-slate-300 mb-6 leading-relaxed">{project.description}</p>

                    {/* Project Features */}
                    <div className="space-y-3 mb-6">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3 group/feature">
                          <Star className="w-4 h-4 text-yellow-400 mt-1 group-hover/feature:animate-spin" />
                          <span className="text-slate-400 text-sm leading-relaxed">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {Object.entries(project.metrics).map(([key, value], i) => (
                        <div key={i} className="text-center p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                          <div className="text-lg font-bold text-blue-400">{value}</div>
                          <div className="text-xs text-slate-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Project Links */}
                    <div className="flex gap-3">
                      {project.liveLink && (
                        <a 
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 flex-1 justify-center px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 hover:border-blue-400 rounded-lg text-blue-400 hover:text-blue-300 font-semibold group/btn transition-all duration-300"
                        >
                          <ExternalLink className="w-4 h-4 group-hover/btn:rotate-45 transition-transform" />
                          Live Site
                        </a>
                      )}
                      {project.githubLink && (
                        <a 
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 flex-1 justify-center px-4 py-2 bg-slate-700/30 hover:bg-slate-700/50 border border-slate-600/30 hover:border-slate-500 rounded-lg text-slate-300 hover:text-white font-semibold group/btn transition-all duration-300"
                        >
                          <Github className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-24 px-4 sm:px-6 lg:px-8 bg-slate-800/30 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Arsenal
            </span>
          </h2>
          
          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  {category === 'frontend' && <Palette className="w-8 h-8 text-blue-400" />}
                  {category === 'backend' && <Server className="w-8 h-8 text-purple-400" />}
                  {category === 'database' && <Database className="w-8 h-8 text-green-400" />}
                  {category === 'tools' && <Cpu className="w-8 h-8 text-pink-400" />}
                  <h3 className="text-2xl font-bold capitalize bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {category}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {skillList.map((skill, i) => (
                    <div key={i} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{skill.icon}</span>
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                        </div>
                        <span className="text-blue-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                          style={{ 
                            width: isVisible.skills ? `${skill.level}%` : '0%',
                            transitionDelay: `${categoryIndex * 200 + i * 100}ms`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Coding Languages Showcase */}
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-8 text-slate-300">
              Programming Languages & Tools
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {['C++', 'JavaScript', 'Java', 'Git', 'GitHub', 'VS Code', 'Postman', 'Insomnia', 'Figma'].map((skill, i) => (
                <div 
                  key={i}
                  className="group px-6 py-3 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl border border-slate-600 hover:border-blue-500/50 hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span className="text-slate-300 font-semibold group-hover:text-blue-400 transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              { label: 'Lines of Code', value: '10,000+', icon: Code, color: 'blue' },
              { label: 'Projects Completed', value: '15+', icon: Globe, color: 'purple' },
              { label: 'Hours of Coding', value: '∞', icon: Zap, color: 'pink' }
            ].map((stat, i) => (
              <div key={i} className={`text-center p-8 bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-600/5 rounded-2xl border border-${stat.color}-500/20 hover:scale-110 transition-all duration-300 group`}>
                <stat.icon className={`w-12 h-12 text-${stat.color}-400 mx-auto mb-4 group-hover:animate-bounce`} />
                <div className={`text-4xl font-bold text-${stat.color}-400 mb-2`}>{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Amazing
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-16 max-w-3xl mx-auto leading-relaxed">
            Ready to turn your ideas into reality? I'm passionate about creating 
            <span className="text-blue-400 font-semibold"> innovative solutions</span> that make a difference. 
            Let's collaborate and build the future together!
          </p>
          
          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <a
              href="mailto:nikchavan954@gmail.com"
              className="group relative p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 hover:border-blue-400/50 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-blue-500/20 rounded-xl group-hover:animate-pulse">
                  <Mail className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-left">
                  <div className="text-xl font-bold text-white mb-1">Email Me</div>
                  <div className="text-slate-400 group-hover:text-blue-400 transition-colors">
                    nikchavan954@gmail.com
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            </a>
            
            <a
              href="tel:+917757047262"
              className="group relative p-8 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-2xl border border-green-500/20 hover:border-green-400/50 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-green-500/20 rounded-xl group-hover:animate-pulse">
                  <Phone className="w-8 h-8 text-green-400" />
                </div>
                <div className="text-left">
                  <div className="text-xl font-bold text-white mb-1">Call Me</div>
                  <div className="text-slate-400 group-hover:text-green-400 transition-colors">
                    +91 7757047262
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            </a>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-8">
            <a
              href="https://linkedin.com/in/nikhil-chavan–795798256"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30"
            >
              <Linkedin className="w-6 h-6 group-hover:animate-bounce" />
              <span className="font-semibold">LinkedIn</span>
            </a>
            <a
              href="https://github.com/nikhilchavan2004"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-slate-500/30"
            >
              <Github className="w-6 h-6 group-hover:animate-spin" />
              <span className="font-semibold">GitHub</span>
            </a>
          </div>

          {/* Call to Action */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-blue-500/20">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Ready to Start Your Next Project?
            </h3>
            <p className="text-slate-300 mb-6">
              I'm currently available for freelance work and exciting opportunities. 
              Let's discuss how we can bring your vision to life!
            </p>
            <button 
              onClick={() => window.open('mailto:nikchavan954@gmail.com', '_blank')}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl font-bold hover:scale-110 hover:shadow-xl transition-all duration-300"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900/50 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                &lt;NC/&gt;
              </span>
            </div>
            <p className="text-slate-400 mb-6">
              Crafted with ❤️ using React.js, Tailwind CSS
            </p>
            
            {/* Footer Links */}
            <div className="flex justify-center gap-8 mb-8">
              {[
                { href: 'mailto:nikchavan954@gmail.com', icon: Mail, label: 'Email' },
                { href: 'https://github.com/nikhilchavan2004', icon: Github, label: 'GitHub' },
                { href: 'https://linkedin.com/in/nikhil-chavan–795798256', icon: Linkedin, label: 'LinkedIn' },
              ].map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="group p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-blue-500/50 hover:scale-110 transition-all duration-300"
                >
                  <link.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-slate-700/50 pt-8 text-center">
            <p className="text-slate-500">
              &copy; 2025 Nikhil Chavan. All rights reserved. | 
              <span className="text-blue-400"> Open for opportunities</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transition-all duration-150"
          style={{ 
            width: `${(window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` 
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(147, 51, 234, 0.4); }
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;