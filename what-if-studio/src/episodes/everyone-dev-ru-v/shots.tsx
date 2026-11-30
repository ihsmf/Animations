import React from 'react';
import {
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, easeOut, backOut, rnd, camT, LOOKS, LEG_LEN, HEAD,
  Study, Desk, Rooftop, Schematic, SCH, Arrow, SchLabel, CountUp, Foreground, Sparkle, FloatLabel, FONT, ShotProps,
} from '../../engine';
import * as B from '../everyone-dev-ru/shots';
import { Viewport, Block, Mini, UI, RAINBOW, OBBY, topOf, hop } from '../everyone-dev-ru/shots';

// Part 1, vertical 9:16 (1080 x 1920). Shots with people and rooms re-use the 16:9 shots, cropped to a tall window
// around the subject (Crop). Everything with wide layouts (screens, the front page, schematics, title, cards) is
// drawn again natively for a tall frame.

const PIP = LOOKS.pipHood;
const SUIT = LOOKS.suit;
const F = FONT.ui;
export const camV = (cx: number, cy: number, z: number) => `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;

/** A tall window onto the 1920 x 1080 world: full height, 608 world units wide, centred on (fx, fy). */
export const Crop: React.FC<{ fx: number; fy?: number; z?: number; children: React.ReactNode }> = ({ fx, fy = 540, z = 1, children }) => (
  <g transform={camV(fx, fy, (1920 / 1080) * z)}>{children}</g>
);

export const Pill: React.FC<{ text: string; dot?: string; t: number; y?: number; w?: number }> = ({ text, dot = UI.orange, t, y = 150, w = 760 }) => (
  <g transform={`translate(${540 - w / 2} ${y})`}>
    <rect x={0} y={0} width={w} height={88} rx={44} fill="#0B0A10" opacity={0.62} />
    <circle cx={46} cy={44} r={12} fill={dot} opacity={0.6 + 0.4 * Math.sin(t / 3)} />
    <text x={80} y={58} fontFamily={F} fontSize={38} fill="#FFE9C0" letterSpacing={3}>{text}</text>
  </g>
);

export const wrap = (Base: React.FC<ShotProps>, fx: number, extra?: (p: ShotProps) => React.ReactNode, fy = 540, z = 1): React.FC<ShotProps> => (p) => (
  <g>
    <Crop fx={fx} fy={fy} z={z}>
      <Base {...p} />
    </Crop>
    {extra ? extra(p) : null}
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// Studio, tall: title bar and ribbon, the viewport (1080 x 760), the Assistant under it
// ---------------------------------------------------------------------------------------------------------------
export const StudioV: React.FC<{ t: number; id: string; built?: number; typed?: string; sent?: boolean; reply?: number; avatar?: React.ReactNode; prompt?: string; lines?: [string, string, string] }> = ({
  t, id, built = 0, typed = '', sent = false, reply = 0, avatar, prompt = 'сделай мне обби', lines = ['Готово! 100 уровней.', 'Добавил лаву.', 'Не за что.'],
}) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={UI.bg} />
    <rect x={0} y={0} width={1080} height={90} fill="#0F1013" />
    <text x={32} y={59} fontFamily={F} fontSize={32} fill={UI.dim}>Место1 - Roblox Studio</text>
    {[0, 1, 2].map((i) => <circle key={i} cx={930 + i * 50} cy={45} r={11} fill={['#4A4D57', '#4A4D57', '#C94A4A'][i]} />)}
    <rect x={0} y={90} width={1080} height={110} fill={UI.panel} />
    {['ГЛАВНАЯ', 'МОДЕЛЬ', 'АВАТАР', 'ТЕСТ', 'ВИД', 'ПЛАГИНЫ'].map((n, i) => (
      <text key={n} x={26 + i * 172} y={160} fontFamily={F} fontSize={26} fill={i === 0 ? UI.blue : UI.dim}>{n}</text>
    ))}
    <svg x={0} y={200} width={1080} height={760} viewBox="0 0 1080 760">
      <Viewport t={t} built={built} id={id} avatar={avatar} />
    </svg>
    <rect x={0} y={960} width={1080} height={960} fill={UI.panel} />
    <text x={40} y={1034} fontFamily={F} fontSize={44} fill={UI.text}>Ассистент</text>
    <circle cx={1010} cy={1018} r={14} fill={UI.blue} opacity={0.5 + 0.5 * Math.sin(t / 4)} />
    {sent ? (
      <g>
        <rect x={140} y={1070} width={900} height={104} rx={30} fill={UI.blue} />
        <text x={176} y={1138} fontFamily={F} fontSize={44} fill="#fff">{prompt}</text>
      </g>
    ) : null}
    {reply > 0 ? (
      <g opacity={clamp(reply * 3)}>
        <rect x={40} y={1210} width={900} height={340} rx={30} fill={UI.panel2} />
        <text x={76} y={1288} fontFamily={F} fontSize={44} fill={UI.text}>{lines[0]}</text>
        <text x={76} y={1356} fontFamily={F} fontSize={44} fill={UI.text}>{lines[1]}</text>
        <text x={76} y={1424} fontFamily={F} fontSize={44} fill={UI.orange}>{lines[2]}</text>
        <path d="M 80 1480 L 106 1504 L 150 1458" stroke={UI.green} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ) : null}
    <rect x={40} y={1710} width={1000} height={150} rx={36} fill={UI.bg} stroke={sent ? UI.line : UI.blue} strokeWidth={5} />
    {!sent ? <rect x={40} y={1710} width={1000} height={150} rx={36} fill="none" stroke={UI.blue} strokeWidth={16} opacity={0.18 + 0.1 * Math.sin(t / 4)} /> : null}
    {!sent ? (
      <g>
        <text x={84} y={1802} fontFamily={F} fontSize={44} fill={typed ? UI.text : UI.dim}>{typed || 'Спроси что угодно...'}</text>
        {Math.floor(t / 8) % 2 === 0 ? <rect x={86 + typed.length * 26.5} y={1742} width={5} height={86} fill={UI.blue} /> : null}
      </g>
    ) : null}
  </g>
);

export const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#060509" />
    {children}
  </g>
);

export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pop = backOut(clamp(t / 10));
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 600], [len, 700]]), kf(t, [[0, 1.5], [len, 1.1]]) * (0.92 + 0.08 * pop))}>
        <StudioV t={t + 4} id="v2" built={0} />
      </g>
      <g opacity={1 - clamp((t - 4) / 8)}>
        <rect x={0} y={0} width={1080} height={1920} fill="#0F1013" />
        <text x={540} y={980} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill="#fff">Studio</text>
        <rect x={290} y={1030} width={500} height={10} rx={5} fill={UI.panel2} />
        <rect x={290} y={1030} width={500 * clamp(t / 5)} height={10} rx={5} fill={UI.blue} />
      </g>
    </Dark>
  );
};

const PROMPT = 'сделай мне обби';
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const n = clamp(Math.floor((t - 48) / 1.8), 0, PROMPT.length);
  const sent = t >= 74;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 1180], [len, 1120]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
        <StudioV t={t + 12} id="v3" built={0} typed={PROMPT.slice(0, n)} sent={sent} />
      </g>
    </Dark>
  );
};

export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const built = clamp((t - 10) / 3, 0, 12);
  const left = Math.max(0, 10 - Math.floor(((t - 4) / 50) * 10));
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 960], [len, 900]]), kf(t, [[0, 1.0], [len, 1.06]]))}>
        <StudioV t={t + 70} id="v4" built={built} sent reply={clamp((t - 38) / 8)} />
        <g transform="translate(36 236)">
          <rect x={0} y={0} width={250} height={78} rx={39} fill="#0B0A10" opacity={0.7} />
          <circle cx={42} cy={39} r={12} fill={UI.blue} opacity={0.6 + 0.4 * Math.sin(t / 2)} />
          <text x={76} y={52} fontFamily={F} fontSize={36} fill={UI.text} letterSpacing={2}>{`00:${String(left).padStart(2, '0')}`}</text>
        </g>
      </g>
    </Dark>
  );
};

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
  const cx = clamp(pos.x + 60, 260, 820);
  const cy = 580;
  return (
    <Dark>
      <g transform={camV(cx, cy, 2.5)}>
        <StudioV t={t + 120} id="v5" built={12} sent reply={1} avatar={avatar} />
      </g>
    </Dark>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S6: Pip wins (label above his head, inside the tall window)
// ---------------------------------------------------------------------------------------------------------------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 900, y: 712, yaw: 0.4, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 50, b: 30 }, tilt: 2 } },
    { f: 8, p: { tilt: -9, headTilt: -5, armL: { a: 165, b: 110 }, armR: { a: 165, b: 110 }, look: 0.2, squash: -0.03 }, ease: easeOut },
    { f: 14, p: { tilt: -7 } },
  ]);
  return (
    <Crop fx={800}>
      <g transform={camT(kf(t, [[0, 990], [len, 970]]), 590, kf(t, [[0, 1.8], [len, 1.9]]))}>
        <Study t={t + 60} id="v6" />
        <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [7, 'smug']]) }} rimId="rimR" shadow={0} />
        <Desk x0={560} x1={1360} y={700} lamp={false} />
        <Sparkle x={1190} y={600} t={t - 8} s={0.9} />
      </g>
      <FloatLabel x={800} y={190} t={t - 6} text="ПОБЕДА!" size={78} />
    </Crop>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S8: Mo's tycoon, tall
// ---------------------------------------------------------------------------------------------------------------
export const S8: React.FC<ShotProps> = ({ t }) => {
  const cash = Math.round(1000 * Math.pow(1.045, t * 1.2) * (1 + easeOut(clamp(t / 40)) * 9));
  const pulse = 1 + 0.06 * Math.sin(t / 2.2);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#9FD0F2" />
      <rect x={0} y={1180} width={1080} height={740} fill="#7FA05A" />
      <rect x={0} y={1180} width={1080} height={44} fill="#6A8A4A" />
      <Block x={40} y={880} w={200} h={160} d={90} c="#C94A4A" />
      <Block x={80} y={790} w={120} h={100} d={60} c="#E8665E" />
      <Block x={270} y={1010} w={520} h={40} d={80} c="#555B66" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x={290 + ((i * 90 + t * 6) % 500)} y={990} width={32} height={18} rx={4} fill="#F2C94C" />
      ))}
      <Block x={840} y={850} w={190} h={150} d={80} c="#3E8EDE" />
      {Array.from({ length: 6 }).map((_, i) => {
        const p = ((t * 1.8 + i * 18) % 60) / 60;
        return (
          <g key={i} transform={`translate(${930 + (rnd(i, 3) - 0.5) * 80} ${800 - p * 170})`} opacity={1 - p}>
            <circle r={20} fill="#F2C94C" stroke="#A8801A" strokeWidth={4} />
            <text y={8} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={24} fill="#A8801A">$</text>
          </g>
        );
      })}
      <g transform="translate(90 230)">
        <rect x={0} y={0} width={900} height={170} rx={40} fill="#0B0A10" opacity={0.78} />
        <text x={450} y={120} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={98} fill="#F2C94C">{`$ ${cash.toLocaleString('en-US')}`}</text>
      </g>
      <g transform={`translate(540 1560) scale(${pulse})`}>
        <rect x={-440} y={-100} width={880} height={200} rx={44} fill="#9B6BDF" stroke="#fff" strokeWidth={9} />
        <text y={26} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={84} fill="#fff">ПЕРЕРОЖДЕНИЕ</text>
      </g>
      <text x={40} y={1850} fontFamily={F} fontSize={38} fill="#1A1230">Мега-тайкун Мо</text>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S10: the pet egg, tall
// ---------------------------------------------------------------------------------------------------------------
export const petShot = (H: number): React.FC<ShotProps> => ({ t }) => {
  const wob = t < H ? Math.sin(t * 1.6) * Math.min(6 + t * 0.5, 18) : 0;
  const hatch = clamp((t - H) / 4);
  const rainbow = RAINBOW[Math.floor(t / 2) % 6];
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#F6C6D8" />
      <rect x={0} y={1260} width={1080} height={660} fill="#E9A9C2" />
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={rnd(i, 1) * 1080} cy={100 + rnd(i, 2) * 1000} r={12 + rnd(i, 3) * 30} fill="#fff" opacity={0.35} />
      ))}
      {hatch < 0.5 ? (
        <g transform={`translate(540 1060) rotate(${wob}) scale(1.7)`}>
          <ellipse cx={0} cy={110} rx={150} ry={30} fill="#000" opacity={0.15} />
          <path d="M 0 -200 Q 150 -190 150 0 Q 150 120 0 120 Q -150 120 -150 0 Q -150 -190 0 -200 Z" fill="#FFF3D6" stroke="#C9A24C" strokeWidth={8} />
          {[[-60, -80], [50, -20], [-20, 40], [70, -110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20 + i * 3} fill="#6AC3B5" opacity={0.85} />)}
          {t > H * 0.6 ? <path d="M -70 -20 L -30 -50 L 0 -10 L 40 -48 L 80 -10" stroke="#5A3A18" strokeWidth={7} fill="none" strokeLinejoin="round" /> : null}
        </g>
      ) : (
        <g transform={`translate(540 1060) scale(${1.7 * backOut(hatch)})`}>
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
        <g transform={`translate(540 380) scale(${backOut(clamp((t - H - 4) / 5))})`}>
          <rect x={-480} y={-110} width={960} height={250} rx={44} fill="#0B0A10" opacity={0.85} />
          <text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={100} fill={rainbow}>ЛЕГЕНДАРНЫЙ!</text>
          <text y={100} textAnchor="middle" fontFamily={F} fontSize={40} fill="#fff" letterSpacing={2}>ШАНС ВЫПАДЕНИЯ 0,0001%</text>
        </g>
      ) : null}
      {hatch >= 0.5 ? Array.from({ length: 28 }).map((_, i) => {
        const p = clamp((t - H - 2) / 22);
        const x = 540 + (rnd(i, 4) - 0.5) * 1100 * p;
        const y = 600 + p * p * 800 - (1 - p) * 260 * rnd(i, 5);
        return <rect key={i} x={x} y={y} width={20} height={12} fill={RAINBOW[i % 6]} transform={`rotate(${rnd(i, 6) * 360 + p * 400} ${x} ${y})`} />;
      }) : null}
      <text x={40} y={1850} fontFamily={F} fontSize={38} fill="#5A1A3A">Питомцы Делюкс</text>
    </g>
  );
};

export const S10 = petShot(33);

// ---------------------------------------------------------------------------------------------------------------
// S12: Grandma's cookie tycoon, tall
// ---------------------------------------------------------------------------------------------------------------
export const recipeShot = (P: number): React.FC<ShotProps> => ({ t }) => {
  const press = clamp((t - P) / 3);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#F2E3C6" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 150} y={0} width={75} height={1920} fill="#EBD8B2" opacity={0.6} />)}
      <g transform="translate(150 250) rotate(-3) scale(1.45)">
        <rect x={0} y={0} width={560} height={600} rx={20} fill="#FFFDF5" stroke="#C9A24C" strokeWidth={6} />
        <text x={280} y={86} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#8A4A22">Бабушкины</text>
        <text x={280} y={146} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={50} fill="#8A4A22">печеньки</text>
        {['2 стакана муки', '1 стакан сахара', '200 г шоколада', '1 духовка (построй)'].map((l, i) => (
          <text key={l} x={50} y={240 + i * 58} fontFamily={F} fontSize={32} fill="#5A3A1A" opacity={clamp((t - 4 - i * 5) / 4)}>{`- ${l}`}</text>
        ))}
        <circle cx={430} cy={530} r={70} fill="#B7733A" stroke="#6A3E18" strokeWidth={6} />
        {[[405, 505], [450, 540], [420, 560], [460, 505]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#4A2A12" />)}
      </g>
      <g transform={`translate(540 1480) scale(${1.45 * (1 - 0.1 * press)})`}>
        <rect x={-190} y={-70} width={380} height={140} rx={30} fill="#4CAF6A" stroke="#fff" strokeWidth={8} />
        <path d="M -150 -34 L -150 34 L -84 0 Z" fill="#fff" />
        <text x={36} y={16} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={46} fill="#fff">ИГРАТЬ</text>
      </g>
      <text x={40} y={1850} fontFamily={F} fontSize={38} fill="#5A3A1A">автор: Мама (12 посещений)</text>
    </g>
  );
};

export const S12 = recipeShot(44);

// ---------------------------------------------------------------------------------------------------------------
// S14: the front page, two columns
// ---------------------------------------------------------------------------------------------------------------
const TILES = [
  ['Обби Обби Обби', '1,2 млн'], ['Побег из обби VIP', '880 тыс.'], ['Ещё одно обби', '660 тыс.'], ['Очень лёгкое обби', '500 тыс.'],
  ['Укради печеньку', '25,4 млн'], ['Выращивай печеньку', '3,1 млн'], ['Обби на 100 уровней', '420 тыс.'], ['Обби-тайкун-обби', '390 тыс.'],
  ['Обби 2 (настоящее)', '310 тыс.'], ['Лава обби!!', '280 тыс.'],
];
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const total = Math.round(10_000_000 * easeOut(clamp(t / 50)));
  return (
    <g transform={camV(540, kf(t, [[0, 900], [len, 1020]]), kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-200} y={-200} width={1480} height={2400} fill="#1B1D23" />
      <rect x={0} y={0} width={1080} height={300} fill="#24262C" />
      <text x={40} y={110} fontFamily={F} fontSize={58} fill="#fff">Рекомендации</text>
      <text x={40} y={190} fontFamily={F} fontSize={40} fill={UI.blue}>Обби</text>
      {['Тайкуны', 'Симуляторы', 'Новое'].map((n, i) => <text key={n} x={200 + i * 260} y={190} fontFamily={F} fontSize={34} fill={UI.dim}>{n}</text>)}
      <text x={540} y={268} textAnchor="middle" fontFamily={F} fontSize={52} fill={UI.orange}>{`${total.toLocaleString('ru-RU')} обби`}</text>
      {TILES.map(([name, pl], i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const a = clamp((t - i * 2) / 6);
        const big = name === 'Укради печеньку';
        return (
          <g key={name} transform={`translate(${36 + col * 516} ${330 + row * 305 - (1 - a) * 40}) scale(1.22)`} opacity={a}>
            <rect x={0} y={0} width={380} height={225} rx={16} fill={RAINBOW[(i * 5 + 1) % 6]} />
            <rect x={0} y={0} width={380} height={225} rx={16} fill="#000" opacity={0.28} />
            {[0, 1, 2, 3].map((k) => <Block key={k} x={40 + k * 70} y={150 - k * 24} w={70} h={18} d={30} c={RAINBOW[(i + k) % 6]} />)}
            <rect x={0} y={150} width={380} height={75} rx={16} fill="#0B0A10" opacity={0.78} />
            <text x={18} y={186} fontFamily={FONT.title} fontWeight={800} fontSize={25} fill="#fff">{name}</text>
            <text x={18} y={212} fontFamily={F} fontSize={20} fill={big ? '#FFD966' : UI.dim}>{`● ${pl} играют`}</text>
            {big ? <rect x={0} y={0} width={380} height={225} rx={16} fill="none" stroke="#FFD966" strokeWidth={6} /> : null}
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S16: the title: stacked lines over the rooftop, inside the tall window
// ---------------------------------------------------------------------------------------------------------------
const ROOF = 840;
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: ROOF - LEG_LEN * 0.62, scale: 0.62, yaw: 0, armL: { a: 20, b: 6 }, armR: { a: 20, b: 6 } } },
    { f: 18, p: {} },
    { f: 26, p: { armL: { a: 150, b: 10 }, armR: { a: 150, b: 10 } }, ease: easeOut },
  ]);
  const pop = (d: number) => backOut(clamp((t - d) / 9));
  const pulse = t >= 52 && t < 64 ? 1 + 0.14 * Math.sin(((t - 52) / 12) * Math.PI) : 1;
  const line = (y: number, size: number, text: string, d: number, fill: string, extra = 1) => (
    <g transform={`translate(960 ${y}) scale(${pop(d) * extra})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={fill} stroke="#1A1230" strokeWidth={size * 0.12} paintOrder="stroke" style={{ filter: 'drop-shadow(0 4px 10px #0006)' }}>{text}</text>
    </g>
  );
  return (
    <Crop fx={960}>
      <g transform={camT(960, kf(t, [[0, 520], [len, 545]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
        <Rooftop t={t + 90} sunX={960} sunY={690 - 40 * easeOut(clamp(t / 40))} cityLit={2.4} />
        <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0.6} />
      </g>
      {line(105, 32, 'ЧТО, ЕСЛИ ВСЕ СТАНУТ', 2, '#FFE9C0')}
      {line(190, 57, 'РАЗРАБОТЧИКАМИ', 8, '#FFFFFF')}
      {line(305, 112, 'ROBLOX', 14, '#FFB454', pulse)}
      {line(395, 72, 'С ИИ?', 20, '#FFFFFF')}
    </Crop>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S18 / S19: the math, in a column
// ---------------------------------------------------------------------------------------------------------------
const ru = (v: number) => Math.round(v).toLocaleString('ru-RU');
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Crop fx={960}>
    <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.04]])}) translate(-960 -540)`}>
      <Schematic t={t} id="v18" />
      <SchLabel x={960} y={130} t={t - 2} text="ПОСЧИТАЕМ" size={42} color={SCH.dim} />
      {Array.from({ length: 40 }).map((_, i) => {
        const a = clamp((t - 6 - i * 0.7) / 4);
        return <rect key={i} x={690 + (i % 5) * 120} y={190 + Math.floor(i / 5) * 62} width={104} height={46} rx={8} fill={RAINBOW[i % 6]} opacity={0.75 * a} />;
      })}
      <CountUp x={960} y={780} t={t - 14} to={8e9} dur={40} size={70} format={ru} />
      <SchLabel x={960} y={850} t={t - 20} text="ИГР" size={46} color={SCH.dim} />
      <Arrow x0={760} y0={910} x1={1160} y1={910} t={t - 50} />
      <SchLabel x={960} y={985} t={t - 62} text="1 ИГРА В МИНУТУ" size={36} />
    </g>
  </Crop>
);
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Crop fx={960}>
    <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.05]])}) translate(-960 -540)`}>
      <Schematic t={t + 40} id="v19" />
      <SchLabel x={960} y={170} t={t - 2} text="8 000 000 000 МИНУТ" size={30} color={SCH.dim} />
      <SchLabel x={960} y={225} t={t - 8} text="÷ 525 600 МИНУТ В ГОДУ" size={28} color={SCH.dim} />
      <CountUp x={960} y={470} t={t - 16} to={15220} dur={46} size={140} format={ru} />
      <SchLabel x={960} y={560} t={t - 24} text="ЛЕТ" size={64} />
      <SchLabel x={960} y={680} t={t - 52} text="БЕЗ СНА. БЕЗ ПЕРЕРЫВОВ." size={26} color={SCH.dim} />
      <SchLabel x={960} y={724} t={t - 56} text="БЕЗ ПЕРЕКУСОВ." size={26} color={SCH.dim} />
      <SchLabel x={960} y={820} t={t - 64} text="ПОСЛЕДНЯЯ ИГРА ЗАГРУЗИТСЯ" size={28} color={SCH.live} />
      <SchLabel x={960} y={866} t={t - 68} text="В 17 246 ГОДУ" size={40} color={SCH.live} />
    </g>
  </Crop>
);

