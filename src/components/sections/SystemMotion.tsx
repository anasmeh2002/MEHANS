import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../../i18n';

/* A looping film drawn live in SVG: a camera follows one lead along a gold line,
   from the first message to the finished system. No video, no click needed. */

const GAP_WIDE = 640;       // distance between two stations
const GAP_PHONE = 500;      // closer on phones, so the next station peeks in
const HOLD = 3400;          // time spent on each station (ms)
const EASE = [0.76, 0, 0.24, 1] as const;
const OUT = [0.22, 1, 0.36, 1] as const;
const GOLD = '#C9A84C';
const LIGHT = '#F0D98A';
const INK = '#0d0c0a';
const PAPER = '#ece5da';

type SceneProps = { on: boolean };

/* ── Small helpers ── */
const pop = (on: boolean, delay = 0) => ({
  initial: false as const,
  animate: on ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 },
  transition: on ? { delay, type: 'spring' as const, stiffness: 260, damping: 20 } : { duration: 0.3 },
});
const rise = (on: boolean, delay = 0, y = 26) => ({
  initial: false as const,
  animate: on ? { opacity: 1, y: 0 } : { opacity: 0, y },
  transition: on ? { delay, duration: 0.7, ease: OUT } : { duration: 0.3 },
});
const draw = (on: boolean, delay = 0, duration = 1) => ({
  initial: false as const,
  animate: on ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
  transition: on ? { pathLength: { delay, duration, ease: OUT }, opacity: { delay, duration: 0.01 } } : { duration: 0.3 },
});

function Bar({ x, y, w, o = 0.2, h = 8, fill = PAPER }: { x: number; y: number; w: number; o?: number; h?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} />;
}

function Check({ on, delay, x, y, r = 15 }: SceneProps & { delay: number; x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.circle r={r} fill="url(#sm-gold)" {...pop(on, delay)} />
      <motion.path d={`M${-r * 0.42} 0 L${-r * 0.1} ${r * 0.34} L${r * 0.46} ${-r * 0.32}`} fill="none" stroke={INK} strokeWidth={r * 0.18} strokeLinecap="round" strokeLinejoin="round" {...draw(on, delay + 0.18, 0.35)} />
    </g>
  );
}

/* A little house, used as the "property" across scenes */
function House({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={GOLD} strokeWidth={2 / s} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-34 4 L0 -28 L34 4 M-25 -3 V32 H25 V-3 M-7 32 V12 H7 V32" />
    </g>
  );
}

/* ── 1. A message arrives ── */
function Message({ on }: SceneProps) {
  return (
    <g>
      <motion.g {...rise(on, 0.45)}>
        <path d="M-152 -134 H26 a22 22 0 0 1 22 22 V-60 a22 22 0 0 1 -22 22 H-146 L-174 -16 V-112 a22 22 0 0 1 22 -22z" fill="#312c26" />
        <Bar x={-142} y={-108} w={150} o={0.75} />
        <Bar x={-142} y={-84} w={98} o={0.4} />
      </motion.g>
      <motion.g {...rise(on, 1.05)}>
        <path d="M154 -14 H-44 a22 22 0 0 0 -22 22 V74 a22 22 0 0 0 22 22 H148 L176 118 V8 a22 22 0 0 0 -22 -22z" fill="url(#sm-gold)" />
        {[0, 1, 2].map((d) => (
          <motion.circle key={d} cx={30 + d * 22} cy={41} r={6} fill={INK} initial={false}
            animate={on ? { opacity: [0, 1, 0.35, 1, 0.35, 1, 0] } : { opacity: 0 }}
            transition={on ? { delay: 1.2 + d * 0.12, duration: 1.05 } : { duration: 0.2 }} />
        ))}
        <motion.g {...rise(on, 2.2, 8)}>
          <Bar x={-40} y={18} w={176} o={0.85} fill={INK} />
          <Bar x={-40} y={42} w={132} o={0.6} fill={INK} />
        </motion.g>
      </motion.g>
      <motion.g {...pop(on, 2.55)}>
        <circle cx={-130} cy={104} r={34} fill="#1a1814" stroke={GOLD} strokeOpacity={0.4} />
        <House x={-130} y={103} s={0.5} />
      </motion.g>
    </g>
  );
}

