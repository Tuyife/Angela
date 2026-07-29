import { useRef, useState } from 'react'
import { wheelRewards } from '../../data/wheelData'
import styles from './Games.module.css'

const SLICE = 360 / wheelRewards.length

export default function SpinWheel() {
    const [rotation, setRotation] = useState(0)
    const [spinning, setSpinning] = useState(false)
    const [result, setResult] = useState(null)
    const wheelRef = useRef(null)

    const spin = () => {
        if (spinning) return
        setSpinning(true)
        setResult(null)
        const extraSpins = 5 + Math.floor(Math.random() * 3)
        const winningIndex = Math.floor(Math.random() * wheelRewards.length)
        // land the pointer (fixed at top) on the middle of the winning slice
        const targetAngle = 360 * extraSpins + (360 - winningIndex * SLICE - SLICE / 2)
        setRotation((r) => r + targetAngle)
        setTimeout(() => {
            setSpinning(false)
            setResult(wheelRewards[winningIndex])
        }, 4200)
    }

    return (
        <div className={styles.gamePanel}>
            <p className={styles.gameHint}>Spin for a little romantic reward.</p>
            <div className={styles.wheelWrap}>
                <div className={styles.wheelPointer} />
                <div
                    ref={wheelRef}
                    className={styles.wheel}
                    style={{
                        transform: `rotate(${rotation}deg)`,
                        transition: spinning ? 'transform 4.2s cubic-bezier(0.16,0.84,0.44,1)' : 'none',
                        background: `conic-gradient(${wheelRewards
                            .map((r, i) => `${r.color} ${i * SLICE}deg ${(i + 1) * SLICE}deg`)
                            .join(', ')})`,
                    }}
                >
                    {wheelRewards.map((r, i) => (
                        <span
                            key={r.label}
                            className={styles.wheelLabel}
                            style={{ transform: `rotate(${i * SLICE + SLICE / 2}deg)` }}
                        >
                            {r.label}
                        </span>
                    ))}
                </div>
            </div>
            <button className={styles.smallBtn} onClick={spin} disabled={spinning}>
                {spinning ? 'Spinning…' : 'Spin the wheel'}
            </button>
            {result && <p className={styles.wheelResult}>You won: <strong>{result.label}</strong> 🎉</p>}
        </div>
    )
}