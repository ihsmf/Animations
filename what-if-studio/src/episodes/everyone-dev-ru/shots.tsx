import React from 'react';
import {
  LightVeil, DrawOn,
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, easeOut, easeIn, backOut, rnd, settle, camT, LOOKS, LEG_LEN, HEAD,
  Kitchen, KitchenIsland, KITCHEN, stand, Study, Desk, Rooftop, Schematic, SCH, Arrow, SchLabel, CountUp,
  Bedroom, BedDuvet, bedSit, Classroom, LaptopBack, Foreground, Sparkle, TitleCard, FloatLabel, Glow, FONT, ShotProps,
} from '../../engine';

// "What if everyone became a Roblox developer with AI?" Part 1 of 5: The Prompt.
// Twenty-two shots. The power's look: a glowing prompt box, a game that builds itself, every screen on Earth lit.
// Easter eggs are listed in episode.json ("easter_eggs"). Every shot is a pure function of its clock t.

const PIP = LOOKS.pipHood;
const MO = LOOKS.mo;
const SIS = LOOKS.sis;
const MOM = LOOKS.mom;
const SUIT = LOOKS.suit;
const BLUE = '#0D99FF';
export const UI = { bg: '#15161A', panel: '#24262C', panel2: '#2E3138', line: '#3B3F48', text: '#DDE1EA', dim: '#8C93A3', blue: BLUE, green: '#3DDC84', orange: '#FFB454', red: '#FF5A5F' };
export const RAINBOW = ['#E8554E', '#F2994A', '#F2C94C', '#4CAF6A', '#3E8EDE', '#9B6BDF'];
export const F = FONT.ui;

// ---------------------------------------------------------------------------------------------------------------
// shared drawing: laptop screens, the Studio window, the obby, tiny avatars
// ---------------------------------------------------------------------------------------------------------------
export const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; w?: number; o?: number; children: React.ReactNode }> = ({ x, y, s = 28, c = UI.text, a = 'start', w = 500, o = 1, children }) => (
  <text x={x} y={y} fontFamily={F} fontSize={s} fill={c} textAnchor={a} opacity={o} textLength={undefined} style={{ maxWidth: w }}>
    {children}
  </text>
);

