import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaSpotify, FaAnglesDown, FaAnglesUp, FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import styles from './MusicPlayer.module.css'

const TRACKS = [
  { id: '72IwoG8tqvIWV10IHjpNNA', name: 'Dynamite', artist: 'BTS' },
  { id: '68lbSrXDORS51pmyjZv712', name: 'Speechless', artist: 'Dan + Shay' },
]

export default function MusicPlayer() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const track = TRACKS[index]

  const prev = () => setIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length)
  const next = () => setIndex((i) => (i + 1) % TRACKS.length)

  return (
    <div className={styles.wrapper}>
      <button className={styles.toggle} onClick={() => setOpen((o) => !o)} aria-label="Toggle music player">
        <FaSpotify className={styles.spotifyIcon} />
        <span className={styles.toggleLabel}>{open ? 'Close' : 'Our Song'}</span>
        {open ? <FaAnglesDown /> : <FaAnglesUp />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.player}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className={styles.header}>
              <button className={styles.nav} onClick={prev} aria-label="Previous track"><FaChevronLeft /></button>
              <div className={styles.info}>
                <span className={styles.trackName}>{track.name}</span>
                <span className={styles.artist}>{track.artist}</span>
              </div>
              <button className={styles.nav} onClick={next} aria-label="Next track"><FaChevronRight /></button>
            </div>
            <iframe
              key={track.id}
              src={`https://open.spotify.com/embed/track/${track.id}?utm_source=generator`}
              width="100%"
              height="80"
              frameBorder="0"
              allow="clipboard-write; encrypted-media; picture-in-picture"
              title={track.name}
              loading="lazy"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