// ---------------------------------------------------------------------------------------------------------------
// S21: the account card, tall; S22: the end card
// ---------------------------------------------------------------------------------------------------------------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const row = (at: number) => clamp((t - at) / 6);
  const T = (x: number, y: number, s: number, c: string, txt: string, a: 'start' | 'middle' = 'middle') => (
    <text x={x} y={y} fontFamily={F} fontSize={s} fill={c} textAnchor={a}>{txt}</text>
  );
  return (
    <Crop fx={960}>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <g transform={`translate(960 540) scale(${kf(t, [[0, 1.0], [len, 1.06]])}) translate(-960 -540)`}>
        <rect x={660} y={50} width={600} height={980} rx={34} fill={UI.panel} stroke={UI.line} strokeWidth={4} />
        <clipPath id="v21clip"><rect x={800} y={100} width={320} height={320} rx={24} /></clipPath>
        <rect x={800} y={100} width={320} height={320} rx={24} fill="#15161A" />
        <g clipPath="url(#v21clip)">
          <Hero look={SUIT} pose={{ ...basePose, x: 960, y: 180 - HEAD.y * 2.5 + 40, scale: 2.5, yaw: 0.1, look: kf(t, [[0, 0.8], [len, -0.8]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } }} rimId="rimR" shadow={0} />
        </g>
        <g opacity={row(20)}>
          {T(930, 520, 62, '#fff', 'Костюм')}
          <circle cx={1150} cy={500} r={19} fill={UI.blue} />
          <path d="M 1141 500 L 1148 507 L 1160 493" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {T(960, 565, 26, UI.dim, '@kostyum')}
        </g>
        <g opacity={row(50)}>
          {T(960, 640, 40, UI.orange, 'Уровень 1')}
          <rect x={760} y={662} width={400} height={14} rx={7} fill={UI.panel2} />
          <rect x={760} y={662} width={12} height={14} rx={7} fill={UI.orange} />
        </g>
        <g opacity={row(72)}>
          {T(960, 745, 40, UI.text, 'Игр: 0')}
          {T(960, 800, 40, UI.text, 'Друзей: 0')}
        </g>
        <g opacity={row(92)}>
          {T(960, 880, 28, UI.dim, 'С нами с 1-го дня')}
          {T(960, 922, 25, UI.dim, 'Значков: 1 («Добро пожаловать»)')}
          {T(960, 964, 28, UI.dim, 'Подписан на: всех')}
        </g>
        <g opacity={row(110)}>
          <circle cx={830} cy={1004} r={10} fill={UI.green} opacity={0.5 + 0.5 * Math.sin(t / 3)} />
          {T(868, 1014, 34, UI.green, 'наблюдает', 'start')}
        </g>
      </g>
    </Crop>
  );
};

