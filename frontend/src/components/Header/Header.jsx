import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Header/Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const headerClasses = `main-header ${isHomePage ? 'transparent-header' : ''}`;

  // Controlar scroll do body quando menu abrir
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }

    // Cleanup
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={headerClasses}>
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/" onClick={closeMenu}>PARKMOVEIS</Link>
        </div>

        {/* Botão Hambúrguer */}
        <button
          className={`hamburger-icon ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Abrir menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Menu Desktop */}
        <nav className="desktop-menu">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/catalogo">Catálogo</Link>
            </li>
            <li>
              <Link to="/sobre">Sobre Nós</Link>
            </li>
            <li>
              <Link to="/contato">Contato</Link>
            </li>
          </ul>
          <div className="header-actions">
            <a
              href="https://wa.me/5516991480055"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fale Conosco
            </a>
          </div>
        </nav>

        {/* Menu Mobile */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <nav className="nav-mobile">
            <ul>
              <li>
                <Link to="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/catalogo" onClick={closeMenu}>
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/sobre" onClick={closeMenu}>
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/contato" onClick={closeMenu}>
                  Contato
                </Link>
              </li>
            </ul>
            <div className="header-actions-mobile">
              <a
                href="https://wa.me/5516991480055"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Fale Conosco
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;