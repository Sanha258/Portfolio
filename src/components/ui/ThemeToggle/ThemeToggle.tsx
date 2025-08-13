import { useTheme } from '../../../contexts/ThemeContext'; // Ou use '@contexts/ThemeContext' se configurou aliases
import styles from './ThemeToggle.module.css';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button 
      className={styles.toggleButton}
      onClick={toggleTheme}
      aria-label={`Alternar para modo ${theme === 'light' ? 'escuro' : 'claro'}`}
      aria-pressed={theme === 'dark'}
    >
      <span className={styles.icon}>
        {theme === 'light' ? '🌙' : '☀️'}
      </span>
    </button>
  );
};