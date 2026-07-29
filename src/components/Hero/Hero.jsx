import styles from './Hero.module.css';
import { motion } from 'framer-motion';

export default function Hero({ onScrollClick }) {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.overlay} />
      
      <div className={styles.content}>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.eyebrow}
        >
          Happy Girlfriend's Day ❤️
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={styles.headline}
        >
          Angela
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className={styles.subline}
        >
          A love letter, built as a website. Every line of code on this page was written with love.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onScrollClick}
          className={styles.cta}
        >
          How it all Started for us
        </motion.button>
      </div>

      <div className={styles.scrollHint}>
        <span />
      </div>
    </section>
  );
}
