import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  Code2,
  Database,
  BrainCircuit,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import "./App.css";

/* CUSTOM CURSOR */

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div
        className="custom-cursor-dot"
        style={{
          left: position.x,
          top: position.y,
        }}
      />

      <div
        className="custom-cursor-ring"
        style={{
          left: position.x,
          top: position.y,
        }}
      />
    </>
  );
}

/* MAIN APP */

function App() {
  const skills = [
    { icon: <Code2 size={16} />, name: "Python Developer" },
    { icon: <Database size={16} />, name: "Data Analyst" },
    { icon: <BrainCircuit size={16} />, name: "AI / ML Enthusiast" },
  ];

  return (
    <main className="portfolio">

      <CustomCursor />

      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#" className="logo">
          AK<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://github.com/akshat142005"
          target="_blank"
          rel="noreferrer"
          className="nav-button"
        >
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-background">
          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>
          <div className="grid-background"></div>
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="hero-greeting">HELLO, I'M</p>

          <h1>
            Akshat
            <br />
            <span>Gupta.</span>
          </h1>

          <div className="hero-role">
            Developer <span>•</span> Data Enthusiast
          </div>

          <p className="hero-description">
            I build intelligent solutions through code and data.
            Passionate about Python, data analytics and AI/ML,
            I enjoy transforming ideas into meaningful digital experiences.
          </p>

          <div className="hero-skills">
            {skills.map((skill, index) => (
              <div className="skill-pill" key={index}>
                {skill.icon}
                {skill.name}
              </div>
            ))}
          </div>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={19} />
            </a>

            <a
              href="/resume.pdf"
              download="Akshat_Gupta_Resume.pdf"
              className="primary-button"
            >
              Download Resume <ArrowUpRight size={19} />
            </a>

            <a
              href="https://github.com/akshat142005"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <Code2 size={19} />
            </a>

          </div>

          <div className="hero-social-text">
            <Sparkles size={15} />
            Turning curiosity into creation.
          </div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-glow">
            <div className="profile-card">
              <img
                src="/images/akshat.jpg"
                alt="Akshat Gupta"
                className="profile-image"
              />
            </div>
          </div>

          <div className="floating-card floating-top">
            <Code2 size={20} />
            <span>Building with Python</span>
          </div>

          <div className="floating-card floating-bottom">
            <BrainCircuit size={21} />
            <span>Exploring AI & Data</span>
          </div>

          <div className="image-decoration">
            <Sparkles size={25} />
          </div>

        </motion.div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown size={19} />
        </a>

      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <div className="about-container">

          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <p className="section-label">01 — INTRODUCTION</p>

            <h2>
              More Than Just
              <br />
              <span>Code.</span>
            </h2>

            <p className="about-description">
              I'm Akshat Gupta, a Computer Science Engineering student
              specializing in Data Science.

              <br /><br />

              I enjoy working with Python, exploring data,
              building practical applications and learning how
              intelligent technologies can solve real-world problems.

              <br /><br />

              My goal is to build a career where programming,
              analytical thinking and creativity come together
              to create meaningful solutions.
            </p>

            <div className="about-tags">
              <span>Problem Solving</span>
              <span>Data Analytics</span>
              <span>Python Development</span>
              <span>Continuous Learning</span>
            </div>

          </motion.div>

          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="about-photo-wrapper">

              <img
                src="/images/akshat-outdoor.jpg"
                alt="Akshat Gupta"
                className="about-photo"
              />

              <div className="about-photo-caption">
                <span>AKSHAT GUPTA</span>
                <p>Developer • Data Enthusiast</p>
              </div>

            </div>

            <div className="about-info-card">

              <span className="info-number">01</span>

              <Code2 size={25} />

              <h3>Education</h3>

              <p>B.Tech – Computer Science Engineering</p>

              <small>Data Science Specialization · 2027</small>

            </div>

            <div className="about-info-card">

              <span className="info-number">02</span>

              <Database size={25} />

              <h3>Interests</h3>

              <p>Python Development & Data Analytics</p>

              <small>AI / ML · SQL · Data Visualization</small>

            </div>

            <div className="about-info-card">

              <span className="info-number">03</span>

              <BrainCircuit size={25} />

              <h3>Mindset</h3>

              <p>Learn. Build. Improve.</p>

              <small>Turning ideas into practical solutions.</small>

            </div>

          </motion.div>

        </div>

      </section>

      {/* PROJECTS SECTION */}

      <section className="projects-section" id="projects">

        <div className="projects-header">

          <p className="section-label">02 — MY WORK</p>

          <h2>
            Projects That <span>Matter.</span>
          </h2>

          <p className="projects-subtitle">
            Turning ideas into practical applications through
            code, data and technology.
          </p>

        </div>

        <div className="projects-grid">

          {/* FINORA AI */}

          <motion.div
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="project-visual finora-visual">

              <div className="project-icon">
                <Database size={42} />
              </div>

              <span className="project-number">PROJECT 01</span>

              <h3>FINORA AI</h3>

              <p>Personal Finance Analytics</p>

            </div>

            <div className="project-content">

              <div className="project-category">
                DATA ANALYTICS
              </div>

              <h3>Finora AI</h3>

              <p>
                A personal finance analytics application that
                transforms bank statement data into meaningful
                financial insights through interactive dashboards.
              </p>

              <div className="project-tech">
                <span>Python</span>
                <span>Streamlit</span>
                <span>MySQL</span>
                <span>Data Analytics</span>
              </div>

              <a
                href="https://github.com/akshat142005"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore Project <ArrowUpRight size={17} />
              </a>

            </div>

          </motion.div>

          {/* YATRAZO */}

          <motion.div
            className="project-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >

            <div className="project-visual yatrazo-visual">

              <div className="project-icon">
                <Code2 size={42} />
              </div>

              <span className="project-number">PROJECT 02</span>

              <h3>YATRAZO</h3>

              <p>Your Journey. Everything Delivered.</p>

            </div>

            <div className="project-content">

              <div className="project-category">
                FULL STACK DEVELOPMENT
              </div>

              <h3>YATRAZO</h3>

              <p>
                A train food ordering and management platform
                that connects passengers with pantry services.
                Includes customer, admin and pantry dashboards,
                order management and live order tracking.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>FastAPI</span>
                <span>Python</span>
                <span>MySQL</span>
              </div>

              <a
                href="https://github.com/akshat142005"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                Explore Project <ArrowUpRight size={17} />
              </a>

            </div>

          </motion.div>

        </div>

      </section>

      {/* SKILLS SECTION */}

      <section className="skills-section" id="skills">

        <div className="skills-header">

          <p className="section-label">03 — MY EXPERTISE</p>

          <h2>
            My Technical <span>Toolkit.</span>
          </h2>

          <p>
            Technologies and tools I use to transform ideas
            into practical solutions.
          </p>

        </div>

        <div className="skills-grid">

          {[
            {
              title: "Programming",
              icon: <Code2 size={28} />,
              skills: ["Python", "Java", "SQL"],
            },
            {
              title: "Web Development",
              icon: <Code2 size={28} />,
              skills: ["React", "FastAPI", "Streamlit", "HTML & CSS"],
            },
            {
              title: "Data Analytics",
              icon: <Database size={28} />,
              skills: ["Power BI", "Pandas", "NumPy", "Data Visualization"],
            },
            {
              title: "Database",
              icon: <Database size={28} />,
              skills: ["MySQL", "SQL", "Database Management"],
            },
            {
              title: "AI & Machine Learning",
              icon: <BrainCircuit size={28} />,
              skills: ["Machine Learning", "Scikit-learn", "Generative AI"],
            },
            {
              title: "Tools & Platforms",
              icon: <Sparkles size={28} />,
              skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
            },
          ].map((category, index) => (

            <motion.div
              className="technical-card"
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >

              <div className="technical-icon">
                {category.icon}
              </div>

              <h3>{category.title}</h3>

              <div className="technical-tags">

                {category.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">

        <div className="contact-container">

          <p className="section-label">04 — GET IN TOUCH</p>

          <h2>
            Let's Build Something
            <br />
            <span>Great Together.</span>
          </h2>

          <p className="contact-description">
            Have an opportunity, project idea or just want to connect?
            I'd love to hear from you.
          </p>

          <div className="contact-links">

            <a
              href="mailto:akshatgupta1475@gmail.com"
              className="contact-card"
            >
              <span>Email</span>
              <p>akshatgupta1475@gmail.com</p>
              <ArrowUpRight size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/akshat-gupta1405"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span>LinkedIn</span>
              <p>Connect professionally</p>
              <ArrowUpRight size={20} />
            </a>

            <a
              href="https://github.com/akshat142005"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span>GitHub</span>
              <p>Explore my repositories</p>
              <ArrowUpRight size={20} />
            </a>

          </div>

          {/* FOOTER */}

          <div className="contact-footer">

            <div className="footer-top">

              <a href="#" className="footer-logo">
                AK<span>.</span>
              </a>

              <p>
                Building ideas into reality, one line at a time.
              </p>

              <div className="footer-socials">

                <a
                  href="https://github.com/akshat142005"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/akshat-gupta1405"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>

                <a href="mailto:akshatgupta1475@gmail.com">
                  Email
                </a>

              </div>

            </div>

            <div className="footer-bottom">
              <span>
                © 2026 Akshat Gupta. All rights reserved.
              </span>

              <span>
                Designed & Built with Ak
              </span>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default App;