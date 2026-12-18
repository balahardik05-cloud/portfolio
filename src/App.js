import React, { useState } from "react";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");

  const skills = [
    "Python",
    "Django",
    "React JS",
    "JavaScript",
    "HTML5",
    "CSS3",
    "MySQL",
    "Git & GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "eKart",
      category: "React JS",
      description: "An e-commerce web application built using React JS.",
      tech: ["React JS", "JavaScript", "CSS"],
    },
    {
      number: "02",
      title: "Color Theme Switcher",
      category: "React JS",
      description: "A web application to switch between different themes.",
      tech: ["React JS", "CSS"],
    },
    {
      number: "03",
      title: "Counter History",
      category: "React JS",
      description: "A counter application with history tracking.",
      tech: ["React JS", "JavaScript"],
    },
    {
      number: "04",
      title: "To-Do List App",
      category: "React JS",
      description: "A task management application.",
      tech: ["React JS", "CSS", "JavaScript"],
    },
    {
      number: "05",
      title: "Attendance Dashboard",
      category: "HTML & CSS",
      description: "An attendance dashboard user interface.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "06",
      title: "Chat Login",
      category: "HTML & CSS",
      description: "A modern chat login page design.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "07",
      title: "Google Form",
      category: "HTML & CSS",
      description: "A Google Forms inspired web form.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "08",
      title: "Login Form",
      category: "HTML & CSS",
      description: "A responsive login form design.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "09",
      title: "Netflix UI Clone",
      category: "HTML & CSS",
      description: "A Netflix inspired streaming website interface.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "10",
      title: "Age Calculator",
      category: "JavaScript",
      description: "Calculate age using date of birth.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "11",
      title: "Pomodoro Timer",
      category: "JavaScript",
      description: "A productivity timer for focused work sessions.",
      tech: ["JavaScript", "HTML", "CSS"],
    },
    {
      number: "12",
      title: "Python Web Application",
      category: "Python",
      description: "A web application developed using Python.",
      tech: ["Python"],
    },
  ];

  const categories = [
    "All",
    "React JS",
    "HTML & CSS",
    "JavaScript",
    "Python",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Bala<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Hire Me
        </a>
      </nav>

      {/* HOME */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Balasubramani D.</span>
          </h1>

          <h2>
            Python Full Stack <span>Developer</span>
          </h2>

          <p className="hero-description">
            I am a passionate developer interested in building
            modern, responsive and user-friendly web applications.
            I love learning new technologies and solving problems
            through programming.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗️
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/balahardik05-cloud"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗️
            </a>

            <a href="mailto:balahardik05@gmail.com">
              Email ↗️
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <div className="profile-initials">BD</div>
          </div>

          <div className="floating-card">
            <span className="online-dot"></span>
            Developer Portfolio
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <p className="section-label">GET TO KNOW ME</p>

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">
          <div className="about-icon">{"</>"}</div>

          <div>
            <h3>Python Full Stack Developer</h3>

            <p>
              Hello! I'm Balasubramani D., a B.Sc. Artificial
              Intelligence graduate and currently pursuing MCA
              through Distance Education.

              I have learned Python, Django, React JS, MySQL,
              HTML, CSS and JavaScript.

              My goal is to become a skilled Software Engineer
              and build useful real-world applications.
            </p>

            <div className="about-details">
              <p><strong>Name:</strong> Balasubramani D.</p>
              <p><strong>Degree:</strong> B.Sc. Artificial Intelligence</p>
              <p><strong>Current Study:</strong> MCA</p>
              <p><strong>Career:</strong> Software Development</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <p className="section-label">MY TECHNICAL EXPERTISE</p>

        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                0{index + 1}
              </span>

              <h3>{skill}</h3>
              <p>Technical Skill</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <p className="section-label">WHAT I HAVE BUILT</p>

        <h2 className="section-title">
          My <span>Projects</span>
        </h2>

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                filter === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-arrow">↗️</span>
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-status">
                Personal Project
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education">
        <p className="section-label">MY LEARNING JOURNEY</p>

        <h2 className="section-title">
          My <span>Education</span>
        </h2>

        <div className="education-card">
          <span>2026</span>

          <div>
            <h3>Master of Computer Applications (MCA)</h3>
            <p>Bharathidasan University - Distance Education</p>
          </div>
        </div>

        <div className="education-card">
          <span>Completed</span>

          <div>
            <h3>B.Sc. Artificial Intelligence</h3>
            <p>ES Arts and Science College - Annamalai University</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <p className="section-label">LET'S CONNECT</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          Have an opportunity or project in mind?
          Let's connect and build something great together.
        </p>

        <div className="contact-card">
          <div>
            <span>Email Address</span>
            <h3>balahardik05@gmail.com</h3>
          </div>

          <a href="mailto:balahardik05@gmail.com">
            Send Email ↗️
          </a>
        </div>

        <div className="contact-card">
          <div>
            <span>GitHub Profile</span>
            <h3>balahardik05-cloud</h3>
          </div>

          <a
            href="https://github.com/balahardik05-cloud"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub ↗️
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          Bala<span>.</span>
        </a>

        <p>
          © 2026 Balasubramani D. All Rights Reserved.
        </p>

        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;