/* ── 2. The buyer is qualified ── */
function Qualify({ on }: SceneProps) {
  return (
    <g>
      <circle cy={-46} r={82} fill="none" stroke={PAPER} strokeOpacity={0.08} strokeWidth={8} />
      <motion.circle cy={-46} r={82} fill="none" stroke="url(#sm-gold)" strokeWidth={8} strokeLinecap="round" style={{ rotate: -90 }} {...draw(on, 0.55, 1.9)} />
      <motion.g {...pop(on, 0.35)}>
        <circle cy={-68} r={21} fill={PAPER} />
        <path d="M-40 -2 a40 34 0 0 1 80 0 z" fill={PAPER} />
      </motion.g>
      {[-124, 0, 124].map((x, i) => (
        <motion.g key={x} {...rise(on, 0.9 + i * 0.42)}>
          <rect x={x - 54} y={78} width={108} height={84} rx={16} fill="#1c1a16" stroke={GOLD} strokeOpacity={0.28} />
          <g transform={`translate(${x} 108)`} fill="none" stroke={LIGHT} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            {i === 0 && <><circle r={12} /><path d="M-4 3 q4 4 8 0 q0 -3 -4 -3 q-4 0 -4 -3 q4 -4 8 0" /></>}
            {i === 1 && <><path d="M0 15 C-16 -2 -11 -14 0 -14 C11 -14 16 -2 0 15z" /><circle cy={-3} r={4} /></>}
            {i === 2 && <><circle r={12} /><path d="M0 -7 V0 L5 4" /></>}
          </g>
          <Bar x={x - 24} y={138} w={48} o={0.35} h={6} />
        </motion.g>
      ))}
      {[-124, 0, 124].map((x, i) => <Check key={x} on={on} delay={1.35 + i * 0.42} x={x + 48} y={82} r={13} />)}
    </g>
  );
}

/* ── 3. The deal moves through the CRM ── */
function Pipeline({ on }: SceneProps) {
  const cols = [-124, 0, 124];
  return (
    <g>
      {cols.map((x, c) => (
        <g key={x}>
          <rect x={x - 55} y={-150} width={110} height={300} rx={14} fill="#191713" />
          <Bar x={x - 40} y={-132} w={44} o={0.45} h={6} fill={c === 2 ? LIGHT : PAPER} />
          {[0, 1, 2].slice(0, 3 - c).map((r) => (
            <motion.g key={r} {...rise(on, 0.35 + c * 0.1 + r * 0.08)}>
              <rect x={x - 44} y={-26 + r * 58} width={88} height={48} rx={9} fill="#332e27" />
              <Bar x={x - 32} y={-12 + r * 58} w={46} o={0.45} h={6} />
              <Bar x={x - 32} y={3 + r * 58} w={30} o={0.22} h={6} />
            </motion.g>
          ))}
        </g>
      ))}
      <motion.g
        initial={false}
        animate={on ? { opacity: 1, x: [-124, -124, 0, 0, 124], y: [0, 0, 0, 0, 0], rotate: [0, 0, 4, 0, 0], scale: [1, 1.08, 1.08, 1, 1] } : { opacity: 0, x: -124, scale: 1 }}
        transition={on ? { duration: 2.4, delay: 0.5, times: [0, 0.12, 0.45, 0.6, 1], ease: 'easeInOut', opacity: { duration: 0.4, delay: 0.3 } } : { duration: 0.3 }}
      >
        <rect x={-48} y={-112} width={96} height={72} rx={11} fill="url(#sm-gold)" />
        <g transform="translate(-24 -76) scale(.5)" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"><path d="M-34 4 L0 -28 L34 4 M-25 -3 V32 H25 V-3" /></g>
        <Bar x={2} y={-88} w={34} o={0.8} h={7} fill={INK} />
        <Bar x={2} y={-72} w={22} o={0.5} h={7} fill={INK} />
      </motion.g>
      <Check on={on} delay={2.75} x={172} y={-114} r={15} />
    </g>
  );
}

