import { useState, useRef } from 'react';
import SectionHeading from '../shared/SectionHeading';
import TypingText from '../shared/TypingText';
import styles from './LoveLetter.module.css';
import { motion, AnimatePresence } from 'framer-motion';

const PASSWORD = '1856';

export default function LoveLetter() {
  const [step, setStep] = useState('closed');
  const [passwordError, setPasswordError] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = inputRef.current?.value;
    if (val === PASSWORD) {
      setStep('open');
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  return (
    <section className={styles.section}>
      <SectionHeading title="A Special Letter" subtitle="Written for You" />
      
      <div className={styles.envelopeWrapper}>
        <AnimatePresence mode="wait">
          {step === 'closed' && (
            <motion.div
              key="closed"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={() => setStep('password')}
              className={styles.envelope}
              whileHover={{ scale: 1.03 }}
            >
              <div className={styles.heartStamp}>❤️</div>
              <p className={styles.clickPrompt}>Click to Open</p>
            </motion.div>
          )}

          {step === 'password' && (
            <motion.div
              key="password"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={styles.envelope}
            >
              <div className={styles.heartStamp}>🔐</div>
              <p className={styles.clickPrompt}>Enter the passcode</p>
              <form onSubmit={handleSubmit} className={styles.passwordForm}>
                <input
                  ref={inputRef}
                  type="password"
                  className={`${styles.passwordInput} ${passwordError ? styles.passwordError : ''}`}
                  placeholder="* * * *"
                  maxLength={4}
                  autoFocus
                />
                <button type="submit" className={styles.passwordSubmit}>Unlock</button>
              </form>
              {passwordError && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={styles.passwordErrorText}
                >
                  Not quite. Try again.
                </motion.p>
              )}
              <button onClick={() => setStep('closed')} className={styles.backLink}>
                Go back
              </button>
            </motion.div>
          )}

          {step === 'open' && (
            <motion.div
              key="open"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className={styles.letterCard}
            >
              <button onClick={() => setStep('closed')} className={styles.closeBtn}>
                Close Letter
              </button>
              
              <div className={styles.letterContent}>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="My Dearest Angela,"
                    speed={20}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="If I could open my heart and let you see everything inside it, you would understand why your name has become the safest place my soul knows."
                    speed={20}
                    delay={1500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="Before you, I knew what it meant to like someone. But because of you, I finally understand what it means to love. Not the kind of love that fades when life becomes difficult, but the kind that stays, even on the days when words are hard to find and the world feels too heavy to carry."
                    speed={20}
                    delay={3500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="I know there have been moments when you questioned my heart. I know my past has made you wonder if I'll ever hurt you. And if I could erase every fear you've ever carried because of it, I would do it without thinking twice. I can't change yesterday, but I can spend every tomorrow proving that my love for you is real."
                    speed={20}
                    delay={6500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="You are not just the girl I love—you have become a part of the way I breathe, the way I pray, the way I dream. When something good happens, you're the first person I want to tell. When life becomes difficult, you're the first person I wish was beside me. Home isn't a place anymore... it's wherever you are."
                    speed={20}
                    delay={10000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="Sometimes I wonder if you truly know how much you mean to me. You have touched parts of my heart that I didn't even know were still alive. You have made me believe that I can become a better man. Not because you demanded it, but because your love makes me want to deserve you every single day."
                    speed={20}
                    delay={13500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="If one day life breaks me, I hope I can still find my way back to your voice. If one day you feel like giving up on yourself, I hope you remember that there is someone in this world who looks at you and sees a miracle. That someone is me."
                    speed={20}
                    delay={17000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="I don't promise a perfect relationship. I promise something more valuable than perfection—I promise honesty when it's difficult, patience when we're frustrated, loyalty when we're tested, and love even when life isn't easy. I promise to keep choosing you, over and over again."
                    speed={20}
                    delay={20000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="Angela, if there ever comes a day when you doubt your worth, read this letter again. Remember that somewhere in this world is a man whose heart whispers your name in gratitude. A man who thanks God because out of everyone he could have met, he met you."
                    speed={20}
                    delay={23500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="You are my answered prayer. My peace after chaos. My smile on the darkest days. My favorite hello and the hardest goodbye."
                    speed={20}
                    delay={27000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="And if loving you means spending the rest of my life proving how precious you are, then that is a lifetime I'll gladly give."
                    speed={20}
                    delay={29500}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="No matter what tomorrow brings, my heart has already made its choice."
                    speed={20}
                    delay={32000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="It chose you."
                    speed={20}
                    delay={34000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="It still chooses you."
                    speed={20}
                    delay={35000}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="It will keep choosing you."
                    speed={20}
                    delay={36200}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="Forever."
                    speed={20}
                    delay={37400}
                  />
                </p>
                <p className={styles.bodyParagraph}>
                  <TypingText
                    text="I love you with every beat of my heart."
                    speed={20}
                    delay={38400}
                  />
                </p>
                <p className={styles.signature}>
                  <TypingText
                    text="Forever yours, Your Love ❤️"
                    speed={25}
                    delay={40000}
                  />
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
