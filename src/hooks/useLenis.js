import { useEffect } from 'react';

export default function useLenis() {
  useEffect(() => {
    const html = document.documentElement;
    const originalScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'smooth';
    return () => {
      html.style.scrollBehavior = originalScrollBehavior;
    };
  }, []);
}
