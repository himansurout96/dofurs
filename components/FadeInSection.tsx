'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type FadeInSectionProps = {
  children: ReactNode;
  className?: string;
};

export default function FadeInSection({ children, className = '' }: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${isVisible ? 'animate-fadeUp' : 'opacity-0'} ${className}`}>
      {children}
    </div>
  );
}
