import React, { useState, useEffect } from 'react';
import { portfolioData } from '../mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Code, 
  Database, 
  Server, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  TrendingUp,
  ChevronDown,
  Rocket
} from 'lucide-react';
import SpaceGame from '../components/SpaceGame';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Detect which section is in view
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact', 'game'];
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f10] text-white">
      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-[#0f0f10]/95 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'
      }`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-cyan-400">BA.dev</div>
            <div className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('about')} 
                className={`hover:text-cyan-400 transition-colors relative ${
                  activeSection === 'about' ? 'text-cyan-400' : ''
                }`}
              >
                Sobre Mí
                {activeSection === 'about' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
              <button 
                onClick={() => scrollToSection('experience')} 
                className={`hover:text-cyan-400 transition-colors relative ${
                  activeSection === 'experience' ? 'text-cyan-400' : ''
                }`}
              >
                Experiencia
                {activeSection === 'experience' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
              <button 
                onClick={() => scrollToSection('projects')} 
                className={`hover:text-cyan-400 transition-colors relative ${
                  activeSection === 'projects' ? 'text-cyan-400' : ''
                }`}
              >
                Proyectos
                {activeSection === 'projects' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
              <button 
                onClick={() => scrollToSection('skills')} 
                className={`hover:text-cyan-400 transition-colors relative ${
                  activeSection === 'skills' ? 'text-cyan-400' : ''
                }`}
              >
                Habilidades
                {activeSection === 'skills' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className={`hover:text-cyan-400 transition-colors relative ${
                  activeSection === 'contact' ? 'text-cyan-400' : ''
                }`}
              >
                Contacto
                {activeSection === 'contact' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
              <button 
                onClick={() => scrollToSection('game')} 
                className={`hover:text-cyan-400 transition-colors flex items-center gap-1 relative ${
                  activeSection === 'game' ? 'text-cyan-400' : ''
                }`}
              >
                <Rocket className="w-4 h-4" /> Juego
                {activeSection === 'game' && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-blue-900/20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block">
                <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50 mb-4">Full Stack Developer</Badge>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                {portfolioData.personal.name.split(' ')[0]}
                <br />
                <span className="text-cyan-400">{portfolioData.personal.name.split(' ')[2]}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300">{portfolioData.personal.title}</p>
              <p className="text-lg text-gray-400">{portfolioData.personal.subtitle}</p>
              <div className="flex gap-4 pt-4">
                <Button onClick={() => scrollToSection('projects')} className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                  Ver Proyectos
                </Button>
                <Button onClick={() => scrollToSection('contact')} variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
                  Contactar
                </Button>
              </div>
              <div className="flex gap-4 pt-4">
                <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
                <img 
                  src={portfolioData.personal.photo} 
                  alt={portfolioData.personal.name}
                  className="relative w-full h-full object-cover rounded-full border-4 border-cyan-500/50 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#1a1c1b]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Sobre <span className="text-cyan-400">Mí</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-[#0f0f10] border-gray-800">
              <CardContent className="p-8">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  {portfolioData.profile.summary}
                </p>
                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  {portfolioData.profile.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <TrendingUp className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#0f0f10] border-gray-800 mt-6">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-6 h-6 text-cyan-400" />
                  <h3 className="text-2xl font-bold">Educación</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-xl text-cyan-400">{portfolioData.education.degree}</p>
                  <p className="text-gray-300">{portfolioData.education.institution}</p>
                  <p className="text-gray-400">{portfolioData.education.period}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Experiencia <span className="text-cyan-400">Profesional</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {portfolioData.experience.map((exp, index) => (
              <Card key={exp.id} className="bg-[#1a1c1b] border-gray-800 hover:border-cyan-500/50 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-cyan-500/10 rounded-lg">
                        <Briefcase className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl mb-2">{exp.position}</CardTitle>
                        <CardDescription className="text-lg text-cyan-400">{exp.company}</CardDescription>
                        <p className="text-gray-400 mt-1">{exp.period}</p>
                      </div>
                    </div>
                    {exp.featured && (
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">Destacado</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <span className="text-cyan-400 mt-1">▸</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Continued in next file part */}
      <section id="projects" className="py-20 bg-[#1a1c1b]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Proyectos <span className="text-cyan-400">Destacados</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {portfolioData.projects.map((project) => (
              <Card key={project.id} className="bg-[#0f0f10] border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-xl">{project.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-400">{project.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="space-y-3 mb-4">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-cyan-400">✓</span>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="border-cyan-500/30 text-cyan-400">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Part 1 */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Habilidades <span className="text-cyan-400">Técnicas</span>
          </h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            {/* Backend Skills */}
            <Card className="bg-[#1a1c1b] border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Server className="w-6 h-6 text-cyan-400" />
                  <CardTitle>Backend</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.skills.backend.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-sm text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div 
                          className="bg-cyan-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Frontend Skills */}
            <Card className="bg-[#1a1c1b] border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Code className="w-6 h-6 text-cyan-400" />
                  <CardTitle>Frontend</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.skills.frontend.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-sm text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div 
                          className="bg-cyan-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tools Skills */}
            <Card className="bg-[#1a1c1b] border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Database className="w-6 h-6 text-cyan-400" />
                  <CardTitle>Herramientas</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.skills.tools.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-sm text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div 
                          className="bg-cyan-500 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <div className="max-w-4xl mx-auto mt-16">
            <h3 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3">
              <Award className="w-8 h-8 text-cyan-400" />
              Certificaciones
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {portfolioData.certifications.map((cert, index) => (
                <Card key={index} className="bg-[#1a1c1b] border-gray-800 hover:border-cyan-500/50 transition-colors">
                  <CardContent className="p-6 flex items-start gap-4">
                    <Award className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-200 mb-1">{cert.name}</h4>
                      <p className="text-sm text-gray-400">{cert.issuer}</p>
                      <p className="text-sm text-cyan-400 mt-1">{cert.year}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#1a1c1b]">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Contáctame
          </h2>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-[#0f0f10] border-gray-800">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <Mail className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">Email</p>
                        <a href={`mailto:${portfolioData.personal.email}`} className="text-cyan-400 hover:underline">
                          {portfolioData.personal.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <Phone className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">Teléfono</p>
                        <p className="text-gray-200">{portfolioData.personal.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <MapPin className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">Ubicación</p>
                        <p className="text-gray-200">{portfolioData.personal.location}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <Linkedin className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">LinkedIn</p>
                        <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
                          Ver perfil <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <Github className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">GitHub</p>
                        <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
                          Ver repositorios <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-lg border border-cyan-500/20">
                      <ExternalLink className="w-6 h-6 text-cyan-400" />
                      <div>
                        <p className="text-sm text-gray-400">Portfolio Anterior</p>
                        <a href={portfolioData.personal.portfolio} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1">
                          Ver sitio <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Space Game Section */}
      <section id="game" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center flex items-center justify-center gap-3">
            <Rocket className="w-10 h-10 text-cyan-400" />
            Mini Juego: <span className="text-cyan-400">Space Shooter</span>
          </h2>
          <p className="text-center text-gray-400 mb-8">Usa las flechas ← → para moverte y ESPACIO para disparar</p>
          <SpaceGame />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0b] border-t border-gray-800 py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2024 {portfolioData.personal.name}. Todos los derechos reservados.
            </div>
            <div className="flex gap-6">
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={`mailto:${portfolioData.personal.email}`} className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
