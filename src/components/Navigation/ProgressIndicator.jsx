import { useEffect, useState } from 'react';
import styles from './ProgressIndicator.module.css';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'games', label: 'Games' },
  { id: 'finale', label: 'Finale' },
];

export default function ProgressIndicator() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;
      let current = 'hero';
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollY) {
          current = section.id;
        }
      }
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={styles.nav} aria-label="Section navigation">
      {SECTIONS.map((s) => (
        <button
          key={s.id}
          className={`${styles.dot} ${active === s.id ? styles.active : ''}`}
          onClick={() => scrollTo(s.id)}
          aria-label={`Go to ${s.label}`}
          title={s.label}
        />
      ))}
    </nav>
  );
}