/** A dark room with a laptop screen glowing in the middle of the frame; `children` are drawn in 1700 x 900 screen units. */
const Screen: React.FC<{ t: number; id: string; zoom?: number; cx?: number; cy?: number; bg?: string; children: React.ReactNode }> = ({ t, id, zoom = 1, cx = 850, cy = 450, bg = UI.bg, children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#060509" />
    <g transform={`translate(960 540) scale(${zoom}) translate(${-cx - 110} ${-cy - 90})`}>
      <rect x={96} y={76} width={1728} height={928} rx={26} fill="#0B0A10" />
      <rect x={110} y={90} width={1700} height={900} rx={14} fill={bg} />
      <clipPath id={`${id}clip`}>
        <rect x={110} y={90} width={1700} height={900} rx={14} />
      </clipPath>
      <g clipPath={`url(#${id}clip)`}>
        <g transform="translate(110 90)">{children}</g>
        {/* the screen's own glow and a faint scan sheen */}
        <rect x={110} y={90} width={1700} height={900} fill="url(#scrSheen)" opacity={0.0} />
      </g>
    </g>
    <circle cx={960} cy={540} r={1300} fill="url(#g3cool)" opacity={0.08 + 0.02 * Math.sin(t / 5)} style={{ mixBlendMode: 'screen' }} />
  </g>
);

export const Block: React.FC<{ x: number; y: number; w?: number; h?: number; d?: number; c: string; o?: number }> = ({ x, y, w = 120, h = 30, d = 60, c, o = 1 }) => (
  <g opacity={o}>
    <path d={`M ${x + w} ${y} L ${x + w + d * 0.5} ${y - d * 0.4} L ${x + w + d * 0.5} ${y - d * 0.4 + h} L ${x + w} ${y + h} Z`} fill={c} />
    <path d={`M ${x + w} ${y} L ${x + w + d * 0.5} ${y - d * 0.4} L ${x + w + d * 0.5} ${y - d * 0.4 + h} L ${x + w} ${y + h} Z`} fill="#000" opacity={0.32} />
    <rect x={x} y={y} width={w} height={h} fill={c} />
    <rect x={x} y={y} width={w} height={h} fill="#000" opacity={0.16} />
    <path d={`M ${x} ${y} L ${x + d * 0.5} ${y - d * 0.4} L ${x + w + d * 0.5} ${y - d * 0.4} L ${x + w} ${y} Z`} fill={c} />
    <path d={`M ${x} ${y} L ${x + d * 0.5} ${y - d * 0.4} L ${x + w + d * 0.5} ${y - d * 0.4} L ${x + w} ${y} Z`} fill="#fff" opacity={0.18} />
    {/* studs on the top face */}
    {[0.2, 0.5, 0.8].map((u, i) => (
      <ellipse key={i} cx={x + w * u + d * 0.25} cy={y - d * 0.2} rx={7} ry={3.4} fill="#fff" opacity={0.28} />
    ))}
  </g>
);

export const OBBY = Array.from({ length: 12 }).map((_, i) => ({ x: 110 + i * 82, y: 640 - i * 34, c: RAINBOW[i % 6], lava: i === 3 }));
export const topOf = (i: number) => ({ x: OBBY[i].x + 60 + 15, y: OBBY[i].y - 12 });

/** A tiny avatar of our own: a round head, a dark hoodie, mustard strings. (x, y) is between its feet. */
export const Mini: React.FC<{ x: number; y: number; s?: number; o?: number; run?: number; arms?: number }> = ({ x, y, s = 1, o = 1, run = 0, arms = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={2} rx={20} ry={6} fill="#000" opacity={0.3} />
    <rect x={-12} y={-30} width={9} height={30 + run * 4} rx={4} fill="#2E2B3D" stroke="#121019" strokeWidth={2.5} />
    <rect x={3} y={-30} width={9} height={30 - run * 4} rx={4} fill="#2E2B3D" stroke="#121019" strokeWidth={2.5} />
    <path d={`M -22 ${-72 - arms * 12} L -14 -44 M 22 ${-72 - arms * 12} L 14 -44`} stroke="#2E2B3D" strokeWidth={9} strokeLinecap="round" />
    <rect x={-17} y={-68} width={34} height={42} rx={8} fill="#2E2B3D" stroke="#121019" strokeWidth={2.5} />
    <path d="M -5 -62 L -5 -50 M 5 -62 L 5 -50" stroke="#F2B845" strokeWidth={3} strokeLinecap="round" />
    <circle cx={0} cy={-84} r={17} fill="#F1D3B0" stroke="#121019" strokeWidth={2.5} />
    <path d="M -17 -86 Q -18 -102 0 -102 Q 18 -102 17 -86 Q 8 -92 0 -92 Q -8 -92 -17 -86 Z" fill="#2E2B3D" />
    <circle cx={6} cy={-84} r={2.4} fill="#121019" />
  </g>
);

/** The game viewport (1080 x 760): sky, baseplate with studs, the obby building in (`built` blocks), lava, flag, sign. */
export const Viewport: React.FC<{ t: number; built: number; id: string; avatar?: React.ReactNode; fall?: number }> = ({ t, built, id, avatar }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6CA6E6" />
        <stop offset="1" stopColor="#D5E9F7" />
      </linearGradient>
      <pattern id={`${id}studs`} width={60} height={26} patternUnits="userSpaceOnUse">
        <ellipse cx={30} cy={13} rx={9} ry={4} fill="#fff" opacity={0.18} />
      </pattern>
    </defs>
    <rect x={0} y={0} width={1080} height={760} fill={`url(#${id}sky)`} />
    {[[140, 90, 1], [760, 140, 1.3], [980, 70, 0.8]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + ((t * 0.15 * (i + 1)) % 40)} ${y}) scale(${s})`} opacity={0.9}>
        <ellipse cx={0} cy={0} rx={70} ry={22} fill="#fff" />
        <ellipse cx={40} cy={-12} rx={44} ry={20} fill="#fff" />
        <ellipse cx={-34} cy={-8} rx={36} ry={16} fill="#fff" />
      </g>
    ))}
    <path d="M -200 760 L 100 340 L 980 340 L 1280 760 Z" fill="#8A9A78" />
    <path d="M -200 760 L 100 340 L 980 340 L 1280 760 Z" fill={`url(#${id}studs)`} />
    <path d="M -200 760 L 100 340 L 980 340 L 1280 760 Z" fill="#000" opacity={0.06} />
    {/* the spawn pad */}
    <ellipse cx={170} cy={690} rx={70} ry={20} fill="#C94A4A" />
    <ellipse cx={170} cy={686} rx={58} ry={15} fill="#E8665E" />
    {/* lava where platform 3 isn't */}
    {built > 3 ? (
      <g>
        <rect x={OBBY[3].x - 6} y={OBBY[3].y + 34} width={150} height={44} rx={8} fill="#D9411E" />
        <rect x={OBBY[3].x - 6} y={OBBY[3].y + 34} width={150} height={14} rx={7} fill="#FF9A3C" opacity={0.9} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={OBBY[3].x + 20 + i * 46} cy={OBBY[3].y + 30 - Math.abs(Math.sin(t / 4 + i * 2)) * 14} r={7} fill="#FFB454" />
        ))}
      </g>
    ) : null}
    {[...OBBY].reverse().map((p, ri) => {
      const i = OBBY.length - 1 - ri;
      if (p.lava) return null;
      const a = clamp((built - i) / 1);
      if (a <= 0) return null;
      const pop = backOut(clamp(a * 1));
      return <Block key={i} x={p.x} y={p.y - (1 - pop) * 90} c={p.c} o={clamp(a * 2)} />;
    })}
    {/* checkpoint flags and the finish sign */}
    {built > 6 ? (
      <g transform={`translate(${OBBY[6].x + 82} ${OBBY[6].y - 66})`}>
        <rect x={-2} y={0} width={5} height={56} fill="#EEE" />
        <path d={`M 3 2 L 40 ${10 + Math.sin(t / 3) * 3} L 3 24 Z`} fill="#4CD27A" />
      </g>
    ) : null}
    {built > 11 ? (
      <g transform={`translate(${OBBY[11].x + 10} ${OBBY[11].y - 150})`}>
        <rect x={0} y={0} width={270} height={66} rx={10} fill="#222" stroke="#F2C94C" strokeWidth={4} />
        <text x={135} y={44} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={32} fill="#F2C94C">УРОВЕНЬ 100</text>
        <rect x={126} y={66} width={8} height={36} fill="#444" />
      </g>
    ) : null}
    {avatar}
  </g>
);

