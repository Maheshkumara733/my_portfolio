import { useEffect, useRef, useState } from 'react';

// Scene positions (SVG user units)
export const SPOT_IDLE = 112;
export const SPOT_DESK = 300;
export const HIP_STANDING = 292;
export const HIP_SEATED = 317;
const WALK_MS = 2600;
const SIT_MS = 520;

const workLines = [
  'Building a Flutter app…',
  'Wiring up the REST API…',
  'Squashing one last bug…',
  'Build successful ✓',
];
const idleLines = ['Hi, I’m Mahesh!', 'Stretch break!', 'Coffee, then code.', 'Back to work…'];

/**
 * Drives the character through a loop: idle → walk → sit & work → stand → walk back.
 * Returns state the SVG renders from.
 */
export function useCharacterScript(reducedMotion) {
  const [state, setState] = useState(() => ({
    phase: reducedMotion ? 'work' : 'idle', // idle | walk | sit | work | stand
    x: reducedMotion ? SPOT_DESK : SPOT_IDLE,
    seated: !!reducedMotion,
    moveMs: 0,
    dir: 1,
    bubble: reducedMotion ? 'Building a Flutter app…' : '',
  }));
  const loopRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) {
      setState((s) => ({ ...s, phase: 'work', x: SPOT_DESK, seated: true, moveMs: 0 }));
      return undefined;
    }
    let cancelled = false;
    const timers = new Set();
    const sleep = (ms) =>
      new Promise((resolve) => {
        const t = window.setTimeout(() => {
          timers.delete(t);
          resolve();
        }, ms);
        timers.add(t);
      });
    const set = (patch) => !cancelled && setState((s) => ({ ...s, ...patch }));

    (async () => {
      await sleep(900);
      while (!cancelled) {
        const n = loopRef.current++;
        // Idle by the shelf
        set({ phase: 'idle', bubble: idleLines[n % idleLines.length], moveMs: 0 });
        await sleep(2600);
        set({ bubble: '' });
        await sleep(1400);
        if (cancelled) break;

        // Walk to the desk
        set({ phase: 'walk', x: SPOT_DESK, dir: 1, moveMs: WALK_MS });
        await sleep(WALK_MS);

        // Sit down and work
        set({ phase: 'sit', seated: true, moveMs: SIT_MS });
        await sleep(SIT_MS);
        set({ phase: 'work', moveMs: 0 });
        for (let i = 0; i < 2 && !cancelled; i++) {
          set({ bubble: workLines[(n * 2 + i) % workLines.length] });
          await sleep(2600);
          set({ bubble: '' });
          await sleep(1800);
        }
        if (cancelled) break;

        // Stand up and walk back
        set({ phase: 'stand', seated: false, moveMs: SIT_MS });
        await sleep(SIT_MS + 150);
        set({ phase: 'walk', x: SPOT_IDLE, dir: -1, moveMs: WALK_MS });
        await sleep(WALK_MS);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reducedMotion]);

  return [state, setState];
}
