import React, { useState, useEffect, useCallback, useRef } from 'react';
import PageLayout from '../components/PageLayout';
import imgPawtrace from '../assets/project-previews/pawtrace.webp';
import imgCardiq from '../assets/project-previews/cardiq.png';
import imgValuedex from '../assets/project-previews/valuedex.png';
import imgQuantara from '../assets/project-previews/quantara.png';
import imgCoursecraft from '../assets/project-previews/coursecraft.webp';
import imgQhacks from '../assets/project-previews/qhacks2025.webp';
import imgUofthacks from '../assets/project-previews/uofthacks.webp';
import imgTracksite from '../assets/project-previews/tracksite.webp';
import imgSoundVeil from '../assets/project-previews/SoundVeil.webp';
import imgStubook from '../assets/project-previews/stubook_master.webp';
import imgWebsite from '../assets/project-previews/website.webp';
import imgNotionOracle from '../assets/project-previews/notion-oracle.png';
import imgCotaxai from '../assets/project-previews/cotaxai.jpg';
import '../styles/Projects.css';

// A project needs either `image` (a screenshot) or `tile` (a text preview for
// projects with nothing to screenshot). `detail`, `repoUrl` and `demoUrl` are optional.
const projects = [
  {
    id: 'stockfish',
    name: 'Stockfish',
    repoUrl: 'https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu',
    demoUrl: 'https://github.com/official-stockfish/Stockfish/pull/7488',
    demoLabel: 'Elo patch',
    tile: { title: '+3.2 Elo', caption: 'and 79% faster startup' },
    description: 'Made Stockfish, the #1 chess engine on CCRL Blitz, 3.2 Elo stronger and 79% faster to start.',
    detail:
      'Six merged patches. One stops GCC from keeping duplicate copies of the neural network’s accumulator registers, which makes search about 1% faster on GCC builds and measured +3.2 Elo over 28,960 test games. Four speed up loading the network: collapsing shared memory into huge pages before writing the network, reading the layer weights in bulk, using large pages for the temporary copy, and loading the network straight into shared memory. Together they cut startup on Linux from 267 ms to 57 ms on an i7-11700F. The last fixes a NUMA configuration bug that could make Stockfish exit on Linux or write outside an array on Windows.',
    tags: ['C++', 'Linux', 'NUMA'],
  },
  {
    id: 'muse-spark-kernels',
    name: 'Muse Spark Kernel Challenge',
    repoUrl: 'https://github.com/joeyhlu/okc-muse-kernels',
    tile: { title: '2.28×', caption: 'decode-layer speedup on an H200' },
    description:
      'Optimized Muse Spark for 2.28× faster decode-layer execution on one H200 and 2.24× faster serving on eight H200s.',
    detail:
      'Open Kernel Challenge 2026. Kernel track: CUDA kernels for one decode step of a Muse Spark Open layer (an 816B MoE with NVFP4 experts) on an NVIDIA H200, covering dense BF16 projections, grouped MoE kernels that dequantize the NVFP4 weights in registers, attention decode over the FP8 KV cache, and fused norms and residuals. Final score 2.28× over the reference implementation, with 13 of 13 checks passing. Serving track: SGLang patches that ran 2.24× faster than stock on 8 H200s.',
    tags: ['CUDA', 'Python', 'SGLang'],
  },
  {
    id: 'pawtrace',
    name: 'PawTrace',
    repoUrl: 'https://github.com/joeyhlu/htn',
    demoUrl: 'https://devpost.com/software/tailsignal',
    demoLabel: 'Devpost',
    image: imgPawtrace,
    description: 'Missing-pet search platform. Hack the North winner.',
    detail:
      'PawTrace combines community sightings and available camera footage to determine where a lost pet is most likely to be, turning scattered reports into a focused search area on a live map.',
    tags: ['Python', 'Elasticsearch', 'Node.js'],
  },
  {
    id: 'number-theory',
    name: 'Number Theory',
    repoUrl: 'https://github.com/joeyhlu/conjecture-disproofs',
    tile: { title: '15', caption: 'conjectures disproved, 1 proved' },
    description: 'Disproved 15 number theory conjectures and proved one. Each result comes with a Python verifier.',
    detail: 'The collection covers sums of integers, prime factors of binomial coefficients, and bounds on prime counts. Each write-up includes a proof or a counterexample and a script you can run using only the Python standard library.',
    tags: ['Python', 'Lean 4'],
  },
  {
    id: 'valuedex',
    name: 'ValueDex',
    repoUrl: 'https://github.com/jkhatri23/Valuedex',
    image: imgValuedex,
    description: 'Pokémon card value predictor that uses historical market data and ML to forecast prices. 1,000+ users.',
    detail:
      'Full-stack app: Next.js 14, TypeScript, Tailwind, Recharts on the frontend; FastAPI, SQLAlchemy, Pandas, scikit-learn on the backend. SQLite for dev, PostgreSQL for prod. Search cards, price history, predictions, and investment-style ratings via a documented API.',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'ML', 'PostgreSQL'],
  },
  {
    id: 'notion-oracle',
    name: 'Notion Oracle',
    repoUrl: 'https://github.com/joeyhlu/notion-oracle',
    demoUrl: 'https://joeyhlu.github.io/notion-oracle/',
    demoLabel: 'Download',
    image: imgNotionOracle,
    description:
      'AI assistant for Notion that runs on your own Claude or ChatGPT subscription. No Notion AI add-on, no API credits.',
    detail:
      'Ask in plain language and it reads, writes, and edits your Notion pages in place. The desktop app for Mac, Windows, and Linux is a floating overlay next to Notion that uses your Claude or ChatGPT sign-in and reaches the whole workspace through a Notion integration. There is also a browser extension for Chrome, Edge, Brave, and Arc that adds an AI menu and a chat window inside notion.so.',
    tags: ['TypeScript', 'Electron', 'Chrome Extension'],
  },
  {
    id: 'podium',
    name: 'Podium',
    tile: { title: 'Podium', caption: 'In progress' },
    description: 'Public speaking practice in VR for Apple Vision Pro. Currently building.',
    tags: ['Swift', 'visionOS'],
  },
  {
    id: 'visualise-it',
    name: 'Visualise It',
    repoUrl: 'https://github.com/joeyhlu/visualizeIT',
    image: imgQhacks,
    description: 'Real-time design visualisation with GenAI. QHacks Best Mayor\'s Innovation Challenge.',
    detail:
      'Python pipeline with PyTorch, OpenCV, and Hugging Face; LLM/GenAI APIs for generative features; dynamic masking from pose landmarks, segmentation, and contours with homography for aligned real-time overlays.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'Hugging Face'],
  },
  {
    id: 'cardiq',
    name: 'CardIQ',
    repoUrl: 'https://github.com/cursingparrot4/HT6-Payment-Optimization',
    image: imgCardiq,
    description: 'Work in progress. Routes recurring payments to the best card for your priorities: rewards, credit score, welcome bonuses, fees, and risk.',
    detail:
      'You set a priority order for your bills, and CardIQ compares your cards on rewards, bonus progress, fees, utilization, available credit, and risk. You can also describe your goals in plain language, like keeping utilization low before a mortgage application.',
    tags: ['Python', 'FastAPI', 'Next.js', 'TypeScript'],
  },
  {
    id: 'quantara',
    name: 'Quantara',
    repoUrl: 'https://github.com/achitaan/Quantara',
    image: imgQuantara,
    description: 'Full-stack trading platform with real-time WebSocket alerts, sentiment analysis, and Dockerized microservices.',
    detail:
      'FastAPI backend for cashflow, forecasting, anomaly detection, Plaid, and streaming alerts; React/Next.js dashboards and chatbots; Dockerized ingestion, sentiment, and execution services for low-latency workflows.',
    tags: ['TypeScript', 'Next.js', 'FastAPI', 'Docker', 'TensorFlow'],
  },
  {
    id: 'coursecraft',
    name: 'CourseCraft',
    repoUrl: 'https://github.com/joeyhlu/coursecraft',
    image: imgCoursecraft,
    description: 'Say what you want and get a clean, optimized class schedule back.',
    detail:
      'Describe the semester you want, like no 8 AMs or no back-to-backs, and CourseCraft builds a schedule without conflicts. No clicking through dropdowns or testing sections by hand.',
    tags: ['Node.js', 'Express', 'JavaScript'],
  },
  {
    id: 'proteccapi',
    name: 'ProteccAPI',
    repoUrl: 'https://github.com/joeyhlu/uofthacks',
    image: imgUofthacks,
    description: 'NPM package and VSCode extension for API key security. 100+ downloads.',
    detail:
      'Developer tooling to reduce accidental key leaks in repos and local workflows; shipped as an NPM package and editor integration for UofTHacks 12.',
    tags: ['Node.js', 'React', 'CSS'],
  },
  {
    id: 'pitch-rush',
    name: 'Pitch Rush',
    tile: { title: 'Pitch Rush', caption: 'Roblox game' },
    description: 'Arcade football on Roblox.',
    tags: ['Roblox', 'Luau'],
  },
  {
    id: 'cotaxai',
    name: 'CoTaxAI',
    repoUrl: 'https://github.com/joeyhlu/taxchatbot',
    image: imgCotaxai,
    description: 'Tax assistant chat interface that answers basic tax questions.',
    detail:
      'Chat UI for basic tax questions, built with Next.js, Tailwind CSS, and the AI SDK React hooks. Quick-reply chips cover topics like tax brackets, W-2 forms, the standard deduction, and filing statuses.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'tracksite',
    name: 'Track Site',
    repoUrl: 'https://github.com/joeyhlu/tracksite',
    image: imgTracksite,
    description: 'Bookmark manager for saving and organising links in folders.',
    detail:
      'Save links quickly and sort them into folders. The backend is FastAPI with a MySQL database.',
    tags: ['React', 'FastAPI', 'MySQL'],
  },
  {
    id: 'soundveil',
    name: 'SoundVeil',
    repoUrl: 'https://github.com/joeyhlu/SoundVeil',
    image: imgSoundVeil,
    description: 'Audio steganography that hides messages inside sound files.',
    detail:
      'React and Node.js tooling to embed and recover hidden payloads in audio; explores encoding strategies and a simple UI for experimenting with steganography on WAV or browser-friendly formats.',
    tags: ['React', 'Node.js'],
  },
  {
    id: 'stubook',
    name: 'Stubook',
    repoUrl: 'https://github.com/joeyhlu/stubook_master',
    image: imgStubook,
    description: 'Cross-platform study app for iOS and Android. ~100 downloads.',
    detail:
      'Mobile study companion built with Flutter and native pieces (Swift/Kotlin) where needed; local and cloud-friendly patterns for notes, decks, and session tracking with a NoSQL-oriented data model.',
    tags: ['Swift', 'Flutter', 'Kotlin', 'NoSQL'],
  },
  {
    id: 'personal-website',
    name: 'Personal Website',
    repoUrl: 'https://github.com/joeyhlu/website',
    image: imgWebsite,
    description: 'This portfolio, built with React.',
    detail:
      'Built with React and hosted on GitHub Pages.',
    tags: ['React', 'JavaScript'],
  },
];

