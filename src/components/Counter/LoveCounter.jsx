import { useEffect, useState } from 'react';
import SectionHeading from '../shared/SectionHeading';
import styles from './LoveCounter.module.css';

const startDate = new Date('2025-12-27T00:00:00');

export default function LoveCounter() {
  const [timeElapsed, setTimeElapsed] = useState({
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateCounter = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
      let y = startDate.getFullYear();
      let m = startDate.getMonth();
      let d = startDate.getDate() + totalDays;
      while (d > 0) {
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        if (d >= daysInMonth) {
          d -= daysInMonth;
          m++;
          if (m > 11) { m = 0; y++; }
        } else break;
      }
      const months = (y - startDate.getFullYear()) * 12 + m - startDate.getMonth();
      const days = d;
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeElapsed({ months, days, hours, minutes, seconds });
    };

    updateCounter();
    const timer = setInterval(updateCounter, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.section}>
      <SectionHeading title="Time Spent Together" subtitle="Counting Every Moment" />
      
      <div className={styles.grid}>
        <div className={styles.unit}>
          <span className={styles.number}>{timeElapsed.months}</span>
          <span className={styles.label}>Months</span>
        </div>
        <div className={styles.unit}>
          <span className={styles.number}>{timeElapsed.days}</span>
          <span className={styles.label}>Days</span>
        </div>
        <div className={styles.unit}>
          <span className={styles.number}>{String(timeElapsed.hours).padStart(2, '0')}</span>
          <span className={styles.label}>Hours</span>
        </div>
        <div className={styles.unit}>
          <span className={styles.number}>{String(timeElapsed.minutes).padStart(2, '0')}</span>
          <span className={styles.label}>Minutes</span>
        </div>
        <div className={styles.unit}>
          <span className={styles.number}>{String(timeElapsed.seconds).padStart(2, '0')}</span>
          <span className={styles.label}>Seconds</span>
        </div>
      </div>
    </section>
  );
}
