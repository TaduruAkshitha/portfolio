import React, { useState, useEffect, useRef } from 'react';
import {
  Sun, Moon, Menu, X,
  Code2, Database, LayoutTemplate, Terminal, ExternalLink,
  ChevronRight, Award, BookOpen, Download
} from 'lucide-react'

// --- ANIMATION COMPONENT ---
const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (isVisible) return 'translate(0, 0)';
    switch (direction) {
      case 'up': return 'translateY(40px)';
      case 'left': return 'translateX(-40px)';
      case 'right': return 'translateX(40px)';
      default: return 'translateY(40px)';
    }
  };

  const style = {
    opacity: isVisible ? 1 : 0,
    transform: getTransform(),
    transition: `all 1000ms ease-out ${delay}ms`,
  };

  return <div ref={ref} style={style}>{children}</div>;
};

// --- MAIN APPLICATION ---
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projects, setProjects] = useState([]);

  // Fallback Data
  const fallbackProjects = [
    {
      _id: "1",
      title: "StanBySell — Student Marketplace",
      description: "A mobile app that allows students to buy and sell items within their community.",
      features: ["Item upload with images", "Real-time listings", "In-app chat", "User-friendly UI"],
      techStack: ["Flutter", "Firebase", "Cloudinary"],
      role: "Designed UI and implemented real-time database integration."
    },
    {
      _id: "2",
      title: "Artisan Marketplace — AI Platform",
      description: "A platform promoting local artisans using AI-generated storytelling.",
      features: ["AI product stories", "Multi-language translation", "Eco-impact metrics"],
      techStack: ["Flutter", "Gemini API"],
      role: "Integrated AI features and worked on storytelling modules."
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const fetchProjects = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/projects');
        if (res.ok) {
          const data = await res.json();
          setProjects(data.length > 0 ? data : fallbackProjects);
        } else {
          setProjects(fallbackProjects);
        }
      } catch (err) {
        setProjects(fallbackProjects);
      }
    };

    fetchProjects();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);

  // --- COLOR PALETTE VARIABLES ---
  const colors = {
  olive: '#7F8F66',        // slightly brighter
  oliveLight: '#AFC49B',   // brighter accent
  beige: '#F2EBDD',        // lighter beige
  offWhite: '#FCFBF8',
  darkBg: '#1B1D1A',
  darkCard: '#262A26',
  textDark: '#2C302E',
  textLight: '#FAF9F6',
  borderLight: '#E8E2D6',
  borderDark: '#3A3F38'
};

  // --- DYNAMIC STYLES ---
  const styles = {
    container: {
      backgroundColor: darkMode ? colors.darkBg : colors.offWhite,
      color: darkMode ? colors.beige : colors.textDark,
      fontFamily: "'Inter', system-ui, sans-serif",
      transition: 'background-color 0.5s ease',
      minHeight: '100vh',
    },
    nav: {
      position: 'fixed',
      width: '100%',
      zIndex: 1000,
      padding: scrolled ? '15px 0' : '25px 0',
      backgroundColor: scrolled ? (darkMode ? colors.darkCard : '#FFF') : 'transparent',
      boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
      transition: 'all 0.3s ease'
    },
    section: {
      padding: '80px 20px',
      maxWidth: '1100px',
      margin: '0 auto'
    },
    buttonPrimary: {
      backgroundColor: darkMode ? colors.oliveLight : colors.olive,
      color: '#FFF',
      padding: '12px 30px',
      borderRadius: '50px',
      border: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-block'
    },
    card: {
      backgroundColor: darkMode ? colors.darkCard : '#FFF',
      border: `1px solid ${darkMode ? colors.borderDark : colors.borderLight}`,
      borderRadius: '24px',
      padding: '30px',
      transition: 'transform 0.3s ease'
    }
  };

  return (
    <div style={styles.container}>
      {/* Global CSS for resets and animations */}
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .blob { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; background: ${colors.beige}; opacity: 0.4; filter: blur(40px); position: absolute; z-index: -1; }
        .nav-link { color: inherit; text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.3s; }
        .nav-link:hover { color: ${colors.olive}; }
        .grid-skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
        .project-item { display: flex; flex-direction: column; gap: 40px; margin-bottom: 80px; }
        @media (min-width: 768px) { .project-item { flex-direction: row; } .project-item.reverse { flex-direction: row-reverse; } }
        .skill-tag { background: ${darkMode ? '#2A2E28' : '#EBE4D8'}; padding: 5px 12px; border-radius: 20px; font-size: 12px; margin-right: 8px; margin-bottom: 8px; display: inline-block; }
      `}</style>

      {/* --- NAVBAR --- */}
      <nav style={styles.nav}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '22px', fontWeight: 'bold', color: colors.olive }}>
            TA<span style={{ color: darkMode ? '#FFF' : '#000' }}>.</span>
          </div>
          
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }} className="desktop-only">
            {['About', 'Skills', 'Projects', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
            <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO --- */}
      <header id="home" style={{ ...styles.section, paddingTop: '180px', position: 'relative' }}>
        <div className="blob" style={{ width: '400px', height: '400px', top: '50px', right: '-100px' }}></div>
        <FadeIn>
          <div style={{ backgroundColor: darkMode ? '#2A2E28' : '#EBE4D8', color: colors.olive, padding: '5px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'inline-block', marginBottom: '20px' }}>
            CLASS OF 2028
          </div>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 72px)', fontWeight: '800', lineHeight: '1.1', marginBottom: '20px' }}>
            Hi, I'm <span style={{ color: colors.olive }}>Akshitha</span><br/> Taduru.
          </h1>
          <p style={{ fontSize: '20px', color: darkMode ? '#A3A79E' : '#5A6057', maxWidth: '600px', lineHeight: '1.6', marginBottom: '40px' }}>
            CSE Student | Aspiring Full-Stack Developer. Quick learner passionate about building real-world applications and AI-driven solutions.
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <a href="#projects" style={styles.buttonPrimary}>View Projects</a>
            <a href="#contact" style={{ ...styles.buttonPrimary, backgroundColor: 'transparent', border: `1px solid ${colors.olive}`, color: colors.olive }}>Contact Me</a>
          </div>
        </FadeIn>
      </header>
      <div style={{ marginTop: 25, display: "flex", gap: "15px", flexWrap: "wrap",justifyContent: "center" }}>
  
  <a href="https://www.linkedin.com/in/akshitha-taduru-5544443b7" target="_blank"
    style={{ color: colors.olive, textDecoration: "none", fontWeight: "600" }}>
    LinkedIn
  </a>

  <a href="https://github.com/TaduruAkshitha" target="_blank"
    style={{ color: colors.olive, textDecoration: "none", fontWeight: "600" }}>
    GitHub
  </a>

  <a href="mailto:akshithataduru@gmail.com"
    style={{ color: colors.olive, textDecoration: "none", fontWeight: "600" }}>
    Email
  </a>

</div>

      {/* --- SKILLS --- */}
      <section id="skills" style={styles.section}>
        <FadeIn>
          <h2 style={{ fontSize: '32px', marginBottom: '40px', textAlign: 'center' }}>Technical Expertise</h2>
          <div className="grid-skills">
            {[
              { title: "Languages", skills: ["Java", "JavaScript", "HTML/CSS"] },
              { title: "Frameworks", skills: ["React.js", "Node.js", "MERN Stack"] },
              { title: "Databases", skills: ["MySQL", "NoSQL (Basic)"] },
              { title: "Tools", skills: ["Git", "VS Code", "Figma"] }
            ].map((cat, i) => (
              <div key={i} style={styles.card}>
                <h3 style={{ marginBottom: '15px', color: colors.olive }}>{cat.title}</h3>
                <ul style={{ listStyle: 'none' }}>
                  {cat.skills.map((s, j) => <li key={j} style={{ marginBottom: '8px', opacity: 0.8 }}>• {s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* --- PROJECTS --- */}
      <section id="projects" style={{ ...styles.section, backgroundColor: darkMode ? '#151714' : '#F7F4F0', maxWidth: 'none' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <FadeIn>
            <h2 style={{ fontSize: '32px', marginBottom: '60px' }}>Featured Projects</h2>
          </FadeIn>
          
          {projects.map((project, idx) => (
            <FadeIn key={idx} delay={200}>
              <div className={`project-item ${idx % 2 !== 0 ? 'reverse' : ''}`}>
                <div style={{ flex: 1, backgroundColor: colors.beige, borderRadius: '24px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <div style={{ fontSize: 60, opacity: 0.25 }}></div>
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>{project.title}</h3>
                  <p style={{ lineHeight: '1.6', marginBottom: '20px', opacity: 0.8 }}>{project.description}</p>
                  <div style={{ marginBottom: '20px' }}>
                    {project.techStack.map((tech, t) => <span key={t} className="skill-tag">{tech}</span>)}
                  </div>
                  <div style={{ paddingLeft: '15px', borderLeft: `2px solid ${colors.olive}`, fontStyle: 'italic', fontSize: '14px' }}>
                    {project.role}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

           {/* --- CONTACT --- */}
      <section id="contact" style={styles.section}>
        <FadeIn>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '42px', marginBottom: '20px' }}>
              Let's connect.
            </h2>
            <p>Feel free to reach out anytime </p>
          </div>

          <div
            style={{
              ...styles.card,
              maxWidth: '600px',
              margin: '0 auto',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}
          >
            {/* EMAIL */}
            <div>
               Email:{" "}
              <a
                href="mailto:akshithataduru@gmail.com"
                style={{ color: colors.olive, fontWeight: 600 }}
              >
                akshithataduru@gmail.com
              </a>
            </div>

            {/* LINKEDIN */}
            <div>
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/akshitha-taduru-5544443b7"
                target="_blank"
                rel="noreferrer"
                style={{ color: colors.olive, fontWeight: 600 }}
              >
                View Profile
              </a>
            </div>

            {/* GITHUB */}
            <div>
              GitHub:{" "}
              <a
                href="https://github.com/TaduruAkshitha"
                target="_blank"
                rel="noreferrer"
                style={{ color: colors.olive, fontWeight: 600 }}
              >
                View Projects
              </a>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* --- FOOTER --- */}
      <footer
        style={{
          padding: '40px 20px',
          textAlign: 'center',
          borderTop: `1px solid ${
            darkMode ? colors.borderDark : colors.borderLight
          }`,
          opacity: 0.6,
          fontSize: '14px'
        }}
      >
        © {new Date().getFullYear()} Taduru Akshitha. Built with React & Pure CSS.
      </footer>
    </div>
  );
}

