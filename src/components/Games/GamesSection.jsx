import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '../shared/SectionHeading'
import GlassCard from '../shared/GlassCard'
import MemoryGame from './MemoryGame'
import Quiz from './Quiz'
import SpinWheel from './SpinWheel'
import LoveMeter from './LoveMeter'
import styles from './Games.module.css'

const TABS = [
    { id: 'memory', label: 'Memory Match', Component: MemoryGame },
    { id: 'quiz', label: 'Know Me?', Component: Quiz },
    { id: 'wheel', label: 'Spin the Wheel', Component: SpinWheel },
    { id: 'meter', label: 'Love Meter', Component: LoveMeter },
]

export default function GamesSection() {
    const [active, setActive] = useState('memory')
    const ActiveComponent = TABS.find((t) => t.id === active).Component

    return (
        <section className={styles.section} id="games">
            <div className={styles.inner}>
                <SectionHeading
                    eyebrow="Just For Fun"
                    title="A Few Games, Because We're Playful Too"
                    subtitle="Not everything about love has to be serious."
                />

                <div className={styles.tabs}>
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            className={`${styles.tab} ${active === tab.id ? styles.tabActive : ''}`}
                            onClick={() => setActive(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <GlassCard accent="gold" className={styles.stage}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <ActiveComponent />
                        </motion.div>
                    </AnimatePresence>
                </GlassCard>
            </div>
        </section>
    )
}