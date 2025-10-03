import '../styles/Hero.css';
import profilePic from '../assets/profile.png'; // <-- put your picture in src/assets

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        {/* Profile Image */}
        <div className="hero-image">
          <img src={profilePic} alt="Profile" className="profile-img" />
        </div>

        {/* Hero Text */}
        <div className="hero-text">
          <h1 className="name">Venkat Borru</h1>
          <h2 className="title">Software Developer</h2>
          <p className="description">
            Passionate fresher skilled in C++ programming and MERN stack development,
            aiming to contribute to building scalable, secure, and high-performance applications.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">
            {/* Resume button (opens Google Drive link) */}
            <a
              href="https://drive.google.com/file/d/15joxfecD1YZvpSVcyE69DHLbVZ9r_z9U/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn btn-primary">View My Resume</button>
            </a>

            {/* Contact button (scrolls to contact section) */}
            <button
              className="btn btn-secondary"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="mouse"></div>
      </div>
    </section>
  );
}

export default Hero;
