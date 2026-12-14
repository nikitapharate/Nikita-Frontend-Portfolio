import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight, Code2, MonitorSmartphone, Database, Menu } from 'lucide-react';

const projects = [
  {
    name: 'ShopSphere – E-commerce Website',
    type: 'Frontend project',
    description: 'A responsive shopping experience with product browsing, product details and cart-focused interactions. Replace this summary with the exact features in your final repository.',
    stack: ['React', 'JavaScript', 'CSS', 'Vite'],
    link: 'https://github.com/nikitapharate/ShopSphere-Ecommerce'
  },
  {
    name: 'Weather Dashboard',
    type: 'Frontend project',
    description: 'A weather application that lets users search for a city and view current conditions and a short forecast using a weather API.',
    stack: ['React', 'REST API', 'CSS'],
    link: 'https://github.com/nikitapharate'
  },
  {
    name: 'Personal Portfolio',
    type: 'Portfolio website',
    description: 'A responsive portfolio to introduce my background, highlight projects and provide contact information.',
    stack: ['React', 'HTML', 'CSS'],
    link: 'https://github.com/nikitapharate'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home">NP<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu /></button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {['About', 'Skills', 'Projects', 'Contact'].map(x => <a key={x} href={'#'+x.toLowerCase()} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"></span> OPEN TO FRONTEND OPPORTUNITIES</p>
            <h1>Hi, I'm <span>Nikita Pharate.</span><br/>I build for the web.</h1>
            <p className="hero-text">An MSc Computer Science graduate interested in creating clean, responsive and user-friendly web experiences with HTML, CSS, JavaScript and React.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href="#contact">Contact me</a>
            </div>
            <div className="socials">
              <a href="https://github.com/nikitapharate" target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
              <a href="https://www.linkedin.com/in/nikita-pharate-29344a26a" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative code illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="code-card">
              <div className="window-dots"><i></i><i></i><i></i></div>
              <p className="code-muted">const developer = {'{'}</p>
              <p><span className="code-key">name</span>: <span className="code-string">'Nikita'</span>,</p>
              <p><span className="code-key">focus</span>: <span className="code-string">'Frontend'</span>,</p>
              <p><span className="code-key">learning</span>: [</p>
              <p className="indent"><span className="code-string">'React'</span>, <span className="code-string">'JavaScript'</span></p>
              <p>]</p><p className="code-muted">{'}'};</p>
              <div className="code-cursor"></div>
            </div>
            <div className="floating-chip"><Code2 size={17}/> Build · Learn · Improve</div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Curious mind. <span>Practical builder.</span></h2></div>
          <div className="about-grid">
            <p className="large-copy">I enjoy turning ideas into useful, accessible interfaces. I focus on writing understandable code, learning modern frontend practices and improving through hands-on projects.</p>
            <div className="about-facts">
              <div><span>Education</span><strong>MSc Computer Science</strong><small>Graduated 2024</small></div>
              <div><span>Based in</span><strong>Pune, Maharashtra</strong><small>Open to remote opportunities</small></div>
              <div><span>Current focus</span><strong>Frontend Development</strong><small>React · JavaScript · Responsive UI</small></div>
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-heading"><p className="eyebrow">WHAT I WORK WITH</p><h2>Skills & <span>tools.</span></h2></div>
          <div className="skill-grid">
            <article className="skill-card"><MonitorSmartphone/><h3>Frontend</h3><p>HTML5 · CSS3 · JavaScript · React.js · Bootstrap · Material UI</p></article>
            <article className="skill-card"><Code2/><h3>Development</h3><p>Responsive design · Component-based UI · REST API fundamentals · Git</p></article>
            <article className="skill-card"><Database/><h3>Database & tools</h3><p>MySQL · VS Code · GitHub · npm · Vite</p></article>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Projects I've <span>built.</span></h2></div>
          <div className="project-grid">
            {projects.map((p, i) => <article className="project-card" key={p.name}>
              <div className={'project-visual visual-'+i}><span>0{i+1}</span><Code2 size={34}/></div>
              <div className="project-body"><p className="project-type">{p.type}</p><h3>{p.name}</h3><p>{p.description}</p>
                <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
                <a className="project-link" href={p.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a>
              </div>
            </article>)}
          </div>
          <p className="edit-note">Before publishing: verify each project description, repository URL and feature list against your actual code.</p>
        </section>

        <section className="section contact" id="contact">
          <p className="eyebrow">HAVE A ROLE OR PROJECT IN MIND?</p>
          <h2>Let's build something <span>meaningful.</span></h2>
          <p>I'm interested in junior frontend developer opportunities, internships and collaborative projects.</p>
          <a className="button primary" href="mailto:nikitanavnathpharate@gmail.com"><Mail size={17}/> Send me an email</a>
          <div className="contact-links"><a href="mailto:nikitanavnathpharate@gmail.com">nikitanavnathpharate@gmail.com</a><a href="https://www.linkedin.com/in/nikita-pharate-29344a26a" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/nikitapharate" target="_blank" rel="noreferrer">GitHub</a></div>
        </section>
      </main>
      <footer><a className="brand" href="#home">NP<span>.</span></a><p>Designed and built with React.</p><a href="#home">Back to top ↑</a></footer>
    </>
  );
}
export default App;
