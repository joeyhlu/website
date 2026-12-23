import React from 'react';
import PageLayout from '../components/PageLayout';
import '../styles/About.css';

const About = () => {
  return (
    <PageLayout title="About me">
      <div className="about-content">
        <div className="about-header">
          <img src="/PersonalImage.png" alt="Joey Lu" className="about-photo" />
          <div className="about-intro">
            <p>
              I’m Joey, a Computer Science student at the{' '}
              <a href="https://uwaterloo.ca" target="_blank" rel="noopener noreferrer">University of Waterloo</a>.
              I build full-stack apps, data pipelines, and AI tools.
            </p>
            <p>
              Right now I’m a Software Engineering Intern at{' '}
              <a href="https://www.telus.com" target="_blank" rel="noopener noreferrer">TELUS</a> and a{' '}
              Claude Campus Ambassador with{' '}
              <a href="https://anthropic.com" target="_blank" rel="noopener noreferrer">Anthropic</a>.
            </p>
            <p>
              Before that, I moved legacy analytics to Python and ran ML on labour data at{' '}
              <a href="https://www.statcan.gc.ca" target="_blank" rel="noopener noreferrer">Statistics Canada</a>, built
              LLM support tooling and Go services at{' '}
              <a href="https://windscribe.com" target="_blank" rel="noopener noreferrer">Windscribe</a>, and worked on
              autonomy software at{' '}
              <a href="https://waterlooaerialrobotics.com" target="_blank" rel="noopener noreferrer">Waterloo Aerial Robotics</a>.
            </p>
          </div>
        </div>

        <section className="about-section">
          <h2>Lately</h2>
          <ul>
            <li>
              Made Stockfish, the #1 chess engine on CCRL Blitz, 3.2 Elo stronger and 79% faster to start
            </li>
            <li>
              Optimized Muse Spark CUDA kernels for 2.28× faster decoding and SGLang for 2.24× faster serving
            </li>
            <li>Earned a Kaggle bronze in a simulation competition with around 9,600 teams</li>
            <li>Building Podium, public speaking practice in VR for Apple Vision Pro</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Tech</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>Languages</h3>
              <p>Python, TypeScript, Java, C++, Go, Swift, SQL</p>
            </div>
            <div className="tech-item">
              <h3>Stack</h3>
              <p>React, Next.js, FastAPI, Node.js, PyTorch, Flutter, PostgreSQL</p>
            </div>
            <div className="tech-item">
              <h3>Tools</h3>
              <p>Git, Docker, Linux, AWS, GCP</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Say hi</h2>
          <p className="about-intro">
            Always happy to chat about internships, projects, or ideas.{' '}
            <a href="mailto:lujoey886@gmail.com">Email me</a> or find me on{' '}
            <a href="https://www.linkedin.com/in/joey-lu-451329309/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default About;
