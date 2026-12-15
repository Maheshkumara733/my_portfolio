import { useEffect, useRef } from 'react';
import { clamp } from '../../utils/helpers';

/**
 * Makes the head and pupils follow the pointer.
 * Writes SVG transforms directly (no React re-render per mouse move).
 */
export function useLookAt({ anchorRef, headRef, pupilsRef, idleTargetRef }) {
  const pointer = useRef({ x: 0, y: 0, lastMove: 0 });
  const current = useRef({ nx: 0, ny: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY, lastMove: performance.now() };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const anchor = anchorRef.current;
      const head = headRef.current;
      const pupils = pupilsRef.current;
      if (!anchor || !head || !pupils) return;

      let tx;
      let ty;
      const p = pointer.current;
      if (p.lastMove && performance.now() - p.lastMove < 2600) {
        const r = anchor.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        tx = clamp((p.x - cx) / 320, -1, 1);
        ty = clamp((p.y - cy) / 260, -1, 1);
      } else {
        const fallback = idleTargetRef.current;
        tx = fallback.x;
        ty = fallback.y;
      }

      const c = current.current;
      c.nx += (tx - c.nx) * 0.12;
      c.ny += (ty - c.ny) * 0.12;

      head.setAttribute(
        'transform',
        `translate(${(c.nx * 4).toFixed(2)} ${(c.ny * 3).toFixed(2)}) rotate(${(c.nx * 7).toFixed(2)} 0 -74)`,
      );
      pupils.setAttribute(
        'transform',
        `translate(${(c.nx * 3.2).toFixed(2)} ${(c.ny * 2.6).toFixed(2)})`,
      );
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
    };
  }, [anchorRef, headRef, pupilsRef, idleTargetRef]);
}