/* ── 4. The visit is booked ── */
function Booking({ on }: SceneProps) {
  const cells = Array.from({ length: 28 }, (_, i) => ({ x: -132 + (i % 7) * 44, y: -58 + Math.floor(i / 7) * 48, i }));
  return (
    <g>
      <rect x={-168} y={-150} width={336} height={302} rx={20} fill="#1b1915" stroke={PAPER} strokeOpacity={0.08} />
      <path d="M-168 -98 V-130 a20 20 0 0 1 20 -20 H148 a20 20 0 0 1 20 20 V-98z" fill="url(#sm-gold)" />
      <Bar x={-140} y={-129} w={92} h={10} o={0.85} fill={INK} />
      {[-96, 96].map((x) => <rect key={x} x={x - 4} y={-164} width={8} height={28} rx={4} fill={PAPER} />)}
      {cells.map((c) => (
        <motion.rect key={c.i} x={c.x - 16} y={c.y - 16} width={32} height={32} rx={8} fill={PAPER} initial={false}
          animate={on ? { opacity: [0, 0.26, 0.09] } : { opacity: 0 }}
          transition={on ? { delay: 0.35 + (c.i % 7) * 0.05 + Math.floor(c.i / 7) * 0.09, duration: 0.7 } : { duration: 0.2 }} />
      ))}
      <motion.g {...pop(on, 1.45)}><rect x={22} y={16} width={44} height={44} rx={11} fill="url(#sm-gold)" /></motion.g>
      <motion.circle cx={44} cy={38} fill="none" stroke={LIGHT} strokeWidth={2} initial={false}
        animate={on ? { r: [22, 78], opacity: [0.9, 0] } : { r: 22, opacity: 0 }} transition={on ? { delay: 1.6, duration: 1.1, ease: 'easeOut' } : { duration: 0.1 }} />
      <motion.path d="M34 38 L41 46 L55 30" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" {...draw(on, 1.7, 0.4)} />
    </g>
  );
}

/* ── 5. The client portal ── */
function Portal({ on }: SceneProps) {
  return (
    <g>
      <rect x={-92} y={-178} width={184} height={356} rx={30} fill="#12110e" stroke="#4a4238" strokeWidth={3} />
      <rect x={-26} y={-166} width={52} height={10} rx={5} fill="#2c2822" />
      <motion.g {...rise(on, 0.35)}>
        <rect x={-76} y={-142} width={152} height={112} rx={16} fill="url(#sm-dusk)" />
        <path d="M-76 -52 L-34 -86 L-6 -62 L26 -98 L76 -58 V-46 a16 16 0 0 1 -16 16 H-60 a16 16 0 0 1 -16 -16z" fill="#1b1712" />
        <House x={0} y={-66} s={0.8} />
      </motion.g>
      <line x1={-60} x2={60} y1={2} y2={2} stroke={PAPER} strokeOpacity={0.12} strokeWidth={4} strokeLinecap="round" />
      <motion.path d="M-60 2 H60" stroke="url(#sm-gold)" strokeWidth={4} strokeLinecap="round" {...draw(on, 0.8, 1.7)} />
      {[-60, 0, 60].map((x, i) => (
        <g key={x}><circle cx={x} cy={2} r={8} fill="#2c2822" /><motion.circle cx={x} cy={2} r={8} fill={LIGHT} {...pop(on, 0.8 + i * 0.55)} /></g>
      ))}
      {[0, 1, 2].map((r) => (
        <motion.g key={r} {...rise(on, 1 + r * 0.28)}>
          <rect x={-76} y={30 + r * 44} width={152} height={36} rx={10} fill="#211e19" />
          <Bar x={-62} y={44 + r * 44} w={72 - r * 14} o={0.5} h={7} />
        </motion.g>
      ))}
      {[0, 1, 2].map((r) => <Check key={r} on={on} delay={1.5 + r * 0.38} x={56} y={48 + r * 44} r={10} />)}
    </g>
  );
}

