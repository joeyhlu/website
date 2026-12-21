import React from 'react';
import PageLayout from '../components/PageLayout';
import imgPawtrace from '../assets/project-previews/pawtrace.png';
import imgCardiq from '../assets/project-previews/cardiq.png';
import imgValuedex from '../assets/project-previews/valuedex.png';
import imgQuantara from '../assets/project-previews/quantara.png';
import imgCoursecraft from '../assets/project-previews/coursecraft.png';
import imgUofthacks from '../assets/project-previews/uofthacks.png';
import imgTracksite from '../assets/project-previews/tracksite.png';
import imgSoundVeil from '../assets/project-previews/SoundVeil.png';
import imgStubook from '../assets/project-previews/stubook_master.png';
import imgNotionOracle from '../assets/project-previews/notion-oracle.png';
import imgCotaxai from '../assets/project-previews/cotaxai.jpg';
import '../styles/Projects.css';

// Newest year first. `image` and `links` are optional; only use real screenshots.
const years = [
  ['2026', [
    {
      name: 'Stockfish',
      text: 'Patches to the #1 chess engine that make it start 79% faster: 267 ms down to 57 ms on Linux. Three are merged and the last one is in review. I also fixed a bug where bad NUMA settings could crash it.',
      stack: 'C++',
      links: [
        ['merged patches', 'https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu'],
        ['open PR', 'https://github.com/official-stockfish/Stockfish/pull/7482'],
      ],
    },
    {
      name: 'Muse Spark kernel challenge',
      text: "Meta's GPU competition. My CUDA kernels ran a decode layer 2.28× faster than the reference on an H200, and my SGLang patches served the model 2.24× faster than stock on eight of them.",
      stack: 'CUDA, Python, SGLang',
      links: [['github', 'https://github.com/joeyhlu/okc-muse-kernels']],
    },
    {
      name: 'Number theory',
      text: 'Disproved 15 published conjectures and proved one. Each has a write-up and a short Python script that checks it.',
      stack: 'Python, C, Lean 4',
      links: [['github', 'https://github.com/joeyhlu/conjecture-disproofs']],
    },
    {
      name: 'PawTrace',
      text: 'Finds lost pets. It combines sightings and camera footage to work out where to search, and shows it on a map. Won Hack the North.',
      stack: 'Python, Elasticsearch, Node.js',
      image: imgPawtrace,
      links: [
        ['github', 'https://github.com/joeyhlu/htn'],
        ['devpost', 'https://devpost.com/software/tailsignal'],
      ],
    },
    {
      name: 'Notion Oracle',
      text: 'An assistant for Notion that runs on the Claude or ChatGPT subscription you already pay for. Desktop app and browser extension.',
      stack: 'TypeScript, Electron',
      image: imgNotionOracle,
      links: [
        ['github', 'https://github.com/joeyhlu/notion-oracle'],
        ['download', 'https://joeyhlu.github.io/notion-oracle/'],
      ],
    },
    {
      name: 'Podium',
      text: 'Public speaking practice on Apple Vision Pro. Still building it.',
      stack: 'Swift',
    },
    {
      name: 'Pitch Rush',
      text: 'Arcade football on Roblox.',
      stack: 'Luau',
    },
    {
      name: 'CardIQ',
      text: 'Picks which credit card should pay each of your bills, based on rewards, fees, welcome bonuses and your credit score. Work in progress.',
      stack: 'Python, FastAPI, Next.js',
      image: imgCardiq,
      links: [['github', 'https://github.com/cursingparrot4/HT6-Payment-Optimization']],
    },
    {
      name: 'CourseCraft',
      text: 'Describe the semester you want and it builds a class schedule that fits.',
      stack: 'Node.js, Express',
      image: imgCoursecraft,
      links: [['github', 'https://github.com/joeyhlu/coursecraft']],
    },
  ]],
  ['2025', [
    {
      name: 'ValueDex',
      text: 'Predicts Pokémon card prices from past sales. Over 1,000 people have used it.',
      stack: 'Next.js, FastAPI, scikit-learn, PostgreSQL',
      image: imgValuedex,
      links: [['github', 'https://github.com/jkhatri23/Valuedex']],
    },
    {
      name: 'Visualise It',
      text: "Puts your designs on real objects through a camera. Won the Mayor's Innovation Challenge at QHacks.",
      stack: 'Python, PyTorch, OpenCV',
      links: [['github', 'https://github.com/joeyhlu/visualizeIT']],
    },
    {
      name: 'Quantara',
      text: 'A trading dashboard with live alerts, forecasting and news sentiment.',
      stack: 'Next.js, FastAPI, TensorFlow, Docker',
      image: imgQuantara,
      links: [['github', 'https://github.com/achitaan/Quantara']],
    },
    {
      name: 'ProteccAPI',
      text: 'Stops you from pushing API keys. An npm package and VS Code extension from UofTHacks, 100+ downloads.',
      stack: 'Node.js, React',
      image: imgUofthacks,
      links: [['github', 'https://github.com/joeyhlu/uofthacks']],
    },
    {
      name: 'CoTaxAI',
      text: 'A chat interface for basic tax questions.',
      stack: 'Next.js, Tailwind',
      image: imgCotaxai,
      links: [['github', 'https://github.com/joeyhlu/taxchatbot']],
    },
  ]],
  ['2024 and earlier', [
    {
      name: 'SoundVeil',
      text: 'Hides messages inside sound files.',
      stack: 'React, Node.js',
      image: imgSoundVeil,
      links: [['github', 'https://github.com/joeyhlu/SoundVeil']],
    },
    {
      name: 'Track Site',
      text: 'A bookmark manager with folders.',
      stack: 'React, FastAPI, MySQL',
      image: imgTracksite,
      links: [['github', 'https://github.com/joeyhlu/tracksite']],
    },
    {
      name: 'Stubook',
      text: 'A study planner for iOS and Android, around 100 downloads.',
      stack: 'Flutter, Swift, Kotlin',
      image: imgStubook,
      links: [['github', 'https://github.com/joeyhlu/stubook_master']],
    },
    {
      name: 'This website',
      text: 'Has been through a few versions.',
      stack: 'React',
      links: [['github', 'https://github.com/joeyhlu/website']],
    },
  ]],
];

const Projects = () => (
  <PageLayout title="stuff i've built">
    {years.map(([year, projects]) => (
      <section key={year}>
        <h2>{year}</h2>
        {projects.map(({ name, text, stack, image, links = [] }) => (
          <article className="project" key={name}>
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="project-meta">
                {stack}
                {links.map(([label, url]) => (
                  <React.Fragment key={url}>
                    {' · '}<a href={url} aria-label={`${name}: ${label}`}>{label}</a>
                  </React.Fragment>
                ))}
              </p>
            </div>
            {image && (
              <a className="project-shot" href={image}>
                <img src={image} alt={`${name} screenshot, full size`} loading="lazy" />
              </a>
            )}
          </article>
        ))}
      </section>
    ))}
  </PageLayout>
);

export default Projects;
