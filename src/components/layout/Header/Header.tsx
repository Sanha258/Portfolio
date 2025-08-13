import React, { useEffect } from 'react';
import styles from './Header.module.css';

export const Header = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeLink, setActiveLink] = React.useState('home');
  const [scrolled, setScrolled] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', checkIfMobile);
    
    checkIfMobile();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  const handleNavClick = (link: string, e: React.MouseEvent) => {
    e.preventDefault();
    setActiveLink(link);
    setMenuOpen(false);
    
    const section = document.getElementById(link);
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      {/* Logo */}
      <a href="#" className={styles.logo}>
        <span className={styles.logoW}>W</span>
        <span className={styles.logoS}>S</span>
      </a>

      {/* Ícone do menu mobile */}
      {isMobile && (
        <i 
          className={`bx bx-menu ${styles.menuIcon}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        ></i>
      )}

      {/* Navegação */}
      <nav className={`${styles.navbar} ${menuOpen ? styles.show : ''}`}>
        <a 
          href="#home" 
          className={activeLink === 'home' ? styles.active : ''}
          onClick={(e) => handleNavClick('home', e)}
        >
          Home
        </a>
        <a 
          href="#about" 
          className={activeLink === 'about' ? styles.active : ''}
          onClick={(e) => handleNavClick('about', e)}
        >
          About
        </a>
        <a 
          href="#services" 
          className={activeLink === 'services' ? styles.active : ''}
          onClick={(e) => handleNavClick('services', e)}
        >
          Services
        </a>
        <a 
          href="#contact" 
          className={activeLink === 'contact' ? styles.active : ''}
          onClick={(e) => handleNavClick('contact', e)}
        >
          Contact
        </a>
      </nav>
    </header>
  );
};