/** The Studio window in 1700 x 900 units. */
const Studio: React.FC<{ t: number; id: string; built?: number; typed?: string; sent?: boolean; reply?: number; avatar?: React.ReactNode; cursor?: boolean; title?: string }> = ({
  t, id, built = 0, typed = '', sent = false, reply = 0, avatar, cursor = true, title = 'Место1',
}) => (
  <g>
    <rect x={0} y={0} width={1700} height={900} fill={UI.bg} />
    {/* title bar and ribbon */}
    <rect x={0} y={0} width={1700} height={46} fill="#0F1013" />
    <Txt x={24} y={31} s={22} c={UI.dim}>{`${title} - Roblox Studio`}</Txt>
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={1620 + i * 28} cy={23} r={7} fill={['#4A4D57', '#4A4D57', '#C94A4A'][i]} />
    ))}
    <rect x={0} y={46} width={1700} height={74} fill={UI.panel} />
    {['ГЛАВНАЯ', 'МОДЕЛЬ', 'АВАТАР', 'ТЕСТ', 'ВИД', 'ПЛАГИНЫ'].map((n, i) => (
      <Txt key={n} x={30 + i * 130} y={78} s={20} c={i === 0 ? UI.blue : UI.dim}>{n}</Txt>
    ))}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} x={30 + i * 70} y={90} width={48} height={22} rx={5} fill={UI.panel2} />
    ))}
    <rect x={560} y={88} width={84} height={26} rx={6} fill={UI.green} opacity={0.9} />
    <path d="M 592 94 L 592 108 L 606 101 Z" fill="#0B2A17" />
    {/* explorer */}
    <rect x={0} y={120} width={250} height={780} fill={UI.panel} />
    <Txt x={18} y={152} s={20} c={UI.dim}>ОБОЗРЕВАТЕЛЬ</Txt>
    {['Рабочая область', '  Камера', '  Основа', '  Точка спавна', ...(built > 0 ? ['  Обби x100', '  Лава x1'] : []), 'Игроки', 'Освещение'].map((n, i) => (
      <Txt key={n} x={18} y={190 + i * 34} s={20} c={n.includes('Обби') ? UI.blue : UI.text}>{n}</Txt>
    ))}
    {/* viewport */}
    <svg x={250} y={120} width={1080} height={780} viewBox="0 0 1080 780">
      <g transform="translate(0 20)">
        <Viewport t={t} built={built} id={id} avatar={avatar} />
      </g>
    </svg>
    {/* assistant panel */}
    <rect x={1330} y={120} width={370} height={780} fill={UI.panel} />
    <Txt x={1354} y={156} s={22} c={UI.text}>Ассистент</Txt>
    <circle cx={1672} cy={148} r={9} fill={UI.blue} opacity={0.5 + 0.5 * Math.sin(t / 4)} />
    {sent ? (
      <g>
        <rect x={1350} y={190} width={330} height={52} rx={14} fill={UI.blue} />
        <Txt x={1368} y={224} s={22} c="#fff">сделай мне обби</Txt>
      </g>
    ) : null}
    {reply > 0 ? (
      <g opacity={clamp(reply * 3)}>
        <rect x={1350} y={262} width={330} height={150} rx={14} fill={UI.panel2} />
        <Txt x={1368} y={298} s={20} c={UI.text}>Готово! 100 уровней.</Txt>
        <Txt x={1368} y={330} s={20} c={UI.text}>Добавил лаву.</Txt>
        <Txt x={1368} y={362} s={20} c={UI.orange}>Не за что.</Txt>
        <path d="M 1370 388 L 1386 400 L 1410 376" stroke={UI.green} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ) : null}
    {/* the prompt box */}
    <rect x={1350} y={800} width={330} height={74} rx={16} fill={UI.bg} stroke={sent ? UI.line : UI.blue} strokeWidth={3} />
    {!sent ? <rect x={1350} y={800} width={330} height={74} rx={16} fill="none" stroke={UI.blue} strokeWidth={9} opacity={0.18 + 0.1 * Math.sin(t / 4)} /> : null}
    {!sent ? (
      <g>
        <Txt x={1370} y={846} s={22} c={typed ? UI.text : UI.dim}>{typed || 'Спроси что угодно...'}</Txt>
        {cursor && Math.floor(t / 8) % 2 === 0 ? <rect x={1372 + typed.length * 13.2} y={820} width={3} height={34} fill={UI.blue} /> : null}
      </g>
    ) : null}
    <rect x={0} y={884} width={1700} height={16} fill="#0F1013" />
    <Txt x={20} y={897} s={13} c={UI.dim}>Вывод</Txt>
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// S1: wide, the study at dusk: Monday, Pip at the desk, laptop glowing
// ---------------------------------------------------------------------------------------------------------------
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 930, y: 712, yaw: 0.45, look: 0.6, armL: { a: 20, b: 40 }, armR: { a: 24, b: 50 } } },
    { f: 12, p: { tilt: 2 } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 990], [len, 970]]), 600, kf(t, [[0, 1.05], [len, 1.2]]))}>
      <Study t={t} id="e1" veil={0.3} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimR" shadow={0} />
      <Desk x0={560} x1={1360} y={700} />
      <LaptopBack x={1000} y={690} w={170} glow={1.2} />
      {/* a sticker on the lid: 0.0038, the dollars one Robux pays a developer (DevEx) */}
      <g transform="translate(1000 650) rotate(-6)">
        <rect x={-24} y={-14} width={48} height={22} rx={5} fill="#F2C94C" />
        <text x={0} y={2} textAnchor="middle" fontFamily={F} fontSize={12} fill="#1A1230">0.0038</text>
      </g>
      <g transform="translate(150 170)">
        <rect x={0} y={0} width={470} height={64} rx={32} fill="#0B0A10" opacity={0.6} />
        <circle cx={34} cy={32} r={9} fill={UI.orange} opacity={0.6 + 0.4 * Math.sin(t / 3)} />
        <text x={62} y={42} fontFamily={F} fontSize={28} fill="#FFE9C0" letterSpacing={2}>ПОНЕДЕЛЬНИК 07:58</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S2: the window opens: Roblox Studio on the empty baseplate
