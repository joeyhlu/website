import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import '../styles/Home.css';

// [name, result, description, url, icon path]
const work = [
  ['Stockfish', '+3.2 Elo, 79% faster startup', 'Merged patches for the #1 chess engine on CCRL Blitz.',
    'https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu',
    'M5 21h14M6 18h12C19 9 16 5 11 4L8 2v4l-5 7 3 2 6-5c0 4-5 4-6 8ZM9 8h.2'],
  ['Muse Spark', '2.28× faster decoding', 'CUDA kernels for the H200, plus 2.24× faster serving in SGLang.',
    'https://github.com/joeyhlu/okc-muse-kernels',
    'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'],
  ['PawTrace', 'Hack the North winner', 'Finds missing pets from sightings and camera footage.',
    'https://devpost.com/software/tailsignal',
    'M6 16q6-11 12 0c3 6-3 4-6 3s-9 4-6-3ZM4 8a1.6 2.3 0 1 0 .1 0M9 3a1.6 2.3 0 1 0 .1 0M15 3a1.6 2.3 0 1 0 .1 0M20 8a1.6 2.3 0 1 0 .1 0'],
  ['Visualise It', 'QHacks winner', 'Real-time design previews with computer vision.',
    'https://github.com/joeyhlu/visualizeIT',
    'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5'],
  ['ValueDex', '1,000+ users', 'Pokémon card price forecasts.',
    'https://github.com/jkhatri23/Valuedex',
    'M3 18l6-7 4 4 8-10m-7 0h7v7'],
  ['Notion Oracle', '', 'An AI assistant for Notion that runs on your Claude or ChatGPT plan.',
    'https://joeyhlu.github.io/notion-oracle/',
    'M14.5 4.4A8 8 0 1 0 19.6 9.5M19 5h.01'],
  ['Number theory', '15 conjectures disproved', 'One more proved, with a Python script to check each result.',
    'https://github.com/joeyhlu/conjecture-disproofs',
    'M18 7V4H6l7 8-7 8h12v-3'],
];

const Home = () => (
  <PageLayout>
    <section className="intro">
      <h1>Joey Lu</h1>
      <img src="/PersonalImage.png" alt="Joey Lu" />
      <div>
        <p>Software and ML engineer studying computer science at <a href="https://uwaterloo.ca">Waterloo</a>.</p>
        <p>Software engineering intern at <a href="https://www.telus.com">TELUS</a> and Claude Campus Ambassador at <a href="https://anthropic.com">Anthropic</a>.</p>
        <p>Right now I’m building Podium, a public speaking coach for Apple Vision Pro.</p>
      </div>
    </section>

    <section className="work">
      <div className="section-head">
        <h2>Things I’ve built</h2>
        <Link to="/projects">All projects</Link>
      </div>
      {work.map(([name, result, description, url, path]) => (
        <a className="work-row" key={name} href={url} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
          <strong>{name}</strong>
          {result && <b>{result}</b>}
          <span>{description}</span>
        </a>
      ))}
    </section>

    <section className="previous">
      <div className="section-head">
        <h2>Previously</h2>
        <Link to="/about">About me</Link>
      </div>
      <a href="https://www.statcan.gc.ca">Statistics Canada <span>Statistical Developer Intern</span></a>
      <a href="https://windscribe.com">Windscribe <span>Intern</span></a>
      <a href="https://waterlooaerialrobotics.com">Waterloo Aerial Robotics <span>Autonomy Software</span></a>
    </section>
  </PageLayout>
);

export default Home;
