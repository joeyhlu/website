import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './PageLayout.css';

const PageLayout = ({ children, title }) => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title ? `${title} · Joey Lu` : 'Joey Lu';
  }, [pathname, title]);

  return (
    <div className="page-container">
      <header className="header">
        <Link to="/" className="logo">joey lu</Link>
        <nav className="nav-links">
          <NavLink to="/about">me</NavLink>
          <NavLink to="/projects">stuff</NavLink>
          <a href="https://www.github.com/joeyhlu">github</a>
          <a href="https://www.linkedin.com/in/joey-lu-451329309/">linkedin</a>
        </nav>
      </header>

      <main className="main-content">
        {title && <h1 className="page-title">{title}</h1>}
        {children}
      </main>

      <footer className="footer">
        <a href="mailto:lujoey886@gmail.com">lujoey886@gmail.com</a>
      </footer>
    </div>
  );
};

export default PageLayout;
