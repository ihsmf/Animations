import React from 'react';
import {
  Hero, Pose, basePose, kf, clamp, easeOut, easeIn, backOut, rnd, camT, LOOKS, LEG_LEN, HEAD, FONT, Rooftop, Callout, Foreground,
  Schematic, SCH, CountUp, ShotProps,
} from '../../engine';
import * as V from '../everyone-dev-ru-v/shots';
import { UI } from '../everyone-dev-ru/shots';

// Часть 1, версия 2 (вертикально 1080 x 1920): хук с флэшфорвардом, акценты по центру на главных кадрах.
const F = FONT.ui;
const SUIT = LOOKS.suit;
const PIP = LOOKS.pipHood;
const ru = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const { Crop, StudioV, Dark, camV } = V;

// ---------------------------------------------------------------------------------------------------------------
// H1: хук. Счётчик игроков падает до нуля, город гаснет.
// ---------------------------------------------------------------------------------------------------------------
export const H1: React.FC<ShotProps> = ({ t, len }) => {
  const val = 47_400_000 * (1 - easeIn(clamp(t / 80)));
  const done = t >= 82;
  const jit = done ? 0 : Math.sin(t * 4.1) * (2 + t * 0.1);
  return (
    <g>
      <Crop fx={960}>
        <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.12]]))}>
          <Rooftop t={t + 30} sunX={960} sunY={720} blackout={clamp((t - 6) / 70)} lightsOut={clamp((t - 50) / 28)} cityLit={2.8} red={0.8 * easeOut(clamp((t - 56) / 24))} low={40} />
        </g>
      </Crop>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.35 + 0.25 * clamp((t - 70) / 12)} />
      {!done ? (
        <g transform={`translate(${540 + jit} 780)`}>
          <text y={-150} textAnchor="middle" fontFamily={F} fontSize={42} fill="#FFE9C0" letterSpacing={4}>ИГРОКОВ В ROBLOX</text>
          <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={126} fill="#fff" stroke="#120B1F" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 28px #FF3344)' }}>{ru(val)}</text>
          <text y={90} textAnchor="middle" fontFamily={F} fontSize={44} fill="#FF7A8A" letterSpacing={4}>ОНЛАЙН</text>
        </g>
      ) : (
        <g>
          <Callout t={t - 82} lines={['0']} size={520} cy={800} color="#FF3B4E" glow="#FF1F3A" shake={14} />
          <text x={540} y={1090} textAnchor="middle" fontFamily={F} fontSize={52} fill="#FFE9C0" letterSpacing={5} opacity={clamp((t - 88) / 6)}>ИГРОКОВ</text>
        </g>
      )}
      {/* glitch scan lines */}
      {Array.from({ length: 5 }).map((_, i) => {
        const on = rnd(Math.floor(t / 2), i) > 0.55;
        return on ? <rect key={i} x={0} y={rnd(Math.floor(t / 2), i + 9) * 1900} width={1080} height={6 + rnd(i, 3) * 14} fill="#FF3344" opacity={0.12} /> : null;
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// H2: вспышка Костюма
// ---------------------------------------------------------------------------------------------------------------
export const H2: React.FC<ShotProps> = ({ t, len }) => {
  const g = Math.floor(t / 2);
  const on = rnd(g, 1) > 0.25;
  const jx = (rnd(g, 2) - 0.5) * 26;
  const sc = 4.6 * (1 + 0.05 * clamp(t / len));
  const pose: Pose = { ...basePose, x: 540 + jx, y: 1000 - HEAD.y * sc, scale: sc, yaw: 0.08, look: kf(t, [[0, 0.9], [len, -0.9]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#07050C" />
      <circle cx={540} cy={900} r={800} fill="url(#g3red)" opacity={0.35} style={{ mixBlendMode: 'screen' }} />
      <g opacity={on ? 0.9 : 0.25}>
        <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0} />
      </g>
      {/* red/cyan ghost copies, like a bad signal */}
      <g opacity={on ? 0.28 : 0} style={{ mixBlendMode: 'screen' }} transform={`translate(${-jx * 1.4} 0)`}>
        <Hero look={SUIT} pose={{ ...pose, x: 540 + jx * 2 }} rimId="rimBlue" shadow={0} />
      </g>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={0} y={i * 240 + ((t * 9) % 240)} width={1080} height={4} fill="#fff" opacity={0.06} />
      ))}
      <Callout t={t - 22} lines={['ОДНО', 'ПРЕДЛОЖЕНИЕ']} size={96} cy={760} color="#FFFFFF" glow="#FF3344" shake={8} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S3: «ты пишешь: сделай мне обби»: по центру, максимальный акцент
// ---------------------------------------------------------------------------------------------------------------
const PROMPT = 'сделай мне обби';
const L1 = 'СДЕЛАЙ МНЕ';
const L2 = 'ОББИ';
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const start = 19;
  const n = clamp(Math.floor((t - start) / 2.6) + 1, 0, PROMPT.length);
  const typed = PROMPT.slice(0, n);
  const a = typed.slice(0, 10).toUpperCase();
  const b = typed.slice(11).toUpperCase();
  const done = n >= PROMPT.length;
  const burst = done ? clamp((t - (start + 2.6 * PROMPT.length)) / 12) : 0;
  const lastPop = n > 0 ? backOut(clamp((t - (start + 2.6 * (n - 1))) / 4)) : 1;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 1180], [len, 1120]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
        <StudioV t={t + 12} id="h3" built={0} typed={typed} sent={false} />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.74} />
      <circle cx={540} cy={900} r={560 + 120 * burst} fill="url(#g3cool)" opacity={0.35 + 0.35 * (done ? 1 : 0)} style={{ mixBlendMode: 'screen' }} />
      <text x={540} y={560} textAnchor="middle" fontFamily={F} fontSize={52} fill="#FFE9C0" letterSpacing={8} opacity={clamp((t - 4) / 8)}>ТЫ ВВОДИШЬ:</text>
      <g transform={`translate(540 ${860}) scale(${done ? 1 + 0.08 * Math.sin(Math.min(1, burst) * Math.PI) : 1})`}>
        <text y={0} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={124} fill="#FFFFFF" stroke="#120B1F" strokeWidth={20} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 36px #3AA8FF) drop-shadow(0 10px 0 #000A)' }}>{a}</text>
        <text y={250} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={250} fill="#FFE14D" stroke="#120B1F" strokeWidth={30} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 44px #FF9A1F) drop-shadow(0 12px 0 #000A)' }} transform={`scale(${n > 10 ? 0.92 + 0.08 * lastPop : 1})`}>{b}</text>
        {!done && Math.floor(t / 6) % 2 === 0 ? <rect x={n <= 10 ? (a.length * 0.72 * 124) / 2 + 12 : (b.length * 0.72 * 250) / 2 + 14} y={n <= 10 ? -100 : 80} width={14} height={n <= 10 ? 120 : 190} fill="#3AA8FF" /> : null}
      </g>
      {done ? Array.from({ length: 14 }).map((_, i) => {
        const ang = (i / 14) * Math.PI * 2;
        const r = 380 + 520 * easeOut(burst);
        return <circle key={i} cx={540 + Math.cos(ang) * r} cy={980 + Math.sin(ang) * r * 0.8} r={10 * (1 - burst)} fill="#FFE14D" opacity={1 - burst} />;
      }) : null}
    </Dark>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S4: десять секунд: обратный отсчёт, обби собирается, ГОТОВО
// ---------------------------------------------------------------------------------------------------------------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const built = clamp(t / 3.4, 0, 12);
  const n = Math.max(0, 10 - Math.floor((t / 42) * 10));
  const tick = (t * 10 / 42) % 1;
  const done = t >= 42;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 960], [len, 900]]), kf(t, [[0, 1.0], [len, 1.05]]))}>
        <StudioV t={t + 70} id="h4" built={built} sent reply={clamp((t - 46) / 8)} />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={done ? 0.35 : 0.5} />
      {!done ? (
        <g transform={`translate(540 880) scale(${1 + 0.1 * (1 - tick)})`}>
          <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={560} fill="#7FD4FF" stroke="#120B1F" strokeWidth={40} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 60px #3AA8FF) drop-shadow(0 14px 0 #000A)' }}>{n}</text>
          <text y={190} textAnchor="middle" fontFamily={F} fontSize={64} fill="#FFE9C0" letterSpacing={10}>СЕКУНД</text>
        </g>
      ) : (
        <Callout t={t - 42} lines={['ГОТОВО!']} size={230} cy={880} color="#5CFF8A" glow="#18C95A" shake={12} />
      )}
    </Dark>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S14: десять миллионов обби: число во весь экран
