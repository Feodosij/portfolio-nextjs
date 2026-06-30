"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Briefcase, 
  GraduationCap, 
  FolderGit2, 
  Mail, 
  ExternalLink,
  Send,
  Languages,
  CheckCircle2,
  Code2
} from "lucide-react";

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    }, 1200);
  };

  const skills = [
    { name: "WordPress", level: 90 },
    { name: "HTML & CSS", level: 95 },
    { name: "PHP", level: 85 },
    { name: "JavaScript", level: 88 },
    { name: "React", level: 80 },
    { name: "TypeScript", level: 75 },
    { name: "Next.js", level: 78 }
  ];

  const languages = [
    { name: "Ukrainian", status: "Native or Bilingual" },
    { name: "Russian", status: "Native or Bilingual" },
    { name: "English", status: "Limited Working" },
    { name: "Polish", status: "Limited Working" }
  ];

  const projects = [
    {
      title: "Decoupled WordPress Boilerplate",
      desc: "A custom headless WordPress boilerplate using Next.js for the frontend and PHP/GraphQL on the backend. Designed for high performance and premium SEO ranking.",
      tags: ["WordPress", "GraphQL", "Next.js", "React"],
      link: "#"
    },
    {
      title: "Interactive Scrum Kanban Board",
      desc: "A client-side interactive Kanban board featuring fluid drag-and-drop lists, task prioritization, subtask tracking, and local state persistence.",
      tags: ["React", "TypeScript", "Vanilla CSS", "HTML5"],
      link: "#"
    },
    {
      title: "Aura Glassmorphic UI Library",
      desc: "An lightweight, accessible, and themeable UI utility library containing CSS variables and layouts designed around modern backdrop blur design tokens.",
      tags: ["CSS Modules", "HTML", "TypeScript", "Animations"],
      link: "#"
    }
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section id="hero" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', paddingTop: '100px' }}>
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'rgba(0, 242, 254, 0.05)',
              border: '1px solid rgba(0, 242, 254, 0.15)',
              color: 'var(--accent-cyan)',
              padding: '0.5rem 1rem',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-heading)'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-cyan)', display: 'inline-block', boxShadow: '0 0 8px var(--accent-cyan)' }}></span>
              Available for Freelance &amp; Contract Work
            </div>
            
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 800 }}>
              Designing the Future of the <span className="gradient-text">Web Interface</span>
            </h1>
            
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2.5rem', maxWidth: '540px' }}>
              I am Feodosii Shapovalov, a Front End Developer. I combine structural engineering principles with cutting-edge frontend technologies to craft stunning, high-performance web products.
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link href="#projects" className="btn btn-primary">
                Explore Projects
                <ArrowRight size={18} />
              </Link>
              <Link href="#contact" className="btn btn-secondary">
                Let&apos;s Connect
              </Link>
            </div>
          </div>

          {/* Interactive Shell Graphic */}
          <div className="glass-card" style={{ padding: '2rem', fontFamily: 'Courier New, Courier, monospace', fontSize: '0.9rem', color: '#a18cd1', minHeight: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: '1px solid rgba(161, 140, 209, 0.2)' }}>
            <div>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '1.5rem' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e', display: 'inline-block' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f', display: 'inline-block' }}></span>
              </div>
              
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{'// Developer Profile Query'}</div>
              <div style={{ color: '#fff', marginBottom: '0.8rem' }}>
                <span style={{ color: 'var(--accent-cyan)' }}>$</span> cat feodosii.json
              </div>
              <div style={{ color: 'var(--text-secondary)', paddingLeft: '1rem', lineHeight: '1.5' }}>
                {"{"}
                <br />
                &nbsp;&nbsp;<span style={{ color: 'var(--accent-cyan)' }}>&quot;name&quot;</span>: <span style={{ color: 'var(--accent-violet)' }}>&quot;Feodosii Shapovalov&quot;</span>,
                <br />
                &nbsp;&nbsp;<span style={{ color: 'var(--accent-cyan)' }}>&quot;role&quot;</span>: <span style={{ color: 'var(--accent-violet)' }}>&quot;Front End Developer&quot;</span>,
                <br />
                &nbsp;&nbsp;<span style={{ color: 'var(--accent-cyan)' }}>&quot;location&quot;</span>: <span style={{ color: 'var(--accent-violet)' }}>&quot;Ukraine&quot;</span>,
                <br />
                &nbsp;&nbsp;<span style={{ color: 'var(--accent-cyan)' }}>&quot;skills&quot;</span>: [<span style={{ color: 'var(--accent-violet)' }}>&quot;WordPress&quot;, &quot;HTML5&quot;, &quot;PHP&quot;, &quot;JavaScript&quot;</span>]
                <br />
                {"}"}
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ color: '#fff', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--accent-cyan)' }}>$</span> <span className="gradient-text">npm run build</span>
              </div>
              <div style={{ color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code2 size={16} />
                <span>Creating production build... Done! (100% verified)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT ME SECTION */}
      <section id="about" style={{ background: 'rgba(255, 255, 255, 0.01)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            A look into my background, core development principles, languages, and technical stack.
          </p>

          <div className="grid-2">
            {/* Bio & Languages */}
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Briefcase color="var(--accent-cyan)" />
                  My Code Philosophy
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem' }}>
                  I specialize in structuring and implementing modular web code. I focus on creating high-quality WordPress templates, robust markup hierarchies, and intuitive layouts that perform optimally across all device viewports.
                </p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '2rem' }}>
                  My career is built on solid engineering foundations, starting with a degree in Informatyka, which has given me deep problem-solving insights that go beyond simple script writing.
                </p>
              </div>

              {/* Languages List */}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                  <Languages size={18} color="var(--accent-cyan)" />
                  Languages Spoken
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                  {languages.map((lang, idx) => (
                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{lang.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{lang.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Skills & Education */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Skills Card */}
              <div className="glass-card">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>Skills &amp; Technology Stack</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem', fontWeight: 500 }}>
                        <span style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
                        <span style={{ color: 'var(--accent-cyan)' }}>{skill.level}%</span>
                      </div>
                      <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ width: `${skill.level}%`, height: '100%', background: 'var(--accent-gradient)', borderRadius: '2px' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education Mini Card */}
              <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                <div style={{ background: 'rgba(0, 242, 254, 0.06)', border: '1px solid rgba(0, 242, 254, 0.15)', borderRadius: '12px', padding: '1rem', color: 'var(--accent-cyan)' }}>
                  <GraduationCap size={32} />
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--accent-cyan)', letterSpacing: '0.05em' }}>2017 - 2021</span>
                  <h4 style={{ fontSize: '1.15rem', marginTop: '0.25rem', marginBottom: '0.25rem', fontWeight: 700 }}>Informatyka (B.Sc.)</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Zachodniopomorska Szkoła Biznesu w Szczecinie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE SECTION */}
      <section id="experience">
        <div className="container">
          <h2 className="section-title">
            My <span className="gradient-text">Career Journey</span>
          </h2>
          <p className="section-subtitle">
            An overview of my academic credentials and commercial web development experience.
          </p>

          <div className="timeline">
            {/* Timeline Item 1 - Django Stars */}
            <div className="timeline-item right">
              <div className="timeline-content">
                <span className="timeline-date">September 2022 - June 2023 (10 months)</span>
                <h3 className="timeline-title">WordPress Developer</h3>
                <h4 className="timeline-subtitle">Django Stars — Software Development Agency</h4>
                <p className="timeline-desc">
                  Developed customized WordPress solutions, implemented modern corporate templates, and ensured pixel-perfect responsiveness using custom CSS and semantic HTML structure. Cooperated closely with designers and project stakeholders to construct clean admin workflows and high-speed web experiences.
                </p>
                <div className="skills-grid">
                  <span className="skill-badge">WordPress</span>
                  <span className="skill-badge">HTML5</span>
                  <span className="skill-badge">PHP</span>
                  <span className="skill-badge">CSS3</span>
                </div>
              </div>
            </div>

            {/* Timeline Item 2 - Education */}
            <div className="timeline-item left">
              <div className="timeline-content">
                <span className="timeline-date">2017 - 2021</span>
                <h3 className="timeline-title">Higher Education — Informatyka</h3>
                <h4 className="timeline-subtitle">Zachodniopomorska Szkoła Biznesu w Szczecinie</h4>
                <p className="timeline-desc">
                  Completed studies focusing on Information Technology and Software Engineering. Acquired deep foundations in object-oriented programming, systems administration, database management, and human-computer interaction (HCI).
                </p>
                <div className="skills-grid">
                  <span className="skill-badge">Computer Science Foundations</span>
                  <span className="skill-badge">Algorithms</span>
                  <span className="skill-badge">Databases</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO SECTION */}
      <section id="projects" style={{ background: 'rgba(255, 255, 255, 0.01)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="section-title">
            Featured <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="section-subtitle">
            A curation of conceptual designs and future projects illustrating high-end front-end capabilities.
          </p>

          <div className="grid-3">
            {projects.map((proj, idx) => (
              <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '340px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.15)', borderRadius: '10px', padding: '0.6rem', color: 'var(--accent-cyan)' }}>
                      <FolderGit2 size={24} />
                    </div>
                    <a href={proj.link} className="hover-link" style={{ color: 'var(--text-muted)', transition: 'color 0.3s ease' }}>
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>{proj.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
                    {proj.desc}
                  </p>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {proj.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx} 
                        style={{ 
                          fontSize: '0.75rem', 
                          background: 'rgba(255,255,255,0.03)', 
                          border: '1px solid var(--border-color)', 
                          color: 'var(--text-secondary)', 
                          padding: '0.25rem 0.6rem', 
                          borderRadius: '4px' 
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="contact">
        <div className="container">
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, want to discuss a partnership, or just want to say hi? Contact me below.
          </p>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Info Card */}
            <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '3rem' }}>
              <div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 800 }}>Let&apos;s build something innovative together.</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '2.5rem' }}>
                  I am always looking for interesting projects, contract work, and opportunities to build elegant code bases. My inbox is open.
                </p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <a 
                    href="mailto:feodosiyshapovalov@gmail.com" 
                    className="btn btn-secondary" 
                    style={{ justifyContent: 'center', width: '100%' }}
                  >
                    <Mail size={18} />
                    feodosiyshapovalov@gmail.com
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/feodosii-shapovalov-frontend" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-secondary" 
                    style={{ justifyContent: 'center', width: '100%' }}
                  >
                    <ExternalLink size={18} />
                    LinkedIn Profile
                  </a>
                </div>
              </div>

              <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={16} color="var(--accent-cyan)" />
                <span>Usually replies within 24 hours</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card" style={{ padding: '3rem' }}>
              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(0, 242, 254, 0.05)', border: '1px solid rgba(0, 242, 254, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', boxShadow: '0 0 20px var(--accent-glow)' }}>
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Message Sent Successfully!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    Thank you, Feodosii has received your query and will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)} 
                    className="btn btn-secondary"
                    style={{ marginTop: '1.5rem', fontSize: '0.85rem', padding: '0.5rem 1.5rem' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="John Doe" 
                      className="form-input" 
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com" 
                      className="form-input" 
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: '2rem' }}>
                    <label className="form-label" htmlFor="message">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      required
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Hi Feodosii, I would like to build a project with you..." 
                      className="form-input"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn btn-primary" 
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {isSubmitting ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
