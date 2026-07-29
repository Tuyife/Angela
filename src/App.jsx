import { useState } from 'react';
import Loader from './components/Loader/Loader';
import Hero from './components/Hero/Hero';
import Timeline from './components/Timeline/Timeline';
import Gallery from './components/Gallery/Gallery';
import Reasons from './components/Reasons/Reasons';
import LoveLetter from './components/LoveLetter/LoveLetter';
import LoveCounter from './components/Counter/LoveCounter';
import GamesSection from './components/Games/GamesSection';
import FinalSurprise from './components/FinalSurprise/FinalSurprise';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import EasterEggs from './components/EasterEggs/EasterEggs';
import useLenis from './hooks/useLenis';
import styles from './App.module.css';
import FloatingHearts from './components/Particles/FloatingHearts';
import ProgressIndicator from './components/Navigation/ProgressIndicator';

export default function App() {
  const [loading, setLoading] = useState(true);

  useLenis();

  const scrollToTimeline = () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <div className={styles.appContainer}>
          <FloatingHearts />
          <ProgressIndicator />
          <div className={styles.contentWrapper}>
            <MusicPlayer />
            <Hero onScrollClick={scrollToTimeline} />
            <div id="timeline">
              <Timeline />
            </div>
            <LoveCounter />
            <Gallery />
            <Reasons />
            <LoveLetter />
            <GamesSection />
            <FinalSurprise />
            <EasterEggs />
          </div>
        </div>
      )}
    </>
  );
}