// ---------------------------------------------------------------------------------------------------------------
export const S14: React.FC<ShotProps> = ({ t, len, f }) => {
  const n = 10_000_000 * easeOut(clamp(t / 22));
  return (
    <g>
      <V.S14 t={t} len={len} f={f} />
      <rect x={0} y={300} width={1080} height={1000} fill="#05040A" opacity={0.7} />
      <g transform={`translate(540 760) scale(${1 + 0.04 * Math.sin(t / 2)})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={152} fill="#FFE14D" stroke="#120B1F" strokeWidth={22} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 40px #FF9A1F) drop-shadow(0 10px 0 #000A)' }}>{ru(n)}</text>
      </g>
      <Callout t={t - 20} lines={['ОББИ']} size={260} cy={1030} color="#FFFFFF" glow="#FF3344" shake={12} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S15: титул, строки по словам диктора
// ---------------------------------------------------------------------------------------------------------------
const ROOF = 840;
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const up = 20 + 130 * easeOut(clamp((t - 30) / 8));
  const pose: Partial<Pose> = { x: 960, y: ROOF - LEG_LEN * 0.62, scale: 0.62, yaw: 0, armL: { a: up, b: 6 }, armR: { a: up, b: 6 } };
  const pop = (d: number) => backOut(clamp((t - d) / 9));
  const pulse = t >= 62 && t < 74 ? 1 + 0.14 * Math.sin(((t - 62) / 12) * Math.PI) : 1;
  const line = (y: number, size: number, text: string, d: number, fill: string, extra = 1) => (
    <g transform={`translate(960 ${y}) scale(${pop(d) * extra})`}>
      <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={fill} stroke="#1A1230" strokeWidth={size * 0.12} paintOrder="stroke" style={{ filter: 'drop-shadow(0 4px 10px #0006)' }}>{text}</text>
    </g>
  );
  return (
    <Crop fx={960}>
      <g transform={camT(960, kf(t, [[0, 520], [len, 545]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
        <Rooftop t={t + 90} sunX={960} sunY={690 - 40 * easeOut(clamp(t / 40))} cityLit={2.4} />
        <Hero look={PIP} pose={{ ...basePose, ...pose, expr: 'happy' }} rimId="rimR" shadow={0.6} />
      </g>
      {line(105, 32, 'ЧТО, ЕСЛИ ВСЕ СТАНУТ', 2, '#FFE9C0')}
      {line(190, 57, 'РАЗРАБОТЧИКАМИ', 36, '#FFFFFF')}
      {line(305, 112, 'ROBLOX', 62, '#FFB454', pulse)}
      {line(395, 72, 'С ИИ?', 75, '#FFFFFF')}
    </Crop>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// S19: карточка Костюма (строки по словам диктора), S20: финал
// ---------------------------------------------------------------------------------------------------------------
const S19card: React.FC<ShotProps> = ({ t, len }) => {
  const row = (at: number) => clamp((t - at) / 6);
  const T = (x: number, y: number, s: number, c: string, txt: string, a: 'start' | 'middle' = 'middle') => (
    <text x={x} y={y} fontFamily={F} fontSize={s} fill={c} textAnchor={a}>{txt}</text>
  );
  return (
    <Crop fx={960}>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <g transform={`translate(960 540) scale(${kf(t, [[0, 1.0], [len, 1.06]])}) translate(-960 -540)`}>
        <rect x={660} y={50} width={600} height={980} rx={34} fill={UI.panel} stroke={UI.line} strokeWidth={4} />
        <clipPath id="h19clip"><rect x={800} y={100} width={320} height={320} rx={24} /></clipPath>
        <rect x={800} y={100} width={320} height={320} rx={24} fill="#15161A" />
        <g clipPath="url(#h19clip)">
          <Hero look={SUIT} pose={{ ...basePose, x: 960, y: 220 - HEAD.y * 2.5, scale: 2.5, yaw: 0.1, look: kf(t, [[0, 0.8], [len, -0.8]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } }} rimId="rimR" shadow={0} />
        </g>
        <g opacity={row(6)}>
          {T(930, 520, 62, '#fff', 'Костюм')}
          <circle cx={1150} cy={500} r={19} fill={UI.blue} />
          <path d="M 1141 500 L 1148 507 L 1160 493" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {T(960, 565, 26, UI.dim, '@kostyum')}
        </g>
        <g opacity={row(44)}>
          {T(960, 640, 40, UI.orange, 'Уровень 1')}
          <rect x={760} y={662} width={400} height={14} rx={7} fill={UI.panel2} />
          <rect x={760} y={662} width={12} height={14} rx={7} fill={UI.orange} />
        </g>
        <g opacity={row(88)}>
          {T(960, 745, 40, UI.text, 'Игр: 0')}
          {T(960, 800, 40, UI.text, 'Друзей: 0')}
        </g>
        <g opacity={row(100)}>
          {T(960, 880, 28, UI.dim, 'С нами с 1-го дня')}
          {T(960, 922, 25, UI.dim, 'Значков: 1 («Добро пожаловать»)')}
          {T(960, 964, 28, UI.dim, 'Подписан на: всех')}
        </g>
        <g opacity={row(126)}>
          <circle cx={830} cy={1004} r={10} fill={UI.green} opacity={0.5 + 0.5 * Math.sin(t / 3)} />
          {T(868, 1014, 34, UI.green, 'наблюдает', 'start')}
        </g>
      </g>
    </Crop>
  );
};

// the card, a little smaller and lifted, so the subtitles don't sit on its text
export const S19: React.FC<ShotProps> = (p) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#050409" />
    <g transform="translate(540 100) scale(0.78) translate(-540 0)">
      <S19card {...p} />
    </g>
  </g>
);

export const S20: React.FC<ShotProps> = ({ t }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 22) / 8));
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
      <g opacity={clamp((t - 44) / 10)}>
        <rect x={750} y={830} width={420} height={64} rx={32} fill="#0B0A10" opacity={0.7} />
        <text x={960} y={874} textAnchor="middle" fontFamily={F} fontSize={30} fill={UI.text} letterSpacing={5}>ЧАСТЬ 1 ИЗ 5</text>
      </g>
    </Crop>
  );
};
