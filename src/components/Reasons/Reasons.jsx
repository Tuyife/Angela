import { reasonsData } from '../../data/reasonsData';
import SectionHeading from '../shared/SectionHeading';
import GlassCard from '../shared/GlassCard';
import styles from './Reasons.module.css';
import { motion } from 'framer-motion';

export default function Reasons() {
  return (
    <section className={styles.section}>
      <SectionHeading title="Reasons I Love You" subtitle="Just a Few of the Infinite" />
      
      <div className={styles.grid}>
        {reasonsData.map((reason, index) => (
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={styles.cardWrapper}
          >
            <GlassCard className={styles.card}>
              <div className={styles.icon}>{reason.icon}</div>
              <h3 className={styles.title}>{reason.title}</h3>
              <p className={styles.description}>{reason.description}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
