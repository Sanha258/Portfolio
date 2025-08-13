import { FaCode, FaPalette, FaChartLine } from 'react-icons/fa';
import styles from './ServiceSection.module.css';

export const ServicesSection = () => {
  const services = [
    {
      icon: <FaCode className={styles.serviceIcon} />,
      title: "Web Development",
      description: "Desenvolvimento de aplicações web modernas e responsivas utilizando ReactJS, Node.js, Java e bancos de dados relacionais e não relacionais.",
      link: "/services/web-development"
    },
    {
      icon: <FaPalette className={styles.serviceIcon} />,
      title: "UX/UI Design",
      description: "Criação de interfaces intuitivas, atraentes e centradas no usuário, com foco em usabilidade e experiência.",
      link: "/services/design"
    },
    {
      icon: <FaChartLine className={styles.serviceIcon} />,
      title: "Análise de Dados",
      description: "Coleta, processamento e interpretação de dados para gerar insights estratégicos e apoiar decisões de negócio.",
      link: "/services/data-analysis"
    }
  ];

  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          My <span>Services</span>
        </h2>
        
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <a 
              key={index} 
              href={service.link} 
              className={styles.serviceCard}
            >
              <div className={styles.serviceIconContainer}>
                {service.icon}
              </div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.readMore}>
                Saiba mais <span className={styles.arrow}>→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};