/* ── 6. Website and company profile ── */
function Brand({ on }: SceneProps) {
  return (
    <g>
      <rect x={-196} y={-140} width={330} height={232} rx={16} fill="#171511" stroke={PAPER} strokeOpacity={0.12} />
      <path d="M-196 -108 H134" stroke={PAPER} strokeOpacity={0.1} />
      {[0, 1, 2].map((d) => <circle key={d} cx={-176 + d * 16} cy={-124} r={4.5} fill={d ? '#403a31' : GOLD} />)}
      <motion.circle cx={64} cy={-46} r={30} fill="url(#sm-gold)" {...pop(on, 0.5)} />
      <g fill="none" stroke={LIGHT} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        <motion.path d="M-170 70 H112" {...draw(on, 0.45, 0.8)} />
        <motion.path d="M-150 70 V-20 L-104 -52 V70 M-104 -8 H-52 V70" {...draw(on, 0.7, 1.3)} />
        <motion.path d="M-24 70 V-74 H22 V70 M22 14 H78 V70" {...draw(on, 0.95, 1.3)} />
        <motion.path d="M-134 4 h14 M-134 28 h14 M-86 16 h16 M-86 38 h16 M-10 -52 h18 M-10 -26 h18 M-10 0 h18 M-10 26 h18 M38 36 h24" strokeOpacity={0.6} {...draw(on, 1.5, 1)} />
      </g>
      <motion.g initial={false} animate={on ? { opacity: 1, x: 0, y: 0, rotate: 7 } : { opacity: 0, x: 60, y: 50, rotate: 18 }} transition={on ? { delay: 1.75, duration: 0.9, ease: OUT } : { duration: 0.3 }}>
        <rect x={72} y={-14} width={132} height={176} rx={8} fill={PAPER} />
        <rect x={72} y={-14} width={132} height={62} rx={8} fill="url(#sm-gold)" />
        <image href="/logo.png" x={118} y={-4} width={40} height={40} style={{ filter: 'brightness(0)' }} opacity={0.85} />
        <Bar x={88} y={66} w={76} h={8} o={0.8} fill={INK} />
        <Bar x={88} y={86} w={98} h={5} o={0.3} fill={INK} />
        <Bar x={88} y={99} w={90} h={5} o={0.3} fill={INK} />
        <Bar x={88} y={112} w={60} h={5} o={0.3} fill={INK} />
        <rect x={88} y={130} width={36} height={16} rx={4} fill={GOLD} />
      </motion.g>
    </g>
  );
}

