import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import '../styles/Home.css';

const Home = () => (
  <PageLayout>
    <div className="intro">
      <img src="/PersonalImage.png" alt="Joey Lu" width="520" height="560" />
      <p>
        Hi, I&apos;m Joey. I study computer science at <a href="https://uwaterloo.ca">Waterloo</a>, and
        I&apos;m a software engineering intern at <a href="https://www.telus.com">TELUS</a> and a Claude
        Campus Ambassador at <a href="https://anthropic.com">Anthropic</a>.
      </p>
      <p>
        Right now I&apos;m building Podium, an app for practising public speaking on Apple Vision Pro.
      </p>
    </div>

    <h2>things i&apos;ve built</h2>
    <ul className="plain-list">
      <li>
        <a href="https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu">Stockfish</a>:
        made the #1 chess engine start 79% faster
      </li>
      <li>
        <a href="https://github.com/joeyhlu/okc-muse-kernels">Muse Spark</a>: 2.28× faster decoding and
        2.24× faster serving, for Meta&apos;s GPU kernel competition
      </li>
      <li>
        <a href="https://github.com/joeyhlu/conjecture-disproofs">Number theory</a>: disproved 15
        conjectures and proved one
      </li>
      <li>
        <a href="https://devpost.com/software/tailsignal">PawTrace</a>: finds lost pets, won Hack the North
      </li>
      <li>
        <a href="https://github.com/jkhatri23/Valuedex">ValueDex</a>: predicts Pokémon card prices, 1,000+ users
      </li>
      <li>
        <a href="https://github.com/joeyhlu/visualizeIT">Visualise It</a>: puts your designs on real
        objects, won at QHacks
      </li>
      <li>
        <a href="https://joeyhlu.github.io/notion-oracle/">Notion Oracle</a>: use your Claude or ChatGPT
        subscription inside Notion
      </li>
    </ul>
    <p className="more"><Link to="/projects">everything else</Link></p>

    <h2>previously</h2>
    <ul className="plain-list">
      <li>Statistical developer intern, <a href="https://www.statcan.gc.ca">Statistics Canada</a></li>
      <li>Intern, <a href="https://windscribe.com">Windscribe</a></li>
      <li>Autonomy software, <a href="https://waterlooaerialrobotics.com">Waterloo Aerial Robotics</a></li>
    </ul>
  </PageLayout>
);

export default Home;
