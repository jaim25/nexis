import { useEffect, useRef } from 'react';

export default function MouseTrailer() {
  const trailerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trailer = trailerRef.current;
    if (!trailer) return;

    const animateTrailer = (e: MouseEvent, interacting: boolean) => {
      const x = e.clientX - trailer.offsetWidth / 2;
      const y = e.clientY - trailer.offsetHeight / 2;
      
      const keyframes = {
        transform: `translate(${x}px, ${y}px) scale(${interacting ? 2 : 1})`,
      };
      
      trailer.animate(keyframes, { 
        duration: 800, 
        fill: "forwards" 
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const interactable = (e.target as HTMLElement).closest('a, button, input, textarea');
      const interacting = interactable !== null;
      
      animateTrailer(e, interacting);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <div id="cursor-trailer" ref={trailerRef}></div>;
}
