import { Button } from '../../components/ui/Button/Button';
import styles from './HeroSection.module.css';
import { useEffect, useState } from 'react';

export const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const [professionIndex, setProfessionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  const professions = ['Desenvolvedor Web', 'Economista', 'Full Stack Developer'];
  const currentProfession = professions[professionIndex];

  // Animação de digitação
  useEffect(() => {
    let charIndex = 0;
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      timeout = setTimeout(function type() {
        setDisplayText(currentProfession.substring(0, charIndex));
        charIndex++;
        if (charIndex <= currentProfession.length) {
          setTimeout(type, 100);
        } else {
          setIsTyping(false);
          setTimeout(() => setIsTyping(true), 2000);
        }
      }, 100);
    } else {
      timeout = setTimeout(function erase() {
        setDisplayText(currentProfession.substring(0, charIndex));
        charIndex--;
        if (charIndex >= 0) {
          setTimeout(erase, 50);
        } else {
          setProfessionIndex((prev) => (prev + 1) % professions.length);
          setIsTyping(true);
        }
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [currentProfession, isTyping]);

  return (
    <section id="home" className={styles.hero}>
      {/* Efeito de partículas atrás do nome */}
      <div className={styles.particleBackground}></div>

      <div className={styles.heroContent}>
        <div className={styles.textAnimation}>
          <h3 className={styles.greeting}>Hello, It's Me</h3>
          <h1 className={styles.name}>
            <span className={styles.firstName}>WILLIAM</span>
            <span className={styles.lastName}>SANHÁ</span>
          </h1>
          
          <div className={styles.professionContainer}>
            <h3>And I'm </h3>
            <div className={styles.typingAnimation}>
              {displayText}
              <span className={styles.cursor}>|</span>
            </div>
          </div>

          <p className={styles.description}>
            Sou economista de profissão e no momento estou em transição de carreira para a área de TI.
          </p>

          <div className={styles.socialMedia}>
            {[
              { icon: 'bxl-github' },
              { icon: 'bxl-linkedin'  },
              { icon: 'bxl-instagram-alt' },
              { icon: 'bxl-twitter'  },
              { icon: 'bxl-facebook-circle' }
            ].map((social) => (
              <a 
                key={social.icon}
                href="#"
                className={styles.socialIcon}
      
              >
                <i className={`bx ${social.icon}`}></i>
              </a>
            ))}
          </div>

          <div className={styles.ctaButtons}>
            <Button variant="primary">
              Download CV <i className="bx bx-download"></i>
            </Button>
            <Button variant="outline">
              Vamos Conversar <i className="bx bx-chat"></i>
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.heroImage}>
        <div className={styles.imageContainer}>
          <div className={styles.orbitalCircle}></div>
          <img 
            src="/src/assets/images/foto sem fundo.png" 
            alt="William Sanhá" 
            className={styles.profileImage}
          />
          <div className={styles.imageGlow}></div>
        </div>
      </div>
    </section>
  );
};