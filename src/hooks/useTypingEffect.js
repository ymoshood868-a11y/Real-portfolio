import { useState, useEffect } from "react";

export function useTypingEffect(phrases, startDelay = 1500) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    let timeout;

    const tick = () => {
      if (isDeleting) {
        setDisplayText(current.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else {
        setDisplayText(current.substring(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }
    };

    if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
      timeout = setTimeout(tick, 400);
    } else {
      timeout = setTimeout(tick, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

  // initial delay
  useEffect(() => {
    const t = setTimeout(() => {
      setCharIndex(0);
    }, startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  return displayText;
}
