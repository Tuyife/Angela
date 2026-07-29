import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaXmark, FaChevronLeft, FaChevronRight, FaHeart, FaPlay } from 'react-icons/fa6'
import SectionHeading from '../shared/SectionHeading'
import { galleryData } from '../../data/galleryData'
import styles from './Gallery.module.css'

const VIDEO_EXTS = ['.mp4', '.webm', '.mov', '.avi']

function isVideo(src) {
  return VIDEO_EXTS.some((ext) => src.toLowerCase().endsWith(ext))
}

function label(item) {
  return item.caption || item.title
}

function MediaTile({ item, onOpen }) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 })
  const [playing, setPlaying] = useState(false)

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      ry: (px - 0.5) * 16,
      rx: (0.5 - py) * 16,
      glareX: px * 100,
      glareY: py * 100,
    })
  }

  const reset = () => setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 })

  const handleClick = () => {
    if (item.src && isVideo(item.src)) {
      if (!playing) {
        videoRef.current?.play()
        setPlaying(true)
      } else {
        onOpen(item)
      }
    } else {
      onOpen(item)
    }
  }

  return (
    <motion.button
      ref={ref}
      className={styles.tile}
      onMouseMove={handleMove}
      onMouseLeave={() => { reset(); videoRef.current?.pause(); setPlaying(false) }}
      onClick={handleClick}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        background: item.src ? undefined : item.gradient,
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Open memory: ${label(item)}`}
    >
      {item.src && !isVideo(item.src) && (
        <img src={item.src} alt={label(item)} className={styles.img} loading="lazy" />
      )}
      {item.src && isVideo(item.src) && (
        <>
          <video ref={videoRef} src={item.src} className={styles.video} muted loop playsInline />
          {!playing && <span className={styles.playIcon}><FaPlay /></span>}
        </>
      )}
      <span
        className={styles.glare}
        style={{ background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.25), transparent 55%)` }}
      />
      {!item.src ? (
        <>
          <FaHeart className={styles.placeholderIcon} />
          <span className={styles.tileTitle}>{label(item)}</span>
          <span className={styles.tileDate}>{item.date}</span>
        </>
      ) : (
        <span className={styles.caption}>{label(item)}</span>
      )}
    </motion.button>
  )
}

export default function Gallery() {
  const [active, setActive] = useState(null)
  const modalVideoRef = useRef(null)

  const index = active ? galleryData.findIndex((g) => g.id === active.id) : -1
  const go = (dir) => {
    modalVideoRef.current?.pause()
    const next = (index + dir + galleryData.length) % galleryData.length
    setActive(galleryData[next])
  }

  return (
    <section className={styles.section} id="gallery">
      <div className={styles.inner}>
        <SectionHeading
          eyebrow="Memory Gallery"
          title="Moments Worth Freezing In Time"
          subtitle="A few frames from a story that's still being written."
        />
        <div className={styles.grid}>
          {galleryData.map((item) => (
            <MediaTile key={item.id} item={item} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: active.src ? undefined : active.gradient }}
            >
              {active.src && !isVideo(active.src) && (
                <img src={active.src} alt={label(active)} className={styles.modalImg} />
              )}
              {active.src && isVideo(active.src) && (
                <video ref={modalVideoRef} src={active.src} className={styles.modalVideo} controls autoPlay playsInline />
              )}
              <p className={styles.modalCaption}>{label(active)}</p>
              <p className={styles.modalDesc}>{active.description}</p>
              <button className={styles.closeBtn} onClick={() => setActive(null)} aria-label="Close">
                <FaXmark />
              </button>
              <button className={`${styles.navBtn} ${styles.navLeft}`} onClick={() => go(-1)} aria-label="Previous memory">
                <FaChevronLeft />
              </button>
              <button className={`${styles.navBtn} ${styles.navRight}`} onClick={() => go(1)} aria-label="Next memory">
                <FaChevronRight />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}