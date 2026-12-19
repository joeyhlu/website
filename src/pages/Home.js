import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import '../styles/Home.css';

const work = [
  ['Stockfish', <><b>36% faster startup</b> in a Linux VM for the #1 chess engine on CCRL Blitz.</>,
    'https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu',
    'M5 21h14M6 18h12C19 9 16 5 11 4L8 2v4l-5 7 3 2 6-5c0 4-5 4-6 8ZM9 8h.2'],
  ['Muse Spark', <>Optimized CUDA kernels for <b>2.28× faster decoding</b> and SGLang for <b>2.24× faster serving</b> on H200s.</>,
    'https://github.com/joeyhlu/okc-muse-kernels',
    'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'],
  ['PawTrace', <><b>Hack the North winner.</b> Find missing pets using sightings and camera footage.</>,
    'https://devpost.com/software/tailsignal',
    'M6 16q6-11 12 0c3 6-3 4-6 3s-9 4-6-3ZM4 8a1.6 2.3 0 1 0 .1 0M9 3a1.6 2.3 0 1 0 .1 0M15 3a1.6 2.3 0 1 0 .1 0M20 8a1.6 2.3 0 1 0 .1 0'],
  ['Visualise It', 'Real-time design previews with computer vision. QHacks winner.',
    'https://github.com/joeyhlu/visualizeIT',
    'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5'],
  ['ValueDex', <>Pokémon card price forecasts for <b>1,000+ users</b>.</>,
    'https://github.com/jkhatri23/Valuedex',
    'M3 18l6-7 4 4 8-10m-7 0h7v7'],
  ['Notion Oracle', 'An AI assistant for Notion powered by your Claude or ChatGPT subscription.',
    'https://joeyhlu.github.io/notion-oracle/',
    'M10 4Q10 13 2 13q8 0 8 9 0-9 8-9-8 0-8-9ZM19 2v6m-3-3h6'],
  ['Number theory', <><b>15 conjectures disproved, 1 proved.</b> Includes Python scripts to check each result.</>,
    'https://github.com/joeyhlu/conjecture-disproofs',
    'M18 7V4H6l7 8-7 8h12v-3'],
];

const Home = () => (
  <PageLayout>
    <section className="intro">
      <h1>Joey Lu<span>.</span></h1>
      <img src="/PersonalImage.png" alt="Joey Lu" />
      <div>
        <p>Software and ML engineer studying computer science at <a href="https://uwaterloo.ca">Waterloo</a>.</p>
        <p>Software engineering intern at <a href="https://www.telus.com">TELUS</a> and Claude Campus Ambassador at <a href="https://anthropic.com">Anthropic</a>.</p>
      </div>
    </section>
    <p className="now">Building <strong>Podium</strong>, a public speaking coach for Apple Vision Pro.</p>

    <section className="work">
      <div className="section-head">
        <h2>Selected work</h2>
        <Link to="/projects">All projects →</Link>
      </div>
      {work.map(([name, description, url, path]) => (
        <a className="work-row" key={name} href={url} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d={path} /></svg>
          <span><strong>{name}</strong>{description}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </section>

    <section className="previous">
      <div className="section-head">
        <h2>Previously</h2>
        <Link to="/about">About me →</Link>
      </div>
      <a href="https://www.statcan.gc.ca">Statistics Canada <span>Statistical Developer Intern</span></a>
      <a href="https://windscribe.com">Windscribe <span>Intern</span></a>
      <a href="https://waterlooaerialrobotics.com">Waterloo Aerial Robotics <span>Autonomy Software</span></a>
    </section>
  </PageLayout>
);

export default Home;
