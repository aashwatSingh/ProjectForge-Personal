/**
 * @author eLeet Coderz (Team 3)
 * @description Fills its positioned parent with the smoke background. A still CSS picture renders first and
 *   stays wherever the animation cannot or should not run; the canvas only fades in over it.
 * @traces SE-NFR-05
 */
import { useEffect, useRef, useState } from 'react';
import { startSmoke } from './smoke';

export function SmokeBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const stop = canvas.current ? startSmoke(canvas.current) : null;
    setLive(stop !== null);
    return () => stop?.();
  }, []);
  return (
    <div className="bloom absolute inset-0 overflow-hidden" aria-hidden>
      <canvas ref={canvas} className={`h-full w-full transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`} />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050505] to-transparent" />
    </div>
  );
}
