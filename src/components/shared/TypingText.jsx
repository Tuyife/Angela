import { useEffect, useState } from 'react';

export default function TypingText({ text, speed = 50, delay = 0, className = '' }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    let timeoutId;
    setDisplayedText('');

    const type = () => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
        timeoutId = setTimeout(type, speed);
      }
    };

    const delayTimeoutId = setTimeout(type, delay);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(delayTimeoutId);
    };
  }, [text, speed, delay]);

  return <span className={className}>{displayedText}</span>;
}
