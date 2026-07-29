import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaHeart, FaHeartCircleCheck, FaGift, FaStar, FaCrown, FaRing } from 'react-icons/fa6'
import styles from './Games.module.css'

const ICONS = [FaHeart, FaHeartCircleCheck, FaGift, FaStar, FaCrown, FaRing]

function shuffle(arr) {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
            ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
}

function buildDeck() {
    const pairs = ICONS.flatMap((Icon, i) => [
        { id: `${i}-a`, pairId: i, Icon },
        { id: `${i}-b`, pairId: i, Icon },
    ])
    return shuffle(pairs)
}

export default function MemoryGame() {
    const [deck, setDeck] = useState(buildDeck)
    const [flipped, setFlipped] = useState([])
    const [matched, setMatched] = useState([])
    const [won, setWon] = useState(false)
    const lock = useRef(false)

    useEffect(() => {
        if (flipped.length !== 2 || lock.current) return
        lock.current = true
        const [a, b] = flipped
        const cardA = deck.find((c) => c.id === a)
        const cardB = deck.find((c) => c.id === b)
        const isMatch = cardA && cardB && cardA.pairId === cardB.pairId
        const timeout = setTimeout(() => {
            if (isMatch) {
                setMatched((prev) => {
                    const next = [...prev, cardA.pairId]
                    if (next.length === ICONS.length) {
                        setWon(true)
                    }
                    return next
                })
            }
            setFlipped([])
            lock.current = false
        }, 700)
        return () => {
            clearTimeout(timeout)
            lock.current = false
        }
    }, [flipped, deck])

    const handleFlip = (id) => {
        if (lock.current || flipped.length === 2) return
        const card = deck.find((c) => c.id === id)
        if (!card || flipped.includes(id) || matched.includes(card.pairId)) return
        setFlipped((f) => [...f, id])
    }

    const reset = () => {
        setDeck(buildDeck())
        setFlipped([])
        setMatched([])
        setWon(false)
        lock.current = false
    }

    return (
        <div className={styles.gamePanel}>
            <div className={styles.gameHeader}>
                <p className={styles.gameHint}>Match every pair to unlock a little message.</p>
                <span className={styles.moves}>{matched.length} / {ICONS.length}</span>
            </div>

            <div className={styles.memoryGrid}>
                {deck.map((card) => {
                    const faceUp = flipped.includes(card.id) || matched.includes(card.pairId)
                    const Icon = card.Icon
                    return (
                        <button
                            key={card.id}
                            className={`${styles.memoryCard} ${faceUp ? styles.memoryCardFlipped : ''}`}
                            onClick={() => handleFlip(card.id)}
                            aria-label="Memory card"
                        >
                            <span className={styles.memoryCardInner}>
                                <span className={styles.memoryFront}>❤</span>
                                <span className={styles.memoryBack}><Icon /></span>
                            </span>
                        </button>
                    )
                })}
            </div>

            {won && (
                <motion.div
                    className={styles.winMessage}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    You found every pair — just like I found you. 💛
                    <button className={styles.smallBtn} onClick={reset}>Play again</button>
                </motion.div>
            )}
        </div>
    )
}