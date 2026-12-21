import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

const About = () => (
  <PageLayout title="me">
    <p>
      I&apos;m a computer science student at the <a href="https://uwaterloo.ca">University of Waterloo</a>.
      I&apos;m currently a software engineering intern at <a href="https://www.telus.com">TELUS</a> and a
      Claude Campus Ambassador with <a href="https://anthropic.com">Anthropic</a>.
    </p>
    <p>
      Before that I was at <a href="https://www.statcan.gc.ca">Statistics Canada</a>, moving old analytics
      code to Python and running ML on labour data. At <a href="https://windscribe.com">Windscribe</a> I
      built LLM support tools and Go services, and at{' '}
      <a href="https://waterlooaerialrobotics.com">Waterloo Aerial Robotics</a> I worked on autonomy software.
    </p>

    <h2>lately</h2>
    <p>
      I&apos;ve been sending patches to{' '}
      <a href="https://github.com/official-stockfish/Stockfish/commits/master/?author=joeyhlu">Stockfish</a> to
      make it start faster, and I wrote CUDA kernels for the{' '}
      <a href="https://github.com/joeyhlu/okc-muse-kernels">Muse Spark kernel challenge</a>. I also got a
      Kaggle bronze in a simulation competition with about 9,600 teams.
    </p>
    <p>
      The rest is in <Link to="/projects">stuff i&apos;ve built</Link>.
    </p>

    <h2>what i use</h2>
    <p>
      Mostly Python, TypeScript and C++, plus Java, Go, Swift and SQL. For apps, React, Next.js, FastAPI,
      Node, Flutter and Postgres. For ML, PyTorch.
    </p>

    <h2>say hi</h2>
    <p>
      I&apos;m always happy to chat about internships, projects or ideas.{' '}
      <a href="mailto:lujoey886@gmail.com">Email me</a>.
    </p>
  </PageLayout>
);

export default About;
