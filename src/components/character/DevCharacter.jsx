import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { HIP_SEATED, HIP_STANDING, useCharacterScript } from './useCharacterScript';
import { useLookAt } from './useLookAt';
import './DevCharacter.css';

const codeBits = ['</>', '{ }', 'dart', '=>', 'flutter run', '200 OK'];

/**
 * An original, illustrated developer who idles, walks to the desk, sits and types on a laptop.
 * Head and eyes follow the cursor. Click (or press Enter) to say hi.
 */
export default function DevCharacter() {
  const reduced = usePrefersReducedMotion();
  const [s, setState] = useCharacterScript(reduced);
  const [waving, setWaving] = useState(false);

  const anchorRef = useRef(null);
  const headRef = useRef(null);
  const pupilsRef = useRef(null);
  const idleTargetRef = useRef({ x: 0, y: 0 });

  // Where to look when the visitor isn't moving the pointer
  useEffect(() => {
    if (s.phase === 'work') idleTargetRef.current = { x: 0, y: 0.55 };
    else if (s.phase === 'walk') idleTargetRef.current = { x: 0.6 * s.dir, y: 0 };
    else idleTargetRef.current = { x: 0, y: 0 };
  }, [s.phase, s.dir]);

  useLookAt({ anchorRef, headRef, pupilsRef, idleTargetRef });

  const sayHi = () => {
    setWaving(true);
    setState((st) => ({ ...st, bubble: st.seated ? 'Let’s build something!' : 'Hello there! 👋' }));
    window.setTimeout(() => setWaving(false), 1700);
  };

  const hipY = s.seated ? HIP_SEATED : HIP_STANDING;
  const bubbleW = Math.max(70, s.bubble.length * 6.3 + 28);

  return (
    <div className={`dev-scene phase-${s.phase} ${s.seated ? 'is-seated' : ''} ${waving ? 'is-waving' : ''}`}>
      <svg
        className="dev-scene__svg"
        viewBox="0 0 480 400"
        role="img"
        aria-label="Illustration of a developer who walks to his desk and types on a laptop. His eyes follow your cursor."
      >
        {/* ---------- Backdrop ---------- */}
        <circle className="sc-blob" cx="258" cy="215" r="158" />
        <circle className="sc-ring" cx="258" cy="215" r="182" />

        {/* wall poster: a phone wireframe — mobile dev motif */}
        <g className="sc-poster">
          <rect x="356" y="64" width="78" height="100" rx="8" />
          <rect className="sc-poster__phone" x="381" y="78" width="28" height="52" rx="6" />
          <rect className="sc-poster__line" x="386" y="88" width="18" height="3" rx="1.5" />
          <rect className="sc-poster__line" x="386" y="95" width="12" height="3" rx="1.5" />
          <rect className="sc-poster__accent" x="386" y="104" width="18" height="16" rx="3" />
          <rect className="sc-poster__line" x="372" y="140" width="46" height="3" rx="1.5" />
          <rect className="sc-poster__line" x="378" y="148" width="34" height="3" rx="1.5" />
        </g>

        {/* shelf with books */}
        <g className="sc-shelf">
          <rect className="sc-shelf__board" x="46" y="150" width="128" height="6" rx="3" />
          <rect className="sc-book sc-book--a" x="58" y="112" width="12" height="38" rx="2" />
          <rect className="sc-book sc-book--b" x="72" y="118" width="10" height="32" rx="2" />
          <rect className="sc-book sc-book--c" x="84" y="108" width="13" height="42" rx="2" />
          <rect className="sc-book sc-book--b" x="99" y="122" width="9" height="28" rx="2" transform="rotate(12 103 150)" />
          <g className="sc-plant">
            <path className="sc-plant__leaf" d="M150 128 C138 116 138 102 146 96 C152 106 154 118 150 128Z" />
            <path className="sc-plant__leaf" d="M152 128 C160 112 170 108 176 110 C172 120 164 128 152 128Z" />
            <path className="sc-plant__leaf" d="M150 130 C140 124 130 124 126 128 C134 134 142 134 150 130Z" />
            <path className="sc-plant__pot" d="M140 128 h22 l-3 22 h-16 z" />
          </g>
        </g>

        {/* floor */}
        <line className="sc-floor" x1="24" y1="372.5" x2="456" y2="372.5" />

        {/* chair (behind the character) */}
        <g className="sc-chair">
          <rect x="268" y="244" width="64" height="70" rx="16" />
          <circle cx="282" cy="367" r="5" />
          <circle cx="318" cy="367" r="5" />
          <rect x="296" y="340" width="8" height="26" rx="3" />
        </g>

        {/* ---------- Character ---------- */}
        <g
          className="char"
          style={{
            transform: `translate(${s.x}px, ${hipY}px)`,
            transitionDuration: `${s.moveMs}ms`,
          }}
          role="button"
          tabIndex={0}
          aria-label="Say hi to the character"
          onClick={sayHi}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), sayHi())}
        >
          <ellipse className="char__shadow" cx="0" cy="82" rx="34" ry="6" />

          <g className="char__bob">
            {/* standing legs */}
            <g className="char__legs-standing">
              <g className="char__leg char__leg--l">
                <rect className="c-pants" x="-17" y="-2" width="15" height="76" rx="6" />
                <ellipse className="c-shoe" cx="-11" cy="77" rx="11" ry="5.5" />
              </g>
              <g className="char__leg char__leg--r">
                <rect className="c-pants" x="2" y="-2" width="15" height="76" rx="6" />
                <ellipse className="c-shoe" cx="11" cy="77" rx="11" ry="5.5" />
              </g>
            </g>

            {/* seated legs (mostly hidden by the desk) */}
            <g className="char__legs-seated">
              <rect className="c-pants" x="-18" y="2" width="15" height="48" rx="6" />
              <rect className="c-pants" x="3" y="2" width="15" height="48" rx="6" />
              <ellipse className="c-shoe" cx="-12" cy="52" rx="11" ry="5" />
              <ellipse className="c-shoe" cx="12" cy="52" rx="11" ry="5" />
            </g>

            {/* back arm (left, viewer's left) — standing */}
            <g className="char__arm char__arm--l">
              <path className="c-sleeve" d="M-25 -60 L-31 -20" />
              <circle className="c-skin" cx="-31.5" cy="-15" r="6" />
            </g>

            {/* torso */}
            <g className="char__torso">
              <rect className="c-pants" x="-19" y="-8" width="38" height="12" rx="4" />
              <path className="c-shirt" d="M-19 0 L-24 -50 Q-29 -63 -16 -66 L16 -66 Q29 -63 24 -50 L19 0 Z" />
              <path className="c-shirt-shade" d="M-19 0 L-21 -22 L21 -22 L19 0 Z" opacity="0.35" />
              <path className="c-skin" d="M-7 -66 L0 -56 L7 -66 Z" />
              <circle className="c-chest-dot" cx="11" cy="-46" r="3" />
            </g>

            {/* working arms */}
            <g className="char__arms-work">
              <g className="char__work-arm char__work-arm--l">
                <path className="c-sleeve" d="M-25 -60 L-38 -38 L-20 -36" />
              </g>
              <g className="char__work-arm char__work-arm--r">
                <path className="c-sleeve" d="M25 -60 L38 -38 L20 -36" />
              </g>
            </g>

            {/* front arm (right) — standing / waving */}
            <g className="char__arm char__arm--r">
              <path className="c-sleeve" d="M25 -60 L31 -20" />
              <circle className="c-skin" cx="31.5" cy="-15" r="6" />
            </g>

            {/* neck + head */}
            <rect className="c-skin-shade" x="-6" y="-78" width="12" height="14" rx="4" />
            <circle ref={anchorRef} cx="0" cy="-98" r="1" fill="none" />
            <g ref={headRef} className="char__head">
              <circle className="c-skin" cx="-25" cy="-97" r="5.5" />
              <circle className="c-skin" cx="25" cy="-97" r="5.5" />
              <circle className="c-skin" cx="0" cy="-98" r="25" />
              <path
                className="c-hair"
                d="M-26 -94 C-31 -122 -10 -134 4 -131 C24 -128 31 -113 26 -92 C23 -104 15 -112 3 -111 C-8 -117 -20 -110 -26 -94 Z"
              />
              <circle className="c-cheek" cx="-14" cy="-88" r="4" />
              <circle className="c-cheek" cx="14" cy="-88" r="4" />
              <g className="char__eyes">
                <g ref={pupilsRef}>
                  <ellipse className="c-pupil" cx="-9" cy="-98" rx="2.6" ry="3.1" />
                  <ellipse className="c-pupil" cx="9" cy="-98" rx="2.6" ry="3.1" />
                </g>
              </g>
              <g className="c-glasses">
                <circle cx="-9.5" cy="-98" r="7.5" />
                <circle cx="9.5" cy="-98" r="7.5" />
                <path d="M-2 -99 Q0 -101 2 -99" />
              </g>
              <path className="c-brow" d="M-15 -109 Q-10 -112 -5 -109" />
              <path className="c-brow" d="M5 -109 Q10 -112 15 -109" />
              <path className="c-mouth" d="M-5.5 -85 Q0 -80.5 5.5 -85" />
            </g>

            {/* speech bubble */}
            <g className={`char__bubble ${s.bubble ? 'is-shown' : ''}`} transform="translate(0 -150)">
              <rect x={-bubbleW / 2} y="-30" width={bubbleW} height="28" rx="14" />
              <path d="M-6 -3 L0 6 L6 -3 Z" />
              <text x="0" y="-11.5" textAnchor="middle">
                {s.bubble}
              </text>
            </g>
          </g>
        </g>

        {/* ---------- Desk, laptop, mug (in front of the character) ---------- */}
        <g className="sc-desk">
          <rect className="sc-desk__panel" x="206" y="284" width="188" height="64" rx="4" />
          <rect className="sc-desk__leg" x="198" y="284" width="9" height="88" rx="3" />
          <rect className="sc-desk__leg" x="393" y="284" width="9" height="88" rx="3" />
          <rect className="sc-desk__top" x="186" y="276" width="228" height="11" rx="5" />
        </g>

        <ellipse className="sc-screen-glow" cx="300" cy="232" rx="46" ry="22" />

        <g className="sc-laptop">
          <path className="sc-laptop__lid" d="M263 277 L268 240 L332 240 L337 277 Z" />
          <rect className="sc-laptop__base" x="254" y="274" width="92" height="5" rx="2.5" />
          <circle className="sc-laptop__logo" cx="300" cy="258" r="5" />
          <path className="sc-laptop__logo-line" d="M298.2 254.5 Q302.4 258 298.2 261.5" />
        </g>

        <g className="sc-mug">
          <path className="sc-mug__steam" d="M370 248 q-4 -6 0 -12 q4 -6 0 -12" />
          <path className="sc-mug__steam sc-mug__steam--2" d="M378 250 q-4 -6 0 -12 q4 -6 0 -12" />
          <rect className="sc-mug__body" x="364" y="256" width="20" height="20" rx="4" />
          <path className="sc-mug__handle" d="M384 260 q8 0 8 7 q0 6 -8 6" />
        </g>

        {/* floating code while typing */}
        <g className="sc-code" aria-hidden="true">
          {codeBits.map((bit, i) => (
            <text
              key={bit}
              x={i % 2 ? 338 + (i % 3) * 8 : 222 + (i % 3) * 6}
              textAnchor={i % 2 ? 'start' : 'end'}
              y="232"
              style={{ animationDelay: `${i * 0.55}s` }}
            >
              {bit}
            </text>
          ))}
        </g>
      </svg>
      <p className="dev-scene__hint">
        <span className="dev-scene__hint-dot" /> Move your cursor — he’s watching. Click him to say hi.
      </p>
    </div>
  );
}
