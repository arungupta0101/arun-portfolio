import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, Star, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const { scrollYProgress } = useScroll();
  const [expandedProject, setExpandedProject] = useState(null);
  
  const photoScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.8]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.08, 0.3, 0.4], [1, 1, 0.5, 0]);

  return (
    <div className="bg-gradient-to-b from-[#0a0a0a] via-[#1a1a2e] to-[#0a0a0a] text-white font-sans">
      {/* ANIMATED BACKGROUND */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/15 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/15 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/10 blur-[150px] rounded-full" />
      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            AG
          </motion.div>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
            <h1 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Arun Gupta
            </h1>
          </motion.div>
          
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Full Stack Developer & Innovator
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Passionate developer crafting cutting-edge solutions with React, Next.js, and Python. 
              Tech Yuva '24 Winner | Building sustainable technology for social impact.
            </p>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <a href="https://github.com" target="_blank" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all transform hover:scale-105">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-lg font-semibold transition-all">
              Let's Connect
            </a>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-16"
          >
            <ChevronDown size={32} className="mx-auto text-cyan-400" />
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative z-20 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                I'm a passionate full-stack developer with a Diploma in Computer Science, currently building innovative solutions that solve real-world problems. With expertise in both frontend and backend technologies, I focus on creating scalable, user-friendly applications.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                As a Tech Yuva '24 winner, I've demonstrated my capability to innovate and execute ambitious projects. I'm particularly interested in sustainability, social impact, and emerging technologies.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, I'm exploring new technologies, contributing to open-source projects, and mentoring aspiring developers.
              </p>
            </div>
            
            <motion.div 
              whileInView={{ x: 0, opacity: 1 }}
              initial={{ x: 50, opacity: 0 }}
              className="space-y-4"
            >
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all">
                <p className="text-2xl font-bold text-blue-400">📍 Location</p>
                <p className="text-gray-300 mt-2">Ramkola, Uttar Pradesh, India</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all">
                <p className="text-2xl font-bold text-cyan-400">🎓 Education</p>
                <p className="text-gray-300 mt-2">Diploma in Computer Science</p>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-emerald-500/50 transition-all">
                <p className="text-2xl font-bold text-emerald-400">🏆 Achievements</p>
                <p className="text-gray-300 mt-2">Tech Yuva '24 Winner | National Conference Speaker</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="relative z-20 py-20 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            className="text-5xl font-black mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent text-center"
          >
            Technical Skills
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skillsData.map((category, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all"
              >
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">{category.icon}</span>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-sm hover:bg-blue-500/40 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="relative z-20 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            className="text-5xl font-black mb-12 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent flex items-center gap-3"
          >
            <Briefcase /> Experience
          </motion.h2>

          <div className="space-y-6">
            {experienceData.map((exp, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                className="p-8 bg-gradient-to-r from-emerald-900/20 to-blue-900/20 rounded-2xl border border-emerald-500/30 hover:border-emerald-500/70 transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-emerald-400">{exp.title}</h3>
                    <p className="text-gray-400">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-white/10 px-3 py-1 rounded-full">{exp.period}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="relative z-20 py-20 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            className="text-5xl font-black mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent text-center"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projectsData.map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-gradient-to-br from-blue-900/40 to-purple-900/40 rounded-2xl border border-blue-500/30 hover:border-blue-400/70 transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform origin-left">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-full hover:bg-blue-500 transition-colors">
                      <ExternalLink size={20}/>
                    </a>
                  )}
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-blue-500/20 border border-blue-500/50 rounded-full text-xs">
                      #{tech}
                    </span>
                  ))}
                </div>
                {project.impact && (
                  <p className="text-emerald-400 text-sm font-semibold">✨ {project.impact}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="relative z-20 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            className="text-5xl font-black mb-12 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent flex items-center gap-3"
          >
            <Award /> Achievements & Certifications
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {achievementsData.map((achievement, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-xl border border-amber-500/30 hover:border-amber-400/70 transition-all"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <h4 className="text-xl font-bold text-amber-400 mb-1">{achievement.title}</h4>
                    <p className="text-gray-300 text-sm">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative z-20 py-20 px-6 bg-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 30 }}
            className="text-5xl font-black mb-12 bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent text-center"
          >
            What People Say
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonialsData.map((testimonial, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-pink-500/50 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-pink-400">{testimonial.author}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="relative z-20 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            className="text-center"
          >
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-xl mx-auto">
              Have a project in mind? Want to discuss ideas? I'd love to hear from you! 
              Let's create something amazing together.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <a href="mailto:arunjacker0101@gmail.com" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-lg font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-105">
                <Mail size={24} /> Send Email
              </a>
              <a href="https://www.linkedin.com/in/arun-gupta-35048220b" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                <Linkedin size={24} /> LinkedIn
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-gray-400 text-gray-400 hover:bg-gray-400/10 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                <Github size={24} /> GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-20 border-t border-white/10 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2026 Arun Gupta. All rights reserved.</p>
          <p>Built with React, Framer Motion & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

// DATA
const skillsData = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: ['React', 'Next.js', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Framer Motion']
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: ['Python', 'Node.js', 'Java', 'Express', 'APIs', 'Databases']
  },
  {
    title: 'Tools & Others',
    icon: '🛠️',
    skills: ['Git', 'Vite', 'REST APIs', 'Tkinter', 'Linux', 'Problem Solving']
  }
];

const experienceData = [
  {
    title: 'Full Stack Developer',
    company: 'Refoodify Project',
    period: '2024 - Present',
    description: 'Leading the development of Refoodify, a sustainable food waste management system. Architecting both frontend (Next.js) and backend systems to connect restaurants with NGOs for food donation.'
  },
  {
    title: 'Tech Innovation Winner',
    company: 'Tech Yuva Competition',
    period: '2024',
    description: 'Won the prestigious Tech Yuva 2024 award for innovative technology solutions, demonstrating excellence in problem-solving and technical implementation.'
  },
  {
    title: 'Speaker & Innovator',
    company: 'National Conference 2025',
    period: '2025',
    description: 'Presented innovative project "Cursor Movement" - controlling UI elements via object motion. Demonstrated cutting-edge computer vision integration with web technologies.'
  }
];

const projectsData = [
  {
    title: 'Refoodify',
    description: 'A comprehensive food waste management system connecting restaurants and food businesses with NGOs for surplus food donation. Real-time expiry tracking and impact metrics.',
    tech: ['Next.js', 'React', 'Sustainability', 'Social Impact'],
    link: 'https://refoodify-blue.vercel.app/',
    impact: '🌱 Reducing food waste & building sustainable communities'
  },
  {
    title: 'Cursor Movement',
    description: 'Innovative project that controls UI elements through object motion detection. Winner at National Conference 2025. Showcasing advanced computer vision integration.',
    tech: ['Python', 'Computer Vision', 'JavaScript', 'AI'],
    impact: '🎯 Featured at National Conference 2025'
  },
  {
    title: 'Secure Trust Bank',
    description: 'Modern banking system with secure transaction management. Implements robust authentication, encryption, and financial data protection protocols.',
    tech: ['Java', 'React', 'Security', 'Database'],
    impact: '🔐 Enterprise-grade security standards'
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio showcasing projects, skills, and achievements. Built with modern web technologies emphasizing responsive design and smooth animations.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    impact: '✨ Smooth animations & modern UI'
  }
];

const achievementsData = [
  {
    icon: '🏆',
    title: 'Tech Yuva 2024 Winner',
    description: 'Recognized for innovative technology solutions and implementation excellence'
  },
  {
    icon: '🎤',
    title: 'National Conference Speaker',
    description: 'Featured speaker at National Conference 2025 for Cursor Movement project'
  },
  {
    icon: '📜',
    title: 'Diploma in Computer Science',
    description: 'Completed comprehensive CS education with focus on practical implementation'
  },
  {
    icon: '⭐',
    title: 'Open Source Enthusiast',
    description: 'Active contributor to open-source projects and developer community'
  },
  {
    icon: '🚀',
    title: 'Full Stack Specialist',
    description: 'Proficient in both frontend and backend development stack'
  },
  {
    icon: '🌍',
    title: 'Social Impact Developer',
    description: 'Passionate about using technology for sustainability and social good'
  }
];

const testimonialsData = [
  {
    text: 'Arun is a brilliant developer with exceptional problem-solving skills. His work on Refoodify shows real passion for social impact.',
    author: 'HOD of Computer Science',
    role: 'Buddha Polytechnic College'
  },
  {
    text: 'Outstanding innovation showcased at the National Conference. Arun demonstrated remarkable technical expertise and presentation skills.',
    author: 'Mr. Rahul Srivastava',
    role: 'Guide of the Project'
  },
  {
    text: 'A dedicated developer who combines technical excellence with a genuine desire to solve real-world problems. Great to work with!',
    author: 'Mrs. Deepshikha Srivastava',
    role: 'Research Coordinator'
  }
];

export default Portfolio;