// ---------------------------------------------------------------------------------------------------------------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pop = backOut(clamp(t / 10));
  const cx = kf(t, [[0, 850], [len, 1050]]);
  const cy = kf(t, [[0, 450], [len, 560]]);
  const z = kf(t, [[0, 1.2], [len, 1.55]]);
  return (
    <Screen t={t} id="e2" zoom={z * (0.9 + 0.1 * pop)} cx={cx} cy={cy}>
      <Studio t={t + 4} id="e2v" built={0} />
      <g opacity={1 - clamp((t - 4) / 8)}>
        <rect x={0} y={0} width={1700} height={900} fill="#0F1013" />
        <text x={850} y={460} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={86} fill="#fff">Studio</text>
        <rect x={650} y={500} width={400} height={8} rx={4} fill={UI.panel2} />
        <rect x={650} y={500} width={400 * clamp(t / 5)} height={8} rx={4} fill={UI.blue} />
      </g>
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S3: the Assistant box: "make me an obby" types in
// ---------------------------------------------------------------------------------------------------------------
const PROMPT = 'сделай мне обби';
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const n = clamp(Math.floor((t - 48) / 1.8), 0, PROMPT.length);
  const sent = t >= 74;
  return (
    <Screen t={t} id="e3" zoom={kf(t, [[0, 2.0], [len, 2.4]])} cx={1510} cy={kf(t, [[0, 760], [len, 700]])}>
      <Studio t={t + 12} id="e3v" built={0} typed={PROMPT.slice(0, n)} sent={sent} />
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S4: ten seconds later: the obby builds itself
// ---------------------------------------------------------------------------------------------------------------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const built = clamp((t - 10) / 3, 0, 12);
  const left = Math.max(0, 10 - Math.floor(((t - 4) / 50) * 10));
  return (
    <Screen t={t} id="e4" zoom={kf(t, [[0, 1.25], [len, 1.5]])} cx={kf(t, [[0, 900], [len, 800]])} cy={450}>
      <Studio t={t + 70} id="e4v" built={built} sent reply={clamp((t - 38) / 8)} />
      <g transform="translate(300 160)">
        <rect x={0} y={0} width={210} height={64} rx={32} fill="#0B0A10" opacity={0.7} />
        <circle cx={34} cy={32} r={10} fill={UI.blue} opacity={0.6 + 0.4 * Math.sin(t / 2)} />
        <text x={62} y={42} fontFamily={F} fontSize={30} fill={UI.text} letterSpacing={2}>{`00:${String(left).padStart(2, '0')}`}</text>
      </g>
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S5: you jump: the avatar hops the stages and falls once into the lava (OOF)
// ---------------------------------------------------------------------------------------------------------------
export const hop = (a: { x: number; y: number }, b: { x: number; y: number }, p: number, h = 70) => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p - Math.sin(Math.PI * p) * h });
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  let pos = topOf(0);
  let o = 1;
  let s = 1;
  if (t < 5) pos = hop(topOf(0), topOf(1), t / 5);
  else if (t < 10) pos = hop(topOf(1), topOf(2), (t - 5) / 5);
  else if (t < 14) pos = hop(topOf(2), { x: OBBY[3].x + 70, y: OBBY[3].y + 40 }, (t - 10) / 4, 40);
  else if (t < 17) {
    pos = { x: OBBY[3].x + 70, y: OBBY[3].y + 40 + (t - 14) * 8 };
    o = 1 - (t - 14) / 3;
  } else {
    pos = hop(topOf(2), topOf(4), clamp((t - 17) / 6), 120);
    o = clamp((t - 17) / 2);
    s = 1 + 0.2 * (1 - clamp((t - 17) / 3));
  }
  const avatar = (
    <g>
      <Mini x={pos.x} y={pos.y} s={s} o={o} run={Math.sin(t) * 0.6} arms={t < 14 ? 0.6 : 1} />
      {t >= 13 && t < 26 ? (
        <g transform={`translate(${OBBY[3].x + 70} ${OBBY[3].y - 90 - (t - 13) * 3})`}>
          <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={64 * backOut(clamp((t - 13) / 3))} fill="#fff" stroke="#1A1230" strokeWidth={7} paintOrder="stroke">oof</text>
        </g>
      ) : null}
    </g>
  );
  return (
    <Screen t={t} id="e5" zoom={kf(t, [[0, 1.7], [len, 1.9]])} cx={kf(t, [[0, 830], [len, 950]])} cy={kf(t, [[0, 600], [len, 540]])}>
      <Studio t={t + 120} id="e5v" built={12} sent reply={1} avatar={avatar} />
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S6: you win: Pip leans back, fists up
// ---------------------------------------------------------------------------------------------------------------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 900, y: 712, yaw: 0.4, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 50, b: 30 }, tilt: 2 } },
    { f: 8, p: { tilt: -9, headTilt: -5, armL: { a: 165, b: 110 }, armR: { a: 165, b: 110 }, look: 0.2, squash: -0.03 }, ease: easeOut },
    { f: 14, p: { tilt: -7 } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 990], [len, 970]]), 590, kf(t, [[0, 1.8], [len, 1.9]]))}>
      <Study t={t + 60} id="e6" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [7, 'smug']]) }} rimId="rimR" shadow={0} />
      <Desk x0={560} x1={1360} y={700} lamp={false} />
      <FloatLabel x={1220} y={470} t={t - 6} text="ПОБЕДА!" size={84} />
      <Sparkle x={1190} y={600} t={t - 8} s={0.9} />
      <Foreground blur={10}>
        <path d="M 1500 1000 Q 1380 800 1430 600 Q 1470 800 1580 980 Z" fill="#0E1610" />
      </Foreground>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S7: Mo on the bed with a laptop, the clock stuck at 4:04
// ---------------------------------------------------------------------------------------------------------------
const MO_SIT = bedSit(0.26);
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: MO_SIT.x, y: MO_SIT.y, scale: MO_SIT.scale, yaw: 0.6, look: 0.8, legR: { a: 80, b: -80 }, legL: { a: 80, b: -80 }, armR: { a: 40, b: 70 }, armL: { a: 40, b: 70 }, facing: 1 } },
    { f: 10, p: { armR: { a: 50, b: 80 }, armL: { a: 44, b: 80 }, headTilt: -4 } },
    { f: 20, p: { armR: { a: 40, b: 70 }, armL: { a: 38, b: 70 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 880], [len, 850]]), 560, kf(t, [[0, 1.5], [len, 1.62]]))}>
      <Bedroom t={t + 50} id="e7" duvet={false} clock="04:04" lamp={1} crossed={0} />
      <Hero look={MO} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [14, 'smug']]) }} rimId="rimR" shadow={0} />
      <BedDuvet knees={0.5} />
      <LaptopBack x={MO_SIT.x + 150} y={MO_SIT.y + 70} w={170} glow={1.2} tilt={-4} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S8: Mo's tycoon: cash ticking, a REBIRTH button
