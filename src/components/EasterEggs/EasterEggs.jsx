import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaHeart } from 'react-icons/fa6'
import useConfetti from '../../hooks/useConfetti'
import styles from './EasterEggs.module.css'

/**
 * Ambient surprise layer mounted once at the app root:
 * - clicking any of the floating corner hearts bursts confetti
 * - 10 heart clicks total unlocks a secret message overlay
 * - shooting stars streak across the screen at random intervals
 * - a couple of butterflies drift slowly, purely decorative
 */
export default function EasterEggs() {
    const { burst } = useConfetti()
    // eslint-disable-next-line no-unused-vars
    const [clicks, setClicks] = useState(0)
    const [secretOpen, setSecretOpen] = useState(false)
    const [stars, setStars] = useState([])
    const unlockedRef = useRef(false)

    const handleHeartClick = useCallback(
        (e) => {
            burst(e.clientX, e.clientY)
            setClicks((c) => {
                const next = c + 1
                if (next >= 10 && !unlockedRef.current) {
                    unlockedRef.current = true
                    setTimeout(() => setSecretOpen(true), 300)
                }
                return next
            })
        },
        [burst]
    )

    // Spawn a shooting star every so often
    useEffect(() => {
        const spawn = () => {
            const id = Date.now()
            setStars((s) => [
                ...s,
                { id, top: 5 + Math.random() * 35, left: 60 + Math.random() * 35 },
            ])
            setTimeout(() => setStars((s) => s.filter((st) => st.id !== id)), 1600)
        }
        const interval = setInterval(spawn, 7000)
        const first = setTimeout(spawn, 2500)
        return () => {
            clearInterval(interval)
            clearTimeout(first)
        }
    }, [])

    return (
        <>
            {/* Corner hearts — small, unobtrusive, but clickable everywhere */}
            <div className={styles.cornerHearts} aria-hidden="false">
                <button className={styles.cornerHeart} onClick={handleHeartClick} aria-label="A little surprise">
                    <FaHeart />
                </button>
            </div>

            {/* Shooting stars */}
            <div className={styles.starLayer} aria-hidden="true">
                <AnimatePresence>
                    {stars.map((s) => (
                        <motion.span
                            key={s.id}
                            className={styles.shootingStar}
                            style={{ top: `${s.top}%`, left: `${s.left}%` }}
                            initial={{ opacity: 0, x: 0, y: 0 }}
                            animate={{ opacity: [0, 1, 0], x: -220, y: 140 }}
                            transition={{ duration: 1.3, ease: 'easeIn' }}
                            exit={{ opacity: 0 }}
                        />
                    ))}
                </AnimatePresence>
            </div>

            {/* Floating butterflies */}
            <div className={styles.butterflies} aria-hidden="true">
                <span className={`${styles.butterfly} ${styles.b1}`}>🦋</span>
                <span className={`${styles.butterfly} ${styles.b2}`}>🦋</span>
            </div>

            {/* Secret message, unlocked after 10 heart clicks */}
            <AnimatePresence>
                {secretOpen && (
                    <motion.div
                        className={styles.secretOverlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSecretOpen(false)}
                    >
                        <motion.div
                            className={styles.secretCard}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <FaHeart className={styles.secretIcon} />
                            <h3>You found the secret.</h3>
                            <p>
                                Ten clicks in, just to find this: I love you more than a page full of animations could
                                ever really show. Thank you for finding all my little surprises, today and always.
                            </p>
                            <button className={styles.secretClose} onClick={() => setSecretOpen(false)}>
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}