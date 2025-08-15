import './App.css';
import profilePic from './assets/vinaa.jpg';

// Gambar project (online, tanpa simpan file)
const project1Img = "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=800";
const project2Img = "https://images.pexels.com/photos/794494/pexels-photo-794494.jpeg?auto=compress&cs=tinysrgb&w=800";
const project3Img = "https://images.pexels.com/photos/2060240/pexels-photo-2060240.jpeg?auto=compress&cs=tinysrgb&w=800";

function App() {
  return (
    <div className="app">

      {/* Floating hearts & stars */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="floating-shape"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
            animationDuration: `${Math.random() * 10 + 8}s`,
          }}
        >
          {Math.random() > 0.5 ? "💖" : "✨"}
        </div>
      ))}

      {/* HERO */}
      <section className="hero">
        <img src={profilePic} alt="Profile" className="hero-pic" />
        <h1>Asyiva Syavina Indrani ✨</h1>
        <p>Creative Developer | UI Lover | Pastel Enthusiast</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </section>

      {/* ABOUT ME */}
      <section className="about">
        <h2>About Me</h2>
        <p>
          Hi! I'm Asyiva, a creative developer passionate about crafting
          beautiful, functional, and kawaii-inspired designs. I love combining
          modern web technologies with soft pastel aesthetics to create unique,
          delightful user experiences.
        </p>
      </section>

      {/* SKILLS */}
      <section className="skills">
        <h2>Skills</h2>
        <div className="skill">
          <span>UI/UX Design</span>
          <div className="progress"><div style={{ width: '90%' }}></div></div>
        </div>
        <div className="skill">
          <span>React.js</span>
          <div className="progress"><div style={{ width: '85%' }}></div></div>
        </div>
        <div className="skill">
          <span>HTML & CSS</span>
          <div className="progress"><div style={{ width: '95%' }}></div></div>
        </div>
        <div className="skill">
          <span>Figma</span>
          <div className="progress"><div style={{ width: '80%' }}></div></div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects" id="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {[{
            img: project1Img,
            title: "Portfolio Website",
            desc: "A pastel-themed personal portfolio with smooth animations."
          }, {
            img: project2Img,
            title: "Kawaii UI Kit",
            desc: "A set of cute UI components with kawaii color palette."
          }, {
            img: project3Img,
            title: "React Dashboard",
            desc: "Minimal but colorful dashboard for small businesses."
          }].map((proj, i) => (
            <div className="project-card" key={i}>
              <img src={proj.img} alt={proj.title} />
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <div className="project-buttons">
                <a href="#" className="btn-primary">View</a>
                <a href="#" className="btn-secondary">GitHub</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <h2>Contact Me</h2>
        <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" rows="4" required></textarea>
          <button type="submit" className="btn-primary">Send Message 💌</button>
        </form>
        <div className="social-links">
          <a className="btn-secondary" href="mailto:syavinaindri21@gmail.com" target="_blank">Email</a>
          <a className="btn-secondary" href="https://www.instagram.com/syavinaasy/" target="_blank">Instagram</a>
          <a className="btn-secondary" href="https://wa.me/6289658539010" target="_blank">WhatsApp</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2025 Asyiva Syavina Indrani | Made with</p>
      </footer>
    </div>
  );
}

export default App;