// ---------------------------------------------------------------------------------------------------------------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const cash = Math.round(1000 * Math.pow(1.045, t * 1.2) * (1 + easeOut(clamp(t / 40)) * 9));
  const pulse = 1 + 0.06 * Math.sin(t / 2.2);
  return (
    <Screen t={t} id="e8" zoom={kf(t, [[0, 1.0], [len, 1.12]])} cx={850} cy={450}>
      <rect x={0} y={0} width={1700} height={900} fill="#9FD0F2" />
      <rect x={0} y={560} width={1700} height={340} fill="#7FA05A" />
      <path d="M 0 560 L 1700 560 L 1700 600 L 0 600 Z" fill="#6A8A4A" />
      {/* a factory: dropper, conveyor, collector */}
      <Block x={200} y={400} w={190} h={150} d={80} c="#C94A4A" />
      <Block x={240} y={320} w={110} h={90} d={50} c="#E8665E" />
      <Block x={440} y={540} w={720} h={36} d={70} c="#555B66" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={460 + ((i * 80 + t * 6) % 700)} y={522} width={28} height={16} rx={4} fill="#F2C94C" />
      ))}
      <Block x={1220} y={420} w={200} h={130} d={80} c="#3E8EDE" />
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((t * 1.8 + i * 18) % 60) / 60;
        return (
          <g key={i} transform={`translate(${1320 + (rnd(i, 3) - 0.5) * 80} ${380 - p * 150})`} opacity={1 - p}>
            <circle r={18} fill="#F2C94C" stroke="#A8801A" strokeWidth={4} />
            <text y={7} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={22} fill="#A8801A">$</text>
          </g>
        );
      })}
      <g transform="translate(60 60)">
        <rect x={0} y={0} width={470} height={96} rx={20} fill="#0B0A10" opacity={0.75} />
        <text x={28} y={66} fontFamily={FONT.title} fontWeight={800} fontSize={58} fill="#F2C94C">{`$ ${cash.toLocaleString('en-US')}`}</text>
      </g>
      <g transform={`translate(1300 740) scale(${pulse})`}>
        <rect x={-270} y={-60} width={540} height={120} rx={26} fill="#9B6BDF" stroke="#fff" strokeWidth={6} />
        <text y={14} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={44} fill="#fff">ПЕРЕРОЖДЕНИЕ</text>
      </g>
      <Txt x={60} y={860} s={26} c="#1A1230">Мега-тайкун Мо</Txt>
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S9: the little sister at the island with a laptop
// ---------------------------------------------------------------------------------------------------------------
const KID_STAND = (() => {
  const s = stand(KITCHEN, 0.42, 0.4);
  const feet = s.y + LEG_LEN * s.scale;
  const sc = s.scale * 0.86;
  return { x: s.x, y: feet - LEG_LEN * sc, scale: sc };
})();
const kitchenCam = (t: number, len: number, cx = 960, z0 = 1.85, z1 = 1.95) => camT(kf(t, [[0, cx], [len, cx + 10]]), 570, kf(t, [[0, z0], [len, z1]]));
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: KID_STAND.x, y: KID_STAND.y, scale: KID_STAND.scale, yaw: 0.3, look: 0.5, armL: { a: 36, b: 50 }, armR: { a: 36, b: 50 } } },
    { f: 8, p: { headTilt: 6, armR: { a: 44, b: 60 } } },
  ]);
  return (
    <g transform={kitchenCam(t, len)}>
      <Kitchen t={t + 100} id="e9" />
      <Hero look={SIS} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [14, 'smug']]) }} rimId="rimR" shadow={0} />
      <KitchenIsland />
      <LaptopBack x={KID_STAND.x + 20} y={KID_STAND.y + 130} w={150} glow={1.1} />
      <Foreground blur={10}>
        <path d="M 1260 1000 Q 1300 760 1420 700 Q 1380 820 1400 1000 Z" fill="#0E1610" />
      </Foreground>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S10: the pet egg hatches: Legendary 0.0001%
// ---------------------------------------------------------------------------------------------------------------
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const wob = t < 33 ? Math.sin(t * 1.6) * Math.min(6 + t * 0.5, 18) : 0;
  const hatch = clamp((t - 33) / 4);
  const rainbow = RAINBOW[Math.floor(t / 2) % 6];
  return (
    <Screen t={t} id="e10" zoom={kf(t, [[0, 1.3], [len, 1.5]])} cx={850} cy={470}>
      <rect x={0} y={0} width={1700} height={900} fill="#F6C6D8" />
      <rect x={0} y={640} width={1700} height={260} fill="#E9A9C2" />
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={rnd(i, 1) * 1700} cy={80 + rnd(i, 2) * 500} r={10 + rnd(i, 3) * 26} fill="#fff" opacity={0.35} />
      ))}
      {hatch < 0.5 ? (
        <g transform={`translate(850 540) rotate(${wob})`}>
          <ellipse cx={0} cy={110} rx={150} ry={30} fill="#000" opacity={0.15} />
          <path d="M 0 -200 Q 150 -190 150 0 Q 150 120 0 120 Q -150 120 -150 0 Q -150 -190 0 -200 Z" fill="#FFF3D6" stroke="#C9A24C" strokeWidth={8} />
          {[[-60, -80], [50, -20], [-20, 40], [70, -110]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={20 + i * 3} fill="#6AC3B5" opacity={0.85} />
          ))}
          {t > 20 ? <path d="M -70 -20 L -30 -50 L 0 -10 L 40 -48 L 80 -10" stroke="#5A3A18" strokeWidth={7} fill="none" strokeLinejoin="round" /> : null}
        </g>
      ) : (
        <g transform={`translate(850 540) scale(${backOut(hatch)})`}>
          {/* a round pet: body, ears, a happy face */}
          <ellipse cx={0} cy={110} rx={140} ry={26} fill="#000" opacity={0.15} />
          <ellipse cx={0} cy={20} rx={150} ry={130} fill="#F2B866" stroke="#8A5A22" strokeWidth={8} />
          <ellipse cx={-110} cy={-90} rx={40} ry={70} fill="#E39B44" stroke="#8A5A22" strokeWidth={8} transform="rotate(-18 -110 -90)" />
          <ellipse cx={110} cy={-90} rx={40} ry={70} fill="#E39B44" stroke="#8A5A22" strokeWidth={8} transform="rotate(18 110 -90)" />
          <circle cx={-48} cy={-10} r={16} fill="#1A1230" />
          <circle cx={48} cy={-10} r={16} fill="#1A1230" />
          <circle cx={-43} cy={-16} r={5} fill="#fff" />
          <circle cx={53} cy={-16} r={5} fill="#fff" />
          <path d="M -34 40 Q 0 76 34 40" stroke="#1A1230" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M 0 14 L -14 26 L 14 26 Z" fill="#1A1230" />
        </g>
      )}
      {hatch >= 0.5 ? (
        <g transform={`translate(850 270) scale(${backOut(clamp((t - 37) / 5))})`}>
          <rect x={-420} y={-60} width={840} height={140} rx={28} fill="#0B0A10" opacity={0.85} />
          <text y={-2} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={70} fill={rainbow}>ЛЕГЕНДАРНЫЙ!</text>
          <text y={56} textAnchor="middle" fontFamily={F} fontSize={34} fill="#fff" letterSpacing={3}>ШАНС ВЫПАДЕНИЯ 0,0001%</text>
        </g>
      ) : null}
      {hatch >= 0.5 ? Array.from({ length: 22 }).map((_, i) => {
        const p = clamp((t - 35) / 22);
        return <rect key={i} x={850 + (rnd(i, 4) - 0.5) * 1300 * p} y={300 + p * p * 500 - (1 - p) * 200 * rnd(i, 5)} width={16} height={10} fill={RAINBOW[i % 6]} transform={`rotate(${rnd(i, 6) * 360 + p * 400} ${850 + (rnd(i, 4) - 0.5) * 1300 * p} ${300 + p * p * 500})`} />;
      }) : null}
      <Txt x={60} y={860} s={26} c="#5A1A3A">Питомцы Делюкс</Txt>
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S11: mum at the stove with a laptop
// ---------------------------------------------------------------------------------------------------------------
const MOM_STAND = stand(KITCHEN, 0.5, 0.4);
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: MOM_STAND.x, y: MOM_STAND.y, scale: MOM_STAND.scale, yaw: -0.3, look: -0.5, armL: { a: 38, b: 50 }, armR: { a: 38, b: 50 } } },
    { f: 8, p: { headTilt: -5 } },
  ]);
  return (
    <g transform={kitchenCam(t, len, 900)}>
      <Kitchen t={t + 160} id="e11" />
      <Hero look={MOM} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [12, 'happy']]) }} rimId="rimL" shadow={0} />
      <KitchenIsland />
      <LaptopBack x={MOM_STAND.x - 10} y={MOM_STAND.y + 150} w={170} glow={1.1} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S12: Grandma's Cookie Tycoon: a recipe card, a Play button
