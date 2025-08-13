import { useState } from 'react';
import styles from './AboutSection.module.css';
import { FaReact, FaJava, FaPython, FaJs, FaDocker, FaDatabase, FaNodeJs } from 'react-icons/fa';
import { SiPostgresql, SiMysql } from 'react-icons/si';

export const AboutSection = () => {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const technologies = [
    { icon: <FaReact size={40} />, name: 'ReactJS' },
    { icon: <FaJava size={40} />, name: 'Java' },
    { icon: <FaPython size={40} />, name: 'Python' },
    { icon: <FaJs size={40} />, name: 'JavaScript' },
    { icon: <FaDocker size={40} />, name: 'Docker' },
    { icon: <SiPostgresql size={40} />, name: 'PostgreSQL' },
    { icon: <SiMysql size={40} />, name: 'MySQL' },
    { icon: <FaNodeJs size={40} />, name: 'Node.js' }
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.techContainer}>
        <h2 className={styles.techTitle}>Minhas <span>Tecnologias</span></h2>
        <div className={styles.techGrid}>
          {technologies.map((tech) => (
            <div 
              key={tech.name}
              className={styles.techCard}
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
            >
              <div className={`${styles.techIcon} ${hoveredTech === tech.name ? styles.hovered : ''}`}>
                {tech.icon}
              </div>
              {hoveredTech === tech.name && (
                <span className={styles.techTooltip}>{tech.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bioContainer}>
        <div className={styles.bioContent}>
          <h2 className={styles.bioTitle}>Sobre <span>Mim</span></h2>
          <div className={styles.bioText}>
            <p>
              Sou <strong>William Sanhá</strong>, formado em Economia e estudante de Análise e 
              Desenvolvimento de Sistemas, com foco em desenvolvimento Java, ReactJS e soluções 
              de dados.
            </p>
            <p>
              Tenho experiência em gestão de equipes, implementação de soluções tecnológicas e 
              desenvolvimento de aplicações seguras e escaláveis.
            </p>
            <p>
              Minha jornada combina lógica, criatividade e compromisso com resultados, unindo 
              conhecimentos de tecnologia, negócios e sustentabilidade.
            </p>
          </div>
          <div className={styles.bioHighlights}>
            <div className={styles.highlightItem}>
              <span className={styles.highlightNumber}>2+</span>
              <span className={styles.highlightText}>Anos de Experiência</span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightNumber}>8+</span>
              <span className={styles.highlightText}>Projetos Completos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};