export const S22: React.FC<ShotProps> = ({ t }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 12) / 8));
  return (
    <Crop fx={960}>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <circle cx={960} cy={520} r={620} fill="url(#g3red)" opacity={0.3 * clamp(t / 20)} style={{ mixBlendMode: 'screen' }} />
      <g transform={`translate(960 440) scale(${a})`}>
        <text textAnchor="middle" fontFamily={F} fontSize={46} fill="#FFE9C0" letterSpacing={9}>НИК:</text>
      </g>
      <g transform={`translate(960 610) scale(${b * (1 + 0.012 * Math.sin(t / 3))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={104} fill="#fff" stroke="#A8323E" strokeWidth={5} paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 24px #FF3344)' }}>КОСТЮМ</text>
      </g>
      <g opacity={clamp((t - 34) / 10)}>
        <rect x={750} y={830} width={420} height={64} rx={32} fill="#0B0A10" opacity={0.7} />
        <text x={960} y={874} textAnchor="middle" fontFamily={F} fontSize={30} fill={UI.text} letterSpacing={5}>ЧАСТЬ 1 ИЗ 5</text>
      </g>
    </Crop>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// the cropped 16:9 shots
// ---------------------------------------------------------------------------------------------------------------
export const S1 = wrap(B.S1, 900, ({ t }) => <Pill text="ПОНЕДЕЛЬНИК 07:58" t={t} y={140} w={800} />);
export const S7 = wrap(B.S7, 820);
export const S9 = wrap(B.S9, 780);
export const S11 = wrap(B.S11, 1040);
export const S13 = wrap(B.S13, 960, ({ t }) => <Pill text="ПЯТНИЦА 23:59" dot={UI.red} t={t} y={140} w={640} />);
export const S15 = wrap(B.S15, 1060, ({ t }) => <Pill text={`ИГРА №${t < 44 ? 1 : t < 76 ? 2 : 3}`} dot={UI.blue} t={t} y={140} w={520} />);
export const S17 = wrap(B.S17, 800);
export const S20 = wrap(B.S20, 800);
