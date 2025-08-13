import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './Footer.module.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Logo/Nome */}
        <div className={styles.brand}>
          <span className={styles.logoW}>W</span>
          <span className={styles.logoS}>S</span>
        </div>

        {/* Links de navegação */}
        <nav className={styles.navLinks}>
          <a href="#about" className={styles.navLink}>Sobre</a>
          <a href="#services" className={styles.navLink}>Serviços</a>
          <a href="#projects" className={styles.navLink}>Projetos</a>
          <a href="#contact" className={styles.navLink}>Contato</a>
        </nav>

        {/* Informações de contato */}
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <FaEnvelope className={styles.contactIcon} />
            <a href="mailto:williamsanha258@gmail.com" className={styles.contactText}>
              williamsanha258@gmail.com
            </a>
          </div>
          <div className={styles.contactItem}>
            <FaPhone className={styles.contactIcon} />
            <a href="tel:+5548988537458" className={styles.contactText}>
              +55 (48) 98853-7458
            </a>
          </div>
          <div className={styles.contactItem}>
            <FaMapMarkerAlt className={styles.contactIcon} />
            <span className={styles.contactText}>
              Florianópolis, Santa Catarina
            </span>
          </div>
        </div>

        {/* Redes sociais */}
        <div className={styles.socialLinks}>
          <a href="https://github.com/seuuser" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialIcon}>
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/seuuser" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialIcon}>
            <FaLinkedin />
          </a>
          <a href="https://twitter.com/seuuser" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className={styles.socialIcon}>
            <FaTwitter />
          </a>
          <a href="https://instagram.com/seuuser" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialIcon}>
            <FaInstagram />
          </a>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          &copy; {currentYear} William Sanhá. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};