import { useState } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('All');

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState(''); // 'submitting', 'success', 'error'
  
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    try {
      const response = await fetch('http://localhost:5111/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormStatus('error');
    }
  };

  return (
    <div className="portfolio-maruf-style">
      <div className="container">
        
        {/* Navbar */}
        <nav className="nav-maruf">
          <div className="nav-brand">MARUF<span>HOSSAIN.</span></div>
          <div className="nav-links">
            <a href="#about" className="nav-link">About me</a>
            <a href="#education" className="nav-link">Education/Training</a>
            <a href="#journey" className="nav-link">Journey</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#work" className="nav-link">Portfolio</a>
            <a href="#blog" className="nav-link">Blog</a>
            <a href="#contact" className="nav-link" style={{color: 'var(--accent)'}}>Contact me</a>
            <div className="lang-switcher">
              <span className="lang-btn active">EN</span>
              <span style={{opacity: 0.3}}>|</span>
              <span className="lang-btn">BN</span>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero-maruf" id="about">
          <div className="hero-content-row">
            <div className="hero-text">
              <div className="availability">
                <span className="availability-dot"></span>
                Currently Mastering: Semantic Kernel for AI-Augmented .NET
              </div>

              <h1>Building <span>Scalable</span> Systems with Analytical Precision.</h1>
              
              <p>
                I'm a Full Stack Developer specialized in high-integrity software. 
                With a background in <strong>Chemistry</strong> from <strong>Government Titumir College</strong>, and intensive training 
                from <strong>IsDB-BISEW</strong>, I bridge the gap between complex 
                analytical thinking and robust code.
              </p>

              <div className="btn-row">
                <a href="#work" className="btn-submit" style={{textDecoration: 'none'}}>Explore My Work</a>
                <a href="#contact" className="social-link" style={{marginLeft: '20px', fontWeight: 'bold', textDecoration: 'none'}}>Get in touch →</a>
              </div>
            </div>

            <div className="hero-image-container">
              <div className="profile-ring-maruf">
                <div className="profile-img-container">
                  <img src="/formal.jpg" alt="Md. Maruf Hossain" className="profile-img" onError={(e) => e.target.src='https://ui-avatars.com/api/?name=Md.+Maruf+Hossain&background=18181b&color=fbbf24&size=400'} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Card */}
        <div className="maruf-card">
          <span className="section-label">01 // ABOUT ME</span>
          <p style={{fontSize: '1.25rem', fontWeight: '500', color: 'var(--text-main)', lineHeight: '1.8'}}>
            I am <strong>Md. Maruf Hossain</strong>, a results-driven Full Stack .NET Developer. 
            My journey began with a foundation in <strong>Chemistry</strong> from <strong>Government Titumir College</strong>, which developed 
            my strong analytical and problem-solving skills. As a graduate of the intensive 
            <strong> IsDB-BISEW IT Scholarship</strong>, I now focus on building robust, 
            high-performance ecosystems using .NET Core, Angular, and React, dedicated to 
            delivering seamless digital solutions.
          </p>
        </div>

        {/* Explore Section */}
        <div className="journey-grid">
          <div className="phase-card">
            <span className="section-label" style={{marginBottom: '10px'}}>SKILLSET</span>
            <h4>Backend Mastery</h4>
            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Designing and optimizing complex relational databases with SQL Server, ensuring data integrity and query performance.</p>
          </div>
          <div className="phase-card">
            <span className="section-label" style={{marginBottom: '10px'}}>SKILLSET</span>
            <h4>Frontend Excellence</h4>
            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Crafting pixel-perfect, responsive user interfaces using Angular and React, focused on performance and seamless UX.</p>
          </div>
          <div className="phase-card">
            <span className="section-label" style={{marginBottom: '10px'}}>SKILLSET</span>
            <h4>Architectural Design</h4>
            <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Implementing clean code, SOLID principles, and scalable architectures to build robust enterprise-grade solutions.</p>
          </div>
        </div>

        {/* Journey Section */}
        <section style={{marginTop: '100px'}} id="journey">
          <span className="section-label">02 // THE JOURNEY</span>
          <h2 className="card-title">My Professional Roadmap</h2>
          
          <div className="journey-grid">
            <div className="phase-card" style={{borderTop: '4px solid #10b981'}}>
              <span className="phase-tag completed">PHASE 01 — COMPLETED</span>
              <h4>.NET Core Foundations</h4>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Mastered C#, ASP.NET Core, EF Core, SQL Server, REST APIs, Angular, Blazor & MAUI.</p>
              <div className="tech-pills">
                <span className="tech-pill">C#</span>
                <span className="tech-pill">ASP.NET Core</span>
                <span className="tech-pill">Angular</span>
              </div>
            </div>
            
            <div className="phase-card" style={{borderTop: '4px solid var(--accent)'}}>
              <span className="phase-tag active">PHASE 02 — ACTIVE ●</span>
              <h4>AI-Augmented Mastery</h4>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Leveraging AI tools to accelerate development. Focus: building systems with intelligence.</p>
              <div className="tech-pills">
                <span className="tech-pill">Antigravity IDE</span>
                <span className="tech-pill">Gemini AI</span>
                <span className="tech-pill">GitHub Copilot</span>
              </div>
            </div>

            <div className="phase-card" style={{borderTop: '4px solid #6366f1'}}>
              <span className="phase-tag target">PHASE 03 — TARGET</span>
              <h4>Deep AI Integration</h4>
              <p style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>Mastering Semantic Kernel and RAG pipelines to build intelligent .NET applications.</p>
              <div className="tech-pills">
                <span className="tech-pill">Semantic Kernel</span>
                <span className="tech-pill">RAG</span>
                <span className="tech-pill">Azure AI</span>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Training */}
        <div className="maruf-card" id="education">
          <span className="section-label">03 // EDUCATION & TRAINING</span>
          
          <div style={{display: 'flex', gap: '40px', alignItems: 'center', marginBottom: '40px'}}>
            <div style={{background: 'var(--accent)', padding: '15px', borderRadius: '15px', width: '120px', textAlign: 'center'}}>
               <span style={{color: '#000', fontWeight: '900', fontSize: '1.2rem'}}>BSc</span>
            </div>
            <div>
              <h3>BSc in Chemistry</h3>
              <p style={{color: 'var(--text-muted)'}}>Government Titumir College, Dhaka</p>
            </div>
          </div>

          <div style={{display: 'flex', gap: '40px', alignItems: 'center'}}>
            <div style={{background: 'white', padding: '15px', borderRadius: '15px', width: '120px', textAlign: 'center'}}>
               <span style={{color: '#000', fontWeight: '900', fontSize: '1.2rem'}}>IsDB-BISEW</span>
            </div>
            <div>
              <h3>IsDB-BISEW IT Scholarship Programme</h3>
              <p style={{color: 'var(--text-muted)'}}>Professional Course | 8.5 Months Intensive Training</p>
            </div>
          </div>
          
          <div className="skills-container" style={{marginTop: '40px'}}>
             <div className="skill-cat">
                <h5>CURRICULUM HIGHLIGHTS</h5>
                <ul style={{columns: '2', columnGap: '40px', color: 'var(--text-muted)', fontSize: '0.9rem', paddingLeft: '20px'}}>
                   <li>Microsoft Fundamental</li>
                   <li>MS SQL Server Implementation</li>
                   <li>Programming with C# & .NET</li>
                   <li>HTML5, JS & CSS3</li>
                   <li>ASP.NET MVC & Core Applications</li>
                   <li>Web APIs & Azure Services</li>
                   <li>Advanced Angular & React</li>
                   <li>Mobile Apps using MAUI</li>
                </ul>
             </div>
          </div>
        </div>

        {/* Experience Card */}
        <div className="maruf-card" id="experience">
          <span className="section-label">04 // EXPERIENCE</span>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
             <h3>IT Support Engineer</h3>
             <span style={{color: 'var(--accent)', fontWeight: 'bold'}}>6 MONTHS</span>
          </div>
          <p style={{color: 'var(--accent)', marginBottom: '15px'}}>Jupiter Technologies Ltd | Dhaka</p>
          <p style={{color: 'var(--text-muted)', fontSize: '1rem'}}>
             Providing technical assistance for software/hardware issues, troubleshooting network problems, 
             and maintaining computer systems.
          </p>
        </div>

        {/* Skills Section */}
        <section style={{marginTop: '100px'}} id="skills">
          <span className="section-label">05 // TECHNICAL SKILLS</span>
          <div className="skills-container">
            <div className="skill-cat">
              <h5>CORE DEVELOPMENT</h5>
              <div className="skill-list">
                {['C#', '.NET', 'ASP.NET CORE', 'REACT', 'ANGULAR', 'SQL SERVER', 'GIT', 'TYPESCRIPT'].map(s => <span key={s} className="skill-item">{s}</span>)}
              </div>
            </div>
            <div className="skill-cat">
              <h5>FULL-STACK & CROSS-PLATFORM</h5>
              <div className="skill-list">
                {['WEB API', 'MVC', 'EF CORE', 'AZURE', 'MAUI', 'BLAZOR', 'SIGNALR', 'XML'].map(s => <span key={s} className="skill-item">{s}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="work" style={{marginTop: '100px'}}>
          <span className="section-label">06 // PORTFOLIO</span>
          <h2 className="card-title">Curated Technical Work</h2>
          
          <div className="project-card-maruf">
            <div className="project-visual">
               <div style={{textAlign: 'center'}}>
                 <div style={{fontSize: '3rem', fontWeight: '900', color: 'var(--accent)'}}>MEDILOGIC</div>
                 <div style={{fontSize: '1.2rem', opacity: 0.5}}>PRO ERP SYSTEM</div>
               </div>
            </div>
            <div className="project-details">
              <h3>MediLogicPro ERP System</h3>
              <p style={{color: 'var(--text-muted)', margin: '20px 0'}}>
                Built with .NET & Angular. A production-grade system featuring automated inventory, 
                billing, and supplier ledger management.
              </p>
              <div style={{display: 'flex', gap: '20px'}}>
                <a href="https://www.youtube.com/watch?v=hpwOlwJm6-E" className="tech-pill" style={{padding: '10px 20px'}}>YouTube Demo</a>
                <a href="#" className="tech-pill" style={{padding: '10px 20px'}}>GitHub Repo</a>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" style={{marginTop: '100px'}}>
          <span className="section-label">07 // BLOG</span>
          <h2 className="card-title">Technical Insights</h2>
          <div className="maruf-card" style={{textAlign: 'center', padding: '80px'}}>
             <div style={{fontSize: '3rem', marginBottom: '20px'}}>✍️</div>
             <h3>Coming Soon</h3>
             <p style={{color: 'var(--text-muted)'}}>I'm currently preparing some deep-dives into .NET Core and AI integration. Stay tuned!</p>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{padding: '100px 0 150px'}}>
          <span className="section-label">08 // CONTACT</span>
          <h2 className="card-title">Let's Build Something Great</h2>
          
          <div className="contact-grid">
            <div>
              <div className="contact-info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div>
                   <div style={{fontWeight: 'bold'}}>LOCATION</div>
                   <div style={{color: 'var(--text-muted)'}}>Mirpur area, Dhaka, Bangladesh</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/></svg>
                </div>
                <div>
                   <div style={{fontWeight: 'bold'}}>PHONE / WHATSAPP</div>
                   <div style={{color: 'var(--text-muted)'}}>
                     <a href="https://wa.me/8801791665634" target="_blank" rel="noreferrer" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>+880 1791665634</a>
                   </div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <div>
                   <div style={{fontWeight: 'bold'}}>EMAIL</div>
                   <div style={{color: 'var(--text-muted)'}}>marruffhossain@gmail.com</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </div>
                <div>
                   <div style={{fontWeight: 'bold'}}>LINKEDIN</div>
                   <div style={{color: 'var(--text-muted)'}}>
                     <a href="https://www.linkedin.com/in/marufhossain-dotnet" target="_blank" rel="noreferrer" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>marufhossain-dotnet</a>
                   </div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </div>
                <div>
                   <div style={{fontWeight: 'bold'}}>GITHUB</div>
                   <div style={{color: 'var(--text-muted)'}}>
                     <a href="https://github.com/MARUF1803" target="_blank" rel="noreferrer" style={{color: 'var(--text-muted)', textDecoration: 'none'}}>MARUF1803</a>
                   </div>
                </div>
              </div>
            </div>
            
            <form className="contact-form" onSubmit={handleContactSubmit}>
              {formStatus === 'success' && <div style={{color: '#10b981', marginBottom: '15px', fontWeight: 'bold', background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '8px'}}>✅ Message sent successfully!</div>}
              {formStatus === 'error' && <div style={{color: '#ef4444', marginBottom: '15px', fontWeight: 'bold', background: 'rgba(239, 68, 68, 0.1)', padding: '10px', borderRadius: '8px'}}>❌ Failed to send message. Is the backend running?</div>}
              <input 
                type="text" 
                placeholder="ENTER YOUR NAME*" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                disabled={formStatus === 'submitting'}
              />
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL*" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                disabled={formStatus === 'submitting'}
              />
              <textarea 
                placeholder="YOUR MESSAGE*" 
                rows="5" 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                disabled={formStatus === 'submitting'}
              ></textarea>
              <button type="submit" className="btn-submit" disabled={formStatus === 'submitting'}>
                {formStatus === 'submitting' ? 'SENDING...' : 'SUBMIT MESSAGE'}
              </button>
            </form>
          </div>
        </section>

        <footer style={{padding: '50px 0', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem'}}>
          <p>© 2026 MD. MARUF HOSSAIN. All Rights Reserved.</p>
        </footer>

      </div>
    </div>
  )
}

export default App
