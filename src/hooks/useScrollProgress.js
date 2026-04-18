import { useState, useEffect } from 'react';

export default function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function updateScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(scrolled);
    }

    window.addEventListener('scroll', updateScroll);
    updateScroll(); // initialise

    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return scrollProgress;
}