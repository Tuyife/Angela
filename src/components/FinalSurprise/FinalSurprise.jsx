import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaHeart, FaArrowUp } from 'react-icons/fa6'
import useConfetti from '../../hooks/useConfetti'
import styles from './FinalSurprise.module.css'

export default function FinalSurprise() {
    const [revealed, setRevealed] = useState(false)
    const [showMessage, setShowMessage] = useState(false)
    const { firework, heartRain } = useConfetti()
    const fireworkTimers = useRef([])

    const trigger = () => {
        setRevealed(true)

        // A few staggered fireworks across the screen
        const spots = [
            [0.25, 0.3], [0.7, 0.25], [0.5, 0.45], [0.35, 0.6], [0.65, 0.55],
        ]
        spots.forEach(([xr, yr], i) => {
            const t = setTimeout(() => {
                firework(xr * window.innerWidth, yr * window.innerHeight)
            }, 400 + i * 450)
            fireworkTimers.current.push(t)
        })

        fireworkTimers.current.push(setTimeout(() => heartRain(), 900))
        fireworkTimers.current.push(setTimeout(() => heartRain(), 2400))
        fireworkTimers.current.push(setTimeout(() => setShowMessage(true), 1400))
    }

    return (
        <section className={styles.section} id="finale">
            {!revealed && (
                <div className={styles.pre}>
                    <span className={styles.preEyebrow}>The Last Chapter</span>
                    <h2 className={styles.preTitle}>One Last Surprise</h2>
                    <motion.button
                        className={styles.finalBtn}
                        onClick={trigger}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        animate={{
                            boxShadow: [
                                '0 0 30px rgba(212,175,55,0.4)',
                                '0 0 55px rgba(255,107,158,0.55)',
                                '0 0 30px rgba(212,175,55,0.4)',
                            ],
                        }}
                        transition={{ boxShadow: { duration: 2.4, repeat: Infinity } }}
                    >
                        One Last Surprise ❤
                    </motion.button>
                </div>
            )}

            <AnimatePresence>
                {revealed && (
                    <motion.div
                        className={styles.blackout}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <AnimatePresence>
                            {showMessage && (
                                <motion.div
                                    className={styles.messageWrap}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <motion.div
                                        className={styles.glowHeart}
                                        animate={{ scale: [1, 1.12, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        <FaHeart />
                                    </motion.div>

                                    <div className={styles.finalText}>
                                        <p>Before you close this letter, I want you to do one thing for me.</p>
                                        <p>Place your hand over your heart.</p>
                                        <p>Can you feel it beating?</p>
                                        <p>Mine does the same every time I think about you.</p>
                                        <p>So whenever life gets difficult, whenever you feel alone, whenever you wonder if anyone truly loves you, remember this moment.</p>
                                        <p>Somewhere in this world, there is a man who thanks God every day because you exist.</p>
                                        <p>And if I had one wish left in this life, it wouldn't be for money, success, or anything this world could offer.</p>
                                        <p>It would simply be this...</p>
                                        <p>That one day, after all the laughter, the tears, the prayers, and the years, I'd still be the one holding your hand.</p>
                                        <p>Because loving you has been the greatest privilege of my life.</p>
                                        <p>I love you, Angela.</p>
                                        <p>Always.</p>
                                    </div>

                                    <p className={styles.signature}>
                                        Your Man, Tuyife
                                    </p>

                                    <motion.button
                                        className={styles.backBtn}
                                        onClick={() => {
                                            setRevealed(false);
                                            setShowMessage(false);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1, duration: 0.8 }}
                                    >
                                        <FaArrowUp /> Back to the Beginning
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}