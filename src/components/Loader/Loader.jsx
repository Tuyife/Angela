import { useState, useEffect } from 'react';
import styles from './Loader.module.css';
import { motion, AnimatePresence } from 'framer-motion';

const loadingMessages = [
  "Tuning guitar strings...",
  "Gathering starry nights...",
  "Calculating compatibility...",
  "Baking sweet cupcakes...",
  "Writing love letters...",
  "Creating a universe for Angela..."
];

export default function Loader({ onComplete }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);

    const progInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progInterval);
          clearInterval(msgInterval);
          setDone(true);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
    };
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className={styles.heart}
        >
          ❤️
        </motion.div>
        
        <div className={styles.barContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }} />
        </div>

        <div className={styles.textContainer}>
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={styles.message}
            >
              {loadingMessages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {done && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onComplete}
            className={styles.btn}
          >
            Enter Our Universe
          </motion.button>
        )}
      </div>
    </div>
  );
}