/* ── 7. One system ── */
function Core({ on }: SceneProps) {
  const icons = [
    'M-10 -8 H10 V5 H-2 L-8 10 V5 H-10z',
    'M0 -10 a4.5 4.5 0 1 1 -.1 0 M-10 10 a10 9 0 0 1 20 0',
    'M-10 -9 h5 V9 h-5z M-2.5 -9 h5 V3 h-5z M5 -9 h5 V6 h-5z',
    'M-10 -7 H10 V10 H-10z M-10 -1 H10 M-5 -10 v5 M5 -10 v5',
    'M-6 -11 H6 V11 H-6z M-1.5 7 h3',
    'M-11 -8 H11 V8 H-11z M-11 -3 H11',
  ];
  return (
    <g>
      <circle r={210} fill="url(#sm-halo)" />
      {[112, 168].map((r, i) => (
        <motion.circle key={r} r={r} fill="none" stroke={GOLD} strokeOpacity={0.35 - i * 0.12} strokeDasharray={i ? '3 9' : undefined} {...pop(on, 0.2 + i * 0.12)} />
      ))}
      <motion.g initial={false} animate={on ? { rotate: 0, scale: 1, opacity: 1 } : { rotate: -110, scale: 0.4, opacity: 0 }} transition={on ? { duration: 1.7, delay: 0.25, ease: OUT } : { duration: 0.3 }}>
        <circle r={200} fill="none" />
        {icons.map((d, i) => {
          const a = (i / icons.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(a) * 168, y = Math.sin(a) * 168;
          return (
            <g key={i}>
              <line x1={Math.cos(a) * 74} y1={Math.sin(a) * 74} x2={Math.cos(a) * 138} y2={Math.sin(a) * 138} stroke={GOLD} strokeOpacity={0.5} strokeWidth={1.5} strokeDasharray="4 6">
                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <g transform={`translate(${x} ${y})`}>
                <circle r={30} fill="#1a1713" stroke={GOLD} strokeOpacity={0.6} strokeWidth={1.5} />
                <path d={d} fill="none" stroke={LIGHT} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              </g>
            </g>
          );
        })}
      </motion.g>
      <motion.g {...pop(on, 0.9)}>
        <circle r={66} fill="#0b0a08" stroke="url(#sm-gold)" strokeWidth={2.5} />
        <image href="/logo.png" x={-38} y={-38} width={76} height={76} />
      </motion.g>
      <motion.circle fill="none" stroke={LIGHT} strokeWidth={2} initial={false} animate={on ? { r: [66, 250], opacity: [0.8, 0] } : { r: 66, opacity: 0 }} transition={on ? { delay: 1.15, duration: 1.5, ease: 'easeOut' } : { duration: 0.1 }} />
    </g>
  );
}

const SCENES = [Message, Qualify, Pipeline, Booking, Portal, Brand, Core];

/* City silhouette for the slow back layer */
const SKYLINE = (() => {
  const h = [90, 150, 70, 210, 120, 180, 60, 240, 130, 100, 200, 80, 160];
  let d = 'M-1400 0', x = -1400;
  for (let i = 0; x < 3600; i++) { const w = 46 + ((i * 29) % 52); d += ` V${-h[i % h.length]} H${x + w} V0 H${x + w + 14}`; x += w + 14; }
  return d;
})();

export function SystemMotion() {
  const { t, language } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [phone, setPhone] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const GAP = phone ? GAP_PHONE : GAP_WIDE;
  const running = inView && !paused && !reduced;
  const dir = language === 'ar' ? -1 : 1;
  const last = SCENES.length - 1;
  const titles = [t.motion.s1, t.motion.s2, t.motion.s3, t.motion.s4, t.motion.s5, t.motion.s6, t.motion.s7];

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setPhone(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setScene((s) => (s + 1) % SCENES.length), scene === last ? HOLD + 900 : HOLD);
    return () => clearTimeout(id);
  }, [running, scene, last]);

  const camera = { duration: reduced ? 0 : scene === 0 ? 1.8 : 1.35, ease: EASE };

  return (
    <section id="demo" ref={ref} className="bg-void relative overflow-hidden py-10 md:py-16 lg:py-20" aria-label={t.motion.label}>
      <div className="relative overflow-hidden h-[290px] md:h-[420px] lg:h-[500px]" dir="ltr">
        <svg viewBox="-310 -310 620 620" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full overflow-visible motion-stage" aria-hidden="true">
          <defs>
            <linearGradient id="sm-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3DE95" /><stop offset=".5" stopColor="#D4AF37" /><stop offset="1" stopColor="#A9822A" /></linearGradient>
            <linearGradient id="sm-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4a26" /><stop offset="1" stopColor="#2a2216" /></linearGradient>
            <linearGradient id="sm-plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d1a15" /><stop offset="1" stopColor="#0e0d0b" /></linearGradient>
            <linearGradient id="sm-edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0D98A" stopOpacity=".85" /><stop offset=".45" stopColor="#C9A84C" stopOpacity=".12" /><stop offset="1" stopColor="#C9A84C" stopOpacity=".5" /></linearGradient>
            <radialGradient id="sm-halo"><stop offset="0" stopColor="#D4AF37" stopOpacity=".3" /><stop offset=".55" stopColor="#D4AF37" stopOpacity=".07" /><stop offset="1" stopColor="#D4AF37" stopOpacity="0" /></radialGradient>
          </defs>

          <circle r={430} fill="url(#sm-halo)" opacity={0.75} />

          {/* Back layer moves slower than the stations, for depth */}
          <motion.g initial={false} animate={{ x: -dir * scene * 150 }} transition={camera}>
            <path d={SKYLINE} transform="translate(0 300)" fill="none" stroke={GOLD} strokeOpacity={0.2} />
          </motion.g>

          <motion.g initial={false} animate={{ x: -dir * scene * GAP }} transition={camera}>
            <line x1={0} x2={dir * last * GAP} y1={0} y2={0} stroke={GOLD} strokeOpacity={0.22} strokeWidth={2} />
            <motion.line x1={0} y1={0} y2={0} stroke="url(#sm-gold)" strokeWidth={3} strokeLinecap="round" initial={false} animate={{ x2: dir * scene * GAP + 0.01 }} transition={camera} />

            {SCENES.map((Scene, i) => {
              const on = i === scene;
              return (
                <g key={i} transform={`translate(${dir * i * GAP} 0)`}>
                  <motion.g initial={false} animate={{ scale: on ? 1 : 0.8, opacity: on ? 1 : 0.5 }} transition={{ duration: 1.1, ease: OUT }}>
                    {i < last ? (
                      <rect x={-224} y={-224} width={448} height={448} rx={34} fill="url(#sm-plate)" stroke="url(#sm-edge)" strokeWidth={1.5} />
                    ) : (
                      <circle r={224} fill="#0c0b09" stroke="url(#sm-edge)" strokeWidth={1.5} />
                    )}
                    <Scene on={on} />
                  </motion.g>
                </g>
              );
            })}

            {/* The lead: a spark that runs ahead of the camera */}
            <motion.g initial={false} animate={{ x: dir * scene * GAP, opacity: [1, 1, 0] }} transition={{ x: { duration: reduced ? 0 : 1, ease: EASE }, opacity: { duration: 1.15, times: [0, 0.8, 1] } }} key={`spark-${scene === 0}`}>
              <circle r={34} fill="url(#sm-halo)" /><circle r={6} fill="#fff6d8" />
            </motion.g>
          </motion.g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-12 md:h-24 bg-gradient-to-t from-void to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-6 md:h-12 bg-gradient-to-b from-void to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-10 md:w-40 bg-gradient-to-r from-void to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-10 md:w-40 bg-gradient-to-l from-void to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-2 md:mt-6 text-center">
        <div className="h-[52px] md:h-[72px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.h2
              key={`${language}-${scene}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: OUT }}
              className={`section-title ${scene === last ? 'italic text-gradient-gold pb-1' : ''}`}
              style={{ fontSize: 'clamp(1.625rem, 3.4vw, 3rem)' }}
            >
              {titles[scene]}
            </motion.h2>
          </AnimatePresence>
        </div>

        <div className="mt-1 md:mt-3 flex items-center justify-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {SCENES.map((_, i) => (
              <span key={i} className="block w-6 md:w-10 h-[2px] bg-stone-700/60 overflow-hidden">
                <span
                  key={`${i}-${scene}`}
                  className={`block h-full bg-gold-500 origin-left rtl:origin-right ${i < scene ? '' : i === scene ? 'motion-tick' : 'scale-x-0'}`}
                  style={i === scene ? { animationDuration: `${i === last ? HOLD + 900 : HOLD}ms`, animationPlayState: running ? 'running' : 'paused' } : undefined}
                />
              </span>
            ))}
          </div>
          {!reduced && (
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? t.motion.play : t.motion.pause}
              className="w-11 h-11 flex items-center justify-center text-stone-500 hover:text-gold-500 transition-colors">
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
