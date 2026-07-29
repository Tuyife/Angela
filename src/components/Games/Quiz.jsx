import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizData } from '../../data/quizData'
import styles from './Games.module.css'

export default function Quiz() {
    const [step, setStep] = useState(0)
    const [score, setScore] = useState(0)
    const [picked, setPicked] = useState(null)
    const done = step >= quizData.length
    const q = quizData[step]

    const choose = (i) => {
        if (picked !== null) return
        setPicked(i)
        if (i === q.answer) setScore((s) => s + 1)
        setTimeout(() => {
            setPicked(null)
            setStep((s) => s + 1)
        }, 900)
    }

    const restart = () => {
        setStep(0)
        setScore(0)
        setPicked(null)
    }

    const verdict =
        score === quizData.length
            ? 'Perfect score — of course you know us this well.'
            : score >= quizData.length / 2
                ? 'Pretty good! We still have stories left to make.'
                : 'A few misses — good excuse for more dates.'

    return (
        <div className={styles.gamePanel}>
            <AnimatePresence mode="wait">
                {!done ? (
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <p className={styles.gameHint}>Question {step + 1} of {quizData.length}</p>
                        <h4 className={styles.quizQuestion}>{q.question}</h4>
                        <div className={styles.quizOptions}>
                            {q.options.map((opt, i) => {
                                const isCorrect = picked !== null && i === q.correctIndex
                                const isWrong = picked === i && i !== q.correctIndex
                                return (
                                    <button
                                        key={i}
                                        className={`${styles.quizOption} ${isCorrect ? styles.correct : ''} ${isWrong ? styles.wrong : ''}`}
                                        onClick={() => choose(i)}
                                    >
                                        {opt}
                                    </button>
                                )
                            })}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.winMessage}
                    >
                        {score} / {quizData.length} — {verdict}
                        <button className={styles.smallBtn} onClick={restart}>Try again</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}