// ---------------------------------------------------------------------------------------------------------------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const press = clamp((t - 44) / 3);
  return (
    <Screen t={t} id="e12" zoom={kf(t, [[0, 1.25], [len, 1.45]])} cx={850} cy={450}>
      <rect x={0} y={0} width={1700} height={900} fill="#F2E3C6" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={i * 150} y={0} width={75} height={900} fill="#EBD8B2" opacity={0.6} />
      ))}
      {/* the recipe card */}
      <g transform="translate(380 150) rotate(-3)">
        <rect x={0} y={0} width={560} height={600} rx={20} fill="#FFFDF5" stroke="#C9A24C" strokeWidth={6} />
        <text x={280} y={86} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#8A4A22">Бабушкины</text>
        <text x={280} y={146} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#8A4A22">печеньки</text>
        {['2 стакана муки', '1 стакан сахара', '200 г шоколада', '1 духовка (построй)'].map((l, i) => (
          <text key={l} x={50} y={240 + i * 58} fontFamily={F} fontSize={32} fill="#5A3A1A" opacity={clamp((t - 4 - i * 5) / 4)}>{`- ${l}`}</text>
        ))}
        <circle cx={430} cy={530} r={70} fill="#B7733A" stroke="#6A3E18" strokeWidth={6} />
        {[[405, 505], [450, 540], [420, 560], [460, 505]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={10} fill="#4A2A12" />
        ))}
      </g>
      <g transform={`translate(1210 700) scale(${1 - 0.1 * press})`}>
        <rect x={-190} y={-70} width={380} height={140} rx={30} fill="#4CAF6A" stroke="#fff" strokeWidth={8} />
        <path d="M -150 -34 L -150 34 L -84 0 Z" fill="#fff" />
        <text x={36} y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={46} fill="#fff">ИГРАТЬ</text>
      </g>
      <Txt x={60} y={860} s={26} c="#5A3A1A">автор: Мама (12 посещений)</Txt>
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S13: by Friday the whole city's windows fill with screen light
// ---------------------------------------------------------------------------------------------------------------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const lit = 1 + 2.4 * easeOut(clamp(t / 70));
  return (
    <g transform={camT(960, kf(t, [[0, 560], [len, 530]]), kf(t, [[0, 1.0], [len, 1.16]]))}>
      <Rooftop t={t + 20} sunX={960} sunY={700} low={0} cityLit={lit} />
      {/* screen-blue wash rolling over the skyline, window by window */}
      {Array.from({ length: 18 }).map((_, i) => {
        const a = clamp((t - i * 3.4) / 8);
        return <rect key={i} x={60 + i * 98} y={280 + rnd(i, 1) * 200} width={44} height={58} fill="#7FD4FF" opacity={0.5 * a * (0.7 + 0.3 * Math.sin(t / 2 + i))} style={{ mixBlendMode: 'screen' }} />;
      })}
      <Glow x={960} y={520} r={900} kind="cool" o={0.22 * clamp(t / 60)} />
      <g transform="translate(150 150)">
        <rect x={0} y={0} width={400} height={64} rx={32} fill="#0B0A10" opacity={0.6} />
        <circle cx={34} cy={32} r={9} fill={UI.red} opacity={0.6 + 0.4 * Math.sin(t / 3)} />
        <text x={62} y={42} fontFamily={F} fontSize={28} fill="#FFE9C0" letterSpacing={2}>ПЯТНИЦА 23:59</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S14: the front page: ten million obbies
// ---------------------------------------------------------------------------------------------------------------
const TILES = [
  ['Обби Обби Обби', '1,2 млн'], ['Побег из обби VIP', '880 тыс.'], ['Ещё одно обби', '660 тыс.'], ['Очень лёгкое обби', '500 тыс.'],
  ['Укради печеньку', '25,4 млн'], ['Выращивай печеньку', '3,1 млн'], ['Обби на 100 уровней', '420 тыс.'], ['Обби-тайкун-обби', '390 тыс.'],
  ['Обби 2 (настоящее)', '310 тыс.'], ['Лава обби!!', '280 тыс.'], ['Котики обби', '240 тыс.'], ['Обби из обби', '200 тыс.'],
];
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const total = Math.round(10_000_000 * easeOut(clamp(t / 50)));
  return (
    <Screen t={t} id="e14" zoom={kf(t, [[0, 1.0], [len, 1.18]])} cx={850} cy={kf(t, [[0, 400], [len, 470]])}>
      <rect x={0} y={0} width={1700} height={900} fill="#1B1D23" />
      <rect x={0} y={0} width={1700} height={110} fill="#24262C" />
      <Txt x={40} y={72} s={36} c="#fff">Рекомендации</Txt>
      {['Обби', 'Тайкуны', 'Симуляторы', 'Новое'].map((n, i) => (
        <Txt key={n} x={470 + i * 190} y={72} s={26} c={i === 0 ? UI.blue : UI.dim}>{n}</Txt>
      ))}
      <Txt x={1660} y={72} s={30} c={UI.orange} a="end">{`${total.toLocaleString('ru-RU')} обби`}</Txt>
      {TILES.map(([name, pl], i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const a = clamp((t - i * 2) / 6);
        const big = name === 'Укради печеньку';
        return (
          <g key={name} transform={`translate(${50 + col * 405} ${150 + row * 245 - (1 - a) * 40})`} opacity={a}>
            <rect x={0} y={0} width={380} height={225} rx={16} fill={RAINBOW[(i * 5 + 1) % 6]} />
            <rect x={0} y={0} width={380} height={225} rx={16} fill="#000" opacity={0.28} />
            {[0, 1, 2, 3].map((k) => (
              <Block key={k} x={40 + k * 70} y={150 - k * 24} w={70} h={18} d={30} c={RAINBOW[(i + k) % 6]} />
            ))}
            <rect x={0} y={150} width={380} height={75} rx={16} fill="#0B0A10" opacity={0.78} />
            <text x={18} y={186} fontFamily={FONT.title} fontWeight={800} fontSize={25} fill="#fff">{name}</text>
            <text x={18} y={212} fontFamily={F} fontSize={20} fill={big ? '#FFD966' : UI.dim}>{`● ${pl} играют`}</text>
            {big ? <rect x={0} y={0} width={380} height={225} rx={16} fill="none" stroke="#FFD966" strokeWidth={6} /> : null}
          </g>
        );
      })}
    </Screen>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S15: close-up: Pip's face lit by the screen, flicking through games: one, another, another
// ---------------------------------------------------------------------------------------------------------------
const FLICK = ['#7FD4FF', '#FFB454', '#B58CFF'];
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 5.4 * (1 + 0.05 * clamp(t / len));
  const k = t < 44 ? 0 : t < 76 ? 1 : 2;
  const since = t - [0, 44, 76][k];
  const head = { x: 1060, y: 640 };
  const pose: Pose = {
    ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: -0.25, look: -0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 },
    headTilt: kf(t, [[0, 0], [len, -4]]), ...faceAt(t, [[0, 'happy'], [44, 'neutral'], [76, 'tired']]),
  };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-420 -180) scale(1.5)">
          <Study t={t + 300} id="e15" veil={0.5} />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.45} />
      <Hero look={PIP} pose={pose} rimId="rimBlueL" shadow={0} />
      {/* the screen's colour washes over his face, a new one each game, with a one-frame flash on each flick */}
      <rect x={0} y={0} width={1920} height={1080} fill={FLICK[k]} opacity={0.1 + 0.05 * Math.sin(t) + (since < 2 ? 0.25 : 0)} style={{ mixBlendMode: 'screen' }} />
      <g transform="translate(170 150)">
        <rect x={0} y={0} width={300} height={64} rx={32} fill="#0B0A10" opacity={0.6} />
        <text x={150} y={43} textAnchor="middle" fontFamily={F} fontSize={30} fill={UI.text} letterSpacing={3}>{`ИГРА №${[1, 2, 3][k]}`}</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S16: the title over the city at dusk
