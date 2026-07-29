import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeartPulse } from 'react-icons/fa6'
import styles from './Games.module.css'

const MESSAGES = [
    { min: 0, text: 'Warming up…' },
    { min: 30, text: 'Getting there.' },
    { min: 60, text: 'Oh, this is real.' },
    { min: 85, text: 'Off the charts. Just like us.' },
    { min: 100, text: 'Maximum love achieved. As expected.' },
]

export default function LoveMeter() {
    const [value, setValue] = useState(72)

    const message = [...MESSAGES].reverse().find((m) => value >= m.min)?.text

    return (
        <div className={styles.gamePanel}>
            <p className={styles.gameHint}>Drag the meter. (Spoiler: it never goes low.)</p>

            <div className={styles.meterTrack}>
                <motion.div
                    className={styles.meterFill}
                    animate={{ height: `${value}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                />
                <FaHeartPulse className={styles.meterIcon} style={{ bottom: `calc(${value}% - 12px)` }} />
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className={styles.meterSlider}
                    aria-label="Love meter"
                />
            </div>

            <p className={styles.meterMessage}>{value}% — {message}</p>
        </div>
    )
}