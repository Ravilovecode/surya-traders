import { useEffect, useRef, useState } from 'react';
import { benefits } from '../data.js';

// Real makhana cut-outs floating in the air.
// img: /images/floaters/makhana-N.png · s: size px · x/y: position · t: bob seconds · d: phase · r: tilt
// depth: near (in front, out of focus), mid (sharp), far (behind, soft)
const floaters = [
  { img: 3, s: 200, x: '-5%', y: '64%', t: 9, d: -2, r: -18, depth: 'near' },
  { img: 2, s: 170, x: '91%', y: '-7%', t: 10, d: -5, r: 14, depth: 'near' },
  { img: 4, s: 96, x: '5%', y: '9%', t: 7, d: 0, r: -10, depth: 'mid' },
  { img: 1, s: 88, x: '93%', y: '40%', t: 8, d: -3, r: 22, depth: 'mid' },
  { img: 3, s: 72, x: '84%', y: '78%', t: 7.5, d: -4, r: -26, depth: 'mid' },
  { img: 2, s: 60, x: '27%', y: '88%', t: 8.5, d: -1, r: 30, depth: 'mid' },
  { img: 4, s: 44, x: '22%', y: '5%', t: 11, d: -6, r: 40, depth: 'far' },
  { img: 1, s: 40, x: '73%', y: '7%', t: 10, d: -2, r: -34, depth: 'far' },
  { img: 2, s: 36, x: '61%', y: '93%', t: 9.5, d: -7, r: 12, depth: 'far' },
];
const depthFactor = { near: 1, mid: 0.5, far: 0.2 };

// curly hand-drawn arrow pointing right; mirrored on the right-hand side
function Arrow() {
  return (
    <svg className="bx-arrow" viewBox="0 0 84 44" aria-hidden="true">
      <path d="M4 30c10 4 20 2 24-6 3-7-3-12-8-8-5 5 1 13 10 14 14 2 28-6 42-15" />
      <path d="M66 10l10 5-9 7" />
    </svg>
  );
}

function Item({ text, i, k }) {
  return (
    <li className="bx-item rv" style={{ '--i': i, '--k': k }}>
      <div className="bx-float">
        <span className="bx-num">{String(i + 1).padStart(2, '0')}</span>
        <span className="bx-text">{text}</span>
        <Arrow />
      </div>
    </li>
  );
}

export default function Benefits() {
  const ref = useRef(null);
  const [motion, setMotion] = useState(false);

  // gentle mouse parallax for the floating makhana
  useEffect(() => {
    const el = ref.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMotion(!still);
    if (!el || still || window.matchMedia('(hover: none)').matches) return undefined;
    let raf = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', x.toFixed(3));
        el.style.setProperty('--py', y.toFixed(3));
      });
    };
    const leave = () => {
      el.style.setProperty('--px', '0');
      el.style.setProperty('--py', '0');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  const left = benefits.slice(0, 4);
  const right = benefits.slice(4);

  return (
    <section id="benefits" className="section benefits" ref={ref}>
      <div className="mk-sky" aria-hidden="true">
        {floaters.map((f, i) => (
          <span
            key={i}
            className={`mk mk-${f.depth}`}
            style={{
              '--s': f.s,
              '--z': depthFactor[f.depth],
              left: f.x,
              top: f.y,
              '--t': `${f.t}s`,
              '--d': `${f.d}s`,
              '--r': `${f.r}deg`,
            }}
          >
            <img src={`/images/floaters/makhana-${f.img}.png`} alt="" loading="lazy" />
          </span>
        ))}
      </div>

      <div className="container">
        <h2 className="sr-only">Benefits of Makhana</h2>
        <div className="bx-stage">
          <ul className="bx-side bx-left">
            {left.map((b, n) => (
              <Item key={b} text={b} i={n} k={n === 0 || n === 3 ? 1 : 0} />
            ))}
          </ul>

          <div className="bx-center rv">
            <div className="bx-orbit">
              <span className="bx-rays" />
              <span className="bx-ripple" />
              <span className="bx-ripple" />
              <span className="bx-ripple" />
              <svg className="bx-dots" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="48" />
              </svg>
              <div className="bx-plate">
                <img src="/images/makhana-bowl.jpg" alt="A bowl of PURE GLOW makhana" loading="lazy" />
              </div>
            </div>
            <svg className="bx-title" viewBox="0 0 520 560" aria-hidden="true">
              <defs>
                <path id="bx-arc" d="M52.3 264.4A215 215 0 0 1 467.7 264.4" />
                <linearGradient id="bx-gold" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#c9a227" />
                  <stop offset="0.42" stopColor="#f0cc56" />
                  <stop offset="0.5" stopColor="#fff4cc" />
                  <stop offset="0.58" stopColor="#f0cc56" />
                  <stop offset="1" stopColor="#c9a227" />
                  {motion && (
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      values="-1 0;1 0"
                      dur="4.5s"
                      repeatCount="indefinite"
                    />
                  )}
                </linearGradient>
              </defs>
              <text>
                <textPath href="#bx-arc" startOffset="50%" textAnchor="middle">
                  BENEFITS OF MAKHANA
                </textPath>
              </text>
            </svg>
          </div>

          <ul className="bx-side bx-right">
            {right.map((b, n) => (
              <Item key={b} text={b} i={n + 4} k={n === 0 || n === 3 ? 1 : 0} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