// ---------------------------------------------------------------------------------------------------------------
const ROOF = 840;
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: ROOF - LEG_LEN * 0.62, scale: 0.62, yaw: 0, armL: { a: 20, b: 6 }, armR: { a: 20, b: 6 } } },
    { f: 18, p: {} },
    { f: 26, p: { armL: { a: 150, b: 10 }, armR: { a: 150, b: 10 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 545]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
      <Rooftop t={t + 90} sunX={960} sunY={690 - 40 * easeOut(clamp(t / 40))} cityLit={2.4} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0.6} />
      <TitleCard t={t} lines={['ЧТО, ЕСЛИ ВСЕ СТАНУТ', 'РАЗРАБОТЧИКАМИ ROBLOX С ИИ?']} accent="ROBLOX" accentT={52} size={74} y={170} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S17: sounds amazing: Pip, thumb up, smug
// ---------------------------------------------------------------------------------------------------------------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 900, y: 712, yaw: 0.4, look: 0.5, armL: { a: 14, b: -6 }, armR: { a: 50, b: 30 }, tilt: 2 } },
    { f: 10, p: { tilt: -6, headTilt: -4, armR: { a: 130, b: 70 }, look: 0.1 }, ease: easeOut },
    { f: 16, p: { tilt: -5 } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 980], [len, 960]]), 590, kf(t, [[0, 1.8], [len, 1.95]]))}>
      <Study t={t + 100} id="e17" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [10, 'cool']]), handR: 'open' }} rimId="rimR" shadow={0} />
      <Desk x0={560} x1={1360} y={700} lamp={false} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S18: the math: 8,000,000,000 games, one a minute
