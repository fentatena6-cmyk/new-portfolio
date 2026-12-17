import './Hero.css'
import profileImg from '../assets/profile.jpg'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        {}
        <div className="hero-image-container">
          <img
            src={profileImg}
            alt="Tena Fenta"
            className="profile-img"
          />
        </div>

        {}
        <div className="hero-text">
          <div className="title-marquee">
            <div className="marquee-track">
              <span>
                Hi, I&apos;m <span className="highlight">Tena Fenta</span> and a Computer Science Student
              </span>
              <span aria-hidden="true">
                Hi, I&apos;m <span className="highlight">Tena Fenta</span> and a Computer Science Student
              </span>
            </div>
          </div>

          <h2>React Developer &amp; UI Enthusiast</h2>

          <p className="description">
            I am a Computer Science student at Injibara University and I developed the University Leave and Attendance System.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
