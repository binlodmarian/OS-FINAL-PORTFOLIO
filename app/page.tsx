'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Facebook, ArrowRight, Github, ExternalLink, MousePointer2 } from 'lucide-react';

/* --- PORTFOLIO WEBSITE ---
   Refactored: Mobile Responsiveness
   - Typography scaling for mobile
   - Flexible image containers
   - Adjusted padding/margins for smaller screens
*/

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const projects = [
    {
      id: 1,
      title: 'FCFS',
      category: 'Web Application',
      description: 'CPU SCHEDULING first come first serve simulator',
      tags: ['Next.js', 'Supabase', 'Tailwind'],
      image: 'images/project3.jpg',
      githubUrl: 'https://github.com/binlodmarian/fcfs-cpu-sched', 
      vercelUrl: 'https://fcfs-cpu-sched.vercel.app/'    
    },
    {
      id: 2, // Fixed: Changed to 2 to be unique
      title: 'React SHOP',
      category: 'Web Application',
      description: 'Web application project to display basic e-commerce system',
      tags: ['Next.js', 'Supabase', 'Tailwind'],
      image: 'images/project1.jpg',
      githubUrl: 'https://github.com/binlodmarian/app-dev-project', 
      vercelUrl: 'https://app-dev-project-cavy.vercel.app/'    
    },
    {
      id: 3, // Fixed: Changed to 3 to be unique
      title: 'Marian Street Foods',
      category: 'Web Application',
      description: 'Basic E-commerce project displaying the street foods via cards',
      tags: ['React', 'Redux', 'Stripe'],
      image: 'images/project2.jpg',
      githubUrl: 'https://github.com/binlodmarian/Prelim-Mastering-Reusable-Components-with-Props', 
      vercelUrl: 'https://prelim-mastering-reusable-component.vercel.app/'    
    }
  ];

  return (
    <div className="min-h-screen bg-[#1a0505] text-[#f4e4d4] font-sans selection:bg-[#801313] selection:text-white overflow-x-hidden">
      {/* Inject Fonts & Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
        
        .font-heading { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Montserrat', sans-serif; }
        
        .text-glow {
          text-shadow: 0 0 20px rgba(244, 228, 212, 0.3);
        }
        
        .glass-panel {
          background: rgba(80, 20, 20, 0.25);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        .hero-text-stroke {
          -webkit-text-stroke: 1px rgba(244, 228, 212, 0.3);
          color: transparent;
        }

        /* Animation for scroll indicator */
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#2a0a0a]/90 backdrop-blur-md py-3 md:py-4 shadow-xl' : 'bg-transparent py-4 md:py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-xl md:text-2xl font-heading font-bold tracking-wider hover:text-red-400 transition-colors z-50 relative">
            MARIAN<span className="text-red-600">.</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="font-body text-sm tracking-widest uppercase hover:text-red-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-[#f4e4d4] z-50 relative focus:outline-none">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`fixed inset-0 bg-[#2a0a0a] z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {navLinks.map((link) => (
            <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="font-heading text-3xl font-bold uppercase tracking-wider hover:text-red-500 transition-colors"
            >
                {link.name}
            </a>
            ))}
        </div>
      </nav>

      {/* --------------------------------------------------
          HOME SECTION
          --------------------------------------------------
      */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-20 pb-12">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-red-900/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-red-800/5 rounded-full blur-[60px] md:blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            {/* Left Content (Text) */}
            <div className="md:col-span-7 flex flex-col space-y-6 order-2 md:order-1 text-center md:text-left">
              <div className="inline-block">
                <span className="py-1 px-3 border border-red-500/30 rounded-full text-[10px] md:text-xs font-bold tracking-[0.2em] text-red-400 uppercase bg-red-900/10 backdrop-blur-sm">
                  Available for Hire
                </span>
              </div>

              <div className="relative">
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-heading font-bold leading-none text-glow">
                  MARIAN
                </h1>
                <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-none hero-text-stroke opacity-60 mt-[-5px] md:mt-[-20px] ml-1">
                  BSIT 3-B
                </h2>
              </div>

              <p className="font-body text-gray-300 text-base md:text-xl max-w-lg mx-auto md:mx-0 leading-relaxed px-4 md:px-0">
                A creative <span className="text-red-400">Web Developer</span> & <span className="text-red-400">UI/UX Designer</span> crafting digital experiences that merge functionality with elegant aesthetics.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4 justify-center md:justify-start">
                <a href="#projects" className="px-8 py-4 bg-red-900 hover:bg-red-800 text-white font-bold tracking-widest uppercase transition-all duration-300 rounded-sm shadow-[0_0_20px_rgba(153,27,27,0.3)] hover:shadow-[0_0_30px_rgba(153,27,27,0.5)] w-full sm:w-auto text-center">
                  View Work
                </a>
                
                <div className="flex items-center gap-4">
                  <div className="h-[1px] w-10 bg-red-500/50 hidden sm:block"></div>
                  <a href="https://www.instagram.com/ghijklmnm/" className="hover:text-red-400 transition-colors p-2"><Instagram size={24} /></a>
                  <a href="https://www.facebook.com/mrnbnld" className="hover:text-red-400 transition-colors p-2"><Facebook size={24} /></a>
                </div>
              </div>
            </div>

            {/* Right Content (Image) */}
            <div className="md:col-span-5 relative order-1 md:order-2 flex justify-center md:justify-end">
              {/* Decorative Frame - Responsive sizing */}
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-[400px] md:h-[500px]">
                {/* Back Offset Border */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6 w-full h-full border-2 border-red-500/30 rounded-sm z-0"></div>
                
                {/* Image Container */}
                <div className="absolute inset-0 bg-[#2a0a0a] overflow-hidden rounded-sm shadow-2xl z-10 group">
                   <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>
                   <img 
                    src="images/profile.jpg" 
                    alt="Marian Profile" 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                   />
                </div>

                {/* Floating Badge (Hidden on very small screens, visible on md+) */}
                <div className="absolute -bottom-6 -left-6 z-20 bg-[#1a0505] p-3 md:p-4 rounded-lg border border-red-900/50 shadow-xl hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 md:w-3 md:h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div>
                      <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-widest">Status</p>
                      <p className="font-heading text-sm md:text-base font-bold text-red-100">Open to Work</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-red-500 to-transparent"></div>
        </div>
      </section>

      {/* --------------------------------------------------
          ABOUT SECTION
          --------------------------------------------------
      */}
      <section id="about" className="py-20 md:py-32 bg-[#1a0505] relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute top-20 left-[-200px] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
            {/* Header */}
            <div className="mb-12 md:mb-20 text-center md:text-left">
                <span className="text-red-500 font-bold tracking-[0.2em] text-xs md:text-sm uppercase mb-2 block">About Me</span>
                <h3 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-[#f4e4d4]">
                  WHO <span className="text-transparent hero-text-stroke">AM I?</span>
                </h3>
            </div>

            <div className="grid md:grid-cols-12 gap-12 md:gap-24">
                {/* Content Side (Left) */}
                <div className="md:col-span-6 space-y-6 md:space-y-8">
                    <p className="font-body text-gray-300 text-base md:text-lg leading-relaxed text-justify md:text-left">
                      Hello! I’m <span className="text-red-400 font-bold">Marian L. Binlod</span>, a Bachelor of Science in Information Technology (BSIT) student based in Cordova, Cebu. I am currently building my foundation in web development and technology.
                    </p>
                    <p className="font-body text-gray-400 text-base md:text-lg leading-relaxed text-justify md:text-left">
                      I love the process of turning ideas into code and am always looking for opportunities to learn new tools and improve my skills. When I’m not studying or debugging code, you can find me unwinding with a good movie or hanging out with my cat, Mario.
                    </p>

                    {/* Stats row */}
                    <div className="flex justify-center md:justify-start gap-8 md:gap-12 pt-6 md:pt-8 border-t border-red-900/30">
                        <div className="text-center md:text-left">
                            <span className="block text-3xl md:text-4xl font-heading font-bold text-white">BSIT</span>
                            <span className="text-[10px] md:text-xs text-red-400 uppercase tracking-widest">Student</span>
                        </div>
                        <div className="text-center md:text-left">
                            <span className="block text-3xl md:text-4xl font-heading font-bold text-white">Cebu</span>
                            <span className="text-[10px] md:text-xs text-red-400 uppercase tracking-widest">Based</span>
                        </div>
                    </div>
                </div>

                {/* Skills Side (Right) */}
                <div className="md:col-span-6">
                    <h4 className="font-heading font-bold text-2xl mb-6 text-red-200 text-center md:text-left">Core Stack</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Skill Cards */}
                      {[
                        "JavaScript",
                        "React / Next.js",
                        "Tailwind CSS",
                        "Node.js"
                      ].map((skill, index) => (
                          <div key={index} className="glass-panel p-5 md:p-6 rounded-lg border-l-2 border-red-500 hover:bg-red-900/20 transition-all hover:-translate-y-1 duration-300 group text-center md:text-left">
                            <h4 className="font-heading font-bold text-red-100 group-hover:text-white transition-colors">{skill}</h4>
                          </div>
                      ))}
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section id="projects" className="py-16 md:py-24 bg-[#120303]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16">
            <div className="w-full md:w-auto text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-heading">SELECTED <br className="hidden md:block"/> <span className="text-red-600">PROJECTS</span></h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest hover:text-red-500 transition-colors mt-6 md:mt-0">
              View All Projects <ArrowRight size={16} />
            </a>
          </div>

          <div className="space-y-16 md:space-y-24">
            
            {projects.map((project, index) => (
              <div key={project.id} className="grid md:grid-cols-12 gap-8 items-center group">
                {/* Image Side - Alternates based on index */}
                <div className={`md:col-span-7 relative overflow-hidden rounded-xl ${index % 2 !== 0 ? 'md:order-2' : ''} order-1`}>
                  <div className="absolute inset-0 bg-red-900/20 group-hover:bg-transparent transition-all duration-500 z-10 pointer-events-none"></div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Content Side */}
                <div className={`md:col-span-5 ${index % 2 !== 0 ? 'md:pr-10 md:order-1' : 'md:pl-10'} order-2 text-center md:text-left`}>
                  <span className="text-red-500 text-xs md:text-sm font-bold tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">{project.title}</h3>
                  <p className="text-gray-400 font-body text-sm md:text-base mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 md:gap-4 mb-6 justify-center md:justify-start">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs border border-white/10">{tag}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 justify-center md:justify-start">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-red-400 hover:text-white transition-colors">
                      <Github size={18} /> GitHub
                    </a>
                    <a href={project.vercelUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-red-400 hover:text-white transition-colors">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Mobile "View All" Link */}
            <div className="flex justify-center md:hidden pt-8">
                <a href="#" className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-red-500 transition-colors">
                  View All Projects <ArrowRight size={16} />
                </a>
            </div>

          </div>
        </div>
      </section>

      {/* Cooperation / Contact */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-t from-[#360909] to-[#120303] relative">
        <div className="container mx-auto px-6">
          <div className="glass-panel rounded-3xl p-6 md:p-16 relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-[80px]"></div>

            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-heading mb-6">COOPERATION</h2>
                <p className="font-body text-gray-300 text-base md:text-lg mb-8 max-w-md mx-auto md:mx-0">
                  Want a unique site from scratch or a redesign of an existing project? 
                  Write to me and I will create a unique site for your business!
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
                  {/* QR Code Mocks */}
                  <div className="bg-white p-3 rounded-lg w-32 h-32 flex flex-col items-center justify-center shadow-lg mx-auto sm:mx-0">
                    <div className="w-20 h-20 bg-gray-900 mb-2 grid grid-cols-4 gap-1 p-1">
                      {/* Fake QR pattern */}
                      {[...Array(16)].map((_,i) => (
                        <div key={i} className={`bg-white ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'} rounded-[1px]`}></div>
                      ))}
                    </div>
                    <span className="text-gray-900 text-[10px] font-bold flex items-center gap-1"><Instagram size={10}/> INSTAGRAM</span>
                  </div>

                  <div className="bg-white p-3 rounded-lg w-32 h-32 flex flex-col items-center justify-center shadow-lg mx-auto sm:mx-0">
                    <div className="w-20 h-20 bg-gray-900 mb-2 grid grid-cols-4 gap-1 p-1">
                      {/* Fake QR pattern */}
                      {[...Array(16)].map((_,i) => (
                        <div key={i} className={`bg-white ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'} rounded-[1px]`}></div>
                      ))}
                    </div>
                    <span className="text-gray-900 text-[10px] font-bold flex items-center gap-1"><Facebook size={10}/> FACEBOOK</span>
                  </div>
                </div>

                <div className="mt-8 flex gap-4 text-xs md:text-sm font-body tracking-widest text-red-300 justify-center md:justify-start">
                  <a href="https://www.instagram.com/ghijklmnm/" className="hover:text-white transition-colors border-b border-red-800 pb-1">INST: MARIAN.UX.UI</a>
                  <a href="https://www.facebook.com/mrnbnld" className="hover:text-white transition-colors border-b border-red-800 pb-1">FB: MARIAN</a>
                </div>
              </div>

              <div className="flex justify-center md:justify-end">
                <div className="relative w-48 h-48 md:w-80 md:h-80 rounded-full border-4 border-red-900/50 p-2 shadow-[0_0_60px_rgba(220,38,38,0.2)]">
                  <img 
                    src="images/profile.jpg" 
                    alt="Contact Portrait" 
                    className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12 text-gray-500 text-xs md:text-sm font-body">
            &copy; 2024 MARIAN. ALL RIGHTS RESERVED.
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;