// ---------------------------------------------------------------------------------------------------------------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.05]])}) translate(-960 -540)`}>
    <Schematic t={t} id="e18" />
    <SchLabel x={960} y={150} t={t - 2} text="ПОСЧИТАЕМ" size={44} color={SCH.dim} />
    {/* a wall of tiny game tiles */}
    {Array.from({ length: 40 }).map((_, i) => {
      const a = clamp((t - 6 - i * 0.7) / 4);
      return <rect key={i} x={260 + (i % 10) * 138} y={210 + Math.floor(i / 10) * 74} width={118} height={54} rx={9} fill={RAINBOW[i % 6]} opacity={0.75 * a} />;
    })}
    <CountUp x={960} y={620} t={t - 14} to={8e9} dur={40} size={120} format={(v) => Math.round(v).toLocaleString('ru-RU')} />
    <SchLabel x={960} y={700} t={t - 20} text="ИГР" size={46} color={SCH.dim} />
    <Arrow x0={660} y0={790} x1={1260} y1={790} t={t - 50} />
    <SchLabel x={960} y={870} t={t - 62} text="1 ИГРА В МИНУТУ" size={52} />
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// S19: the years counting up to 15,220
// ---------------------------------------------------------------------------------------------------------------
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.06]])}) translate(-960 -540)`}>
    <Schematic t={t + 40} id="e19" />
    <SchLabel x={960} y={190} t={t - 2} text="8 000 000 000 МИНУТ" size={50} color={SCH.dim} />
    <SchLabel x={960} y={270} t={t - 8} text="÷ 525 600 МИНУТ В ГОДУ" size={42} color={SCH.dim} />
    <CountUp x={960} y={560} t={t - 16} to={15220} dur={46} size={260} format={(v) => Math.round(v).toLocaleString('ru-RU')} />
    <SchLabel x={960} y={650} t={t - 24} text="ЛЕТ" size={70} />
    <SchLabel x={960} y={760} t={t - 52} text="БЕЗ СНА. БЕЗ ПЕРЕРЫВОВ. БЕЗ ПЕРЕКУСОВ." size={38} color={SCH.dim} />
    <SchLabel x={960} y={850} t={t - 64} text="ПОСЛЕДНЯЯ ИГРА ЗАГРУЗИТСЯ В 17 246 ГОДУ" size={40} color={SCH.live} />
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// S20: the classroom: everybody builds, nobody plays
// ---------------------------------------------------------------------------------------------------------------
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 900], [len, 920]]), 470, kf(t, [[0, 1.0], [len, 1.12]]))}>
    <Classroom t={t + 40} id="e20" />
    {/* every desk has a glowing laptop lid, the light flickering like a build log */}
    {[[200, 715], [734, 700], [1110, 650], [650, 645]].map(([x, y], i) => (
      <LaptopBack key={i} x={x} y={y} w={110} glow={1.3} tilt={0} />
    ))}
    <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.18} />
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// S21: one account card in the dark: Suit, level 1, no game, just watching
// ---------------------------------------------------------------------------------------------------------------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const row = (i: number, at: number) => clamp((t - at) / 6);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <Glow x={960} y={540} r={900} kind="cool" o={0.18} />
      <g transform={`translate(960 540) scale(${kf(t, [[0, 1.0], [len, 1.1]])}) translate(-960 -540)`}>
        <rect x={360} y={130} width={1200} height={820} rx={34} fill={UI.panel} stroke={UI.line} strokeWidth={4} />
        {/* the avatar: our suit, in a square */}
        <rect x={420} y={190} width={400} height={400} rx={24} fill="#15161A" />
        <g transform="translate(420 190) scale(1)">
          <clipPath id="s21clip"><rect x={0} y={0} width={400} height={400} rx={24} /></clipPath>
          <g clipPath="url(#s21clip)">
            <Hero look={SUIT} pose={{ ...basePose, x: 200, y: 230 - HEAD.y * 3.0, scale: 3.0, yaw: 0.1, look: kf(t, [[0, 0.8], [len, -0.8]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } }} rimId="rimR" shadow={0} />
          </g>
        </g>
        <g opacity={row(0, 20)}>
          <Txt x={880} y={270} s={74} c="#fff">Костюм</Txt>
          <circle cx={1210} cy={252} r={22} fill={UI.blue} />
          <path d="M 1200 252 L 1208 260 L 1222 244" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={880} y={330} s={30} c={UI.dim}>@kostyum</Txt>
        </g>
        <g opacity={row(1, 50)}>
          <Txt x={880} y={420} s={44} c={UI.orange}>Уровень 1</Txt>
          <rect x={880} y={440} width={520} height={16} rx={8} fill={UI.panel2} />
          <rect x={880} y={440} width={14} height={16} rx={8} fill={UI.orange} />
        </g>
        <g opacity={row(2, 72)}>
          <Txt x={880} y={530} s={44} c={UI.text}>Игр: 0</Txt>
          <Txt x={1220} y={530} s={44} c={UI.text}>Друзей: 0</Txt>
        </g>
        <g opacity={row(3, 92)}>
          <Txt x={420} y={680} s={36} c={UI.dim}>С нами с 1-го дня</Txt>
          <Txt x={420} y={740} s={36} c={UI.dim}>Значков: 1 («Добро пожаловать»)</Txt>
          <Txt x={420} y={800} s={36} c={UI.dim}>Подписан на: всех</Txt>
        </g>
        <g opacity={row(4, 110)}>
          <circle cx={1140} cy={870} r={14} fill={UI.green} opacity={0.5 + 0.5 * Math.sin(t / 3)} />
          <Txt x={1180} y={884} s={40} c={UI.green}>наблюдает</Txt>
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S22: end card: USERNAME: SUIT, PART 1 OF 5
// ---------------------------------------------------------------------------------------------------------------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 12) / 8));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <Glow x={960} y={520} r={900} kind="red" o={0.3 * clamp(t / 20)} />
      <g transform={`translate(960 400) scale(${a})`}>
        <text textAnchor="middle" fontFamily={F} fontSize={64} fill="#FFE9C0" letterSpacing={10}>НИК:</text>
      </g>
      <g transform={`translate(960 640) scale(${b * (1 + 0.012 * Math.sin(t / 3))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={260} fill="#fff" stroke="#A8323E" strokeWidth={10} paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 40px #FF3344)' }}>КОСТЮМ</text>
      </g>
      <g opacity={clamp((t - 34) / 10)}>
        <rect x={660} y={880} width={600} height={80} rx={40} fill="#0B0A10" opacity={0.7} />
        <text x={960} y={934} textAnchor="middle" fontFamily={F} fontSize={40} fill={UI.text} letterSpacing={6}>ЧАСТЬ 1 ИЗ 5</text>
      </g>
    </g>
  );
};
