import { timelineData } from '../../data/timelineData';
import SectionHeading from '../shared/SectionHeading';
import GlassCard from '../shared/GlassCard';
import styles from './Timeline.module.css';
import { motion } from 'framer-motion';

export default function Timeline() {
  return (
    <section className={styles.section}>
      <SectionHeading title="Our Journey" subtitle="The Milestones of Us" />
      
      <div className={styles.timelineContainer}>
        <div className={styles.line} />
        
        {timelineData.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={item.id} className={`${styles.item} ${isEven ? styles.left : styles.right}`}>
              <div className={styles.dotContainer}>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                  className={styles.dot}
                >
                  {item.icon}
                </motion.div>
              </div>

              <div className={styles.contentWrapper}>
                <GlassCard className={styles.card}>
                  <span className={styles.date}>{item.date}</span>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.description}>{item.description}</p>
                </GlassCard>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