// Stands in for a screenshot. Decorative: the project name is in the heading next to it.
const ProjectTile = ({ tile, className = '' }) => (
  <div className={`project-tile ${className}`.trim()} aria-hidden="true">
    <span className="project-tile-title">{tile.title}</span>
    {tile.caption && <span className="project-tile-caption">{tile.caption}</span>}
  </div>
);

const Projects = () => {
  const [openId, setOpenId] = useState(null);

  const closeRef = useRef(null);
  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => {
    if (!openId) return undefined;
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKey = e => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus();
    };
  }, [openId, close]);

  const openProject = projects.find(p => p.id === openId);

  return (
    <PageLayout title="Projects">
      <div className="projects-grid">
        {projects.map(project => (
          <button
            key={project.id}
            type="button"
            className="project-card"
            data-project={project.id}
            onClick={() => setOpenId(project.id)}
          >
            <div className="project-card-img">
              {project.image ? (
                <img src={project.image} alt={`${project.name} preview`} loading="lazy" />
              ) : (
                <ProjectTile tile={project.tile} />
              )}
            </div>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.description}</p>
            <p className="project-tags">{project.tags.join(', ')}</p>
          </button>
        ))}
      </div>

      {openProject && (
        <div className="project-modal-backdrop" onClick={close}>
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={e => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="project-modal-close" onClick={close} aria-label="Close">
              &times;
            </button>
            {openProject.image ? (
              <img src={openProject.image} alt={`${openProject.name} preview`} className="project-modal-img" />
            ) : (
              <ProjectTile tile={openProject.tile} className="project-tile--modal" />
            )}
            <div className="project-modal-body">
              <h2 id="project-modal-title">{openProject.name}</h2>
              <p className="project-desc">{openProject.description}</p>
              {openProject.detail && <p className="project-detail">{openProject.detail}</p>}
              <p className="project-tags">{openProject.tags.join(', ')}</p>
              {(openProject.repoUrl || openProject.demoUrl) && (
                <div className="project-panel-links">
                  {openProject.repoUrl && (
                    <a href={openProject.repoUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
                  )}
                  {openProject.demoUrl && (
                    <a href={openProject.demoUrl} target="_blank" rel="noopener noreferrer">
                      {openProject.demoLabel || 'Live site'}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default Projects;
