'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Lar Floyd hoppe opp i sirkelen når figuren faktisk kommer til syne.
 *
 * Egen observatør i stedet for data-reveal: Reveal viser alt etter 1,2 sekunder
 * uansett, så hoppet ville skjedd utenfor skjermen. Serveren tegner Floyd på plass;
 * han senkes bare når figuren er under skjermkanten ved lasting, og bare med
 * IntersectionObserver og uten prefers-reduced-motion. Ett hopp, aldri i løkke.
 */
export default function FloydHopp({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hopp, setHopp] = useState<'ned' | 'opp' | undefined>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setHopp('ned');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHopp('opp');
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-hopp={hopp} className={className}>
      {children}
    </div>
  );
}
