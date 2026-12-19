import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './PageLayout.css';

const PageLayout = ({ children, title }) => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title ? title + ' · Joey Lu' : 'Joey Lu';
  }, [pathname, title]);

  return (
    <div className="page-container">
      <header className="header">
        <Link to="/" className="logo" aria-label="Joey Lu home">JL</Link>
        <nav className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <a href="mailto:lujoey886@gmail.com">Email ↗</a>
        </nav>
      </header>

      {title && <h1 className="page-title">{title}</h1>}

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="footer-links">
          <a href="https://www.github.com/joeyhlu" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/joey-lu-451329309/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:lujoey886@gmail.com">Email</a>
        </div>
        <p>{new Date().getFullYear()} &copy; Joey Lu</p>
      </footer>
    </div>
  );
};

export default PageLayout;
