import React from 'react';
import { Hero, Pose, basePose, kf, clamp, easeOut, easeIn, backOut, rnd, LOOKS, LEG_LEN, HEAD, FONT, Callout, ShotProps } from '../../engine';
import * as V from '../everyone-dev-ru-v/shots';
import * as B from '../everyone-dev-ru/shots';
import { UI, RAINBOW } from '../everyone-dev-ru/shots';

// Часть 3 «Костюм» (вертикально 1080 x 1920): контракт, звонок, человек в костюме, рекорд Roblox, подпись.
const F = FONT.ui;
const SUIT = LOOKS.suit;
const PIP = LOOKS.pipHood;
const ru = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const { Pill, wrap } = V;

// ---------------------------------------------------------------------------------------------------------------
// the contract: 760 x 1000, centred on its own origin
// ---------------------------------------------------------------------------------------------------------------
export const Paper: React.FC<{ id: string; sig: number; date?: number; glow?: number; dateText?: string }> = ({ id, sig, date = 0, glow = 0, dateText = 'ЗАВТРА' }) => (
  <g>
    <rect x={-370} y={-480} width={760} height={1000} rx={14} fill="#000" opacity={0.35} />
    <rect x={-380} y={-500} width={760} height={1000} rx={14} fill="#F4EEDD" />
    <rect x={-380} y={-500} width={760} height={1000} rx={14} fill="none" stroke="#C9BFA0" strokeWidth={4} />
    <text x={0} y={-400} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={76} fill="#2A2438" letterSpacing={6}>ДОГОВОР</text>
    <text x={0} y={-350} textAnchor="middle" fontFamily={F} fontSize={26} fill="#6A6478">о передаче студии</text>
    <rect x={-300} y={-320} width={600} height={4} fill="#2A2438" opacity={0.4} />
    {['1. Студия «Пип» переходит к Костюму.', '2. Все игры, включая будущие.', '3. Срок: навсегда.'].map((l, i) => (
      <text key={l} x={-300} y={-250 + i * 70} fontFamily={F} fontSize={29} fill="#2A2438">{l}</text>
    ))}
    {Array.from({ length: 6 }).map((_, i) => (
      <rect key={i} x={-300} y={-20 + i * 48} width={i % 3 === 2 ? 380 : 600} height={14} rx={7} fill="#2A2438" opacity={0.18} />
    ))}
    <text x={-300} y={420} fontFamily={F} fontSize={30} fill="#2A2438">Подпись:</text>
    <rect x={-120} y={430} width={420} height={4} fill="#2A2438" opacity={0.7} />
    <clipPath id={`${id}sig`}><rect x={-120} y={300} width={Math.max(0, 440 * sig)} height={160} /></clipPath>
    <g clipPath={`url(#${id}sig)`}>
      <text x={-70} y={410} fontFamily={FONT.hand} fontStyle="italic" fontWeight={700} fontSize={110} fill="#2756C8" style={{ filter: glow ? `drop-shadow(0 0 ${14 * glow}px #FF3344)` : undefined }}>Пип</text>
      <path d="M -80 438 Q 60 410 200 436" stroke="#2756C8" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
    <text x={-300} y={490} fontFamily={F} fontSize={30} fill="#2A2438">Дата:</text>
    {date > 0 ? <text x={-190} y={492} fontFamily={FONT.title} fontWeight={900} fontSize={44} fill="#D6283A" opacity={date}>{dateText}</text> : null}
  </g>
);

export const DeskBg: React.FC<{ t: number; warm?: number }> = ({ t, warm = 1 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#120E18" />
    <circle cx={540} cy={820} r={980} fill="url(#g3warm)" opacity={0.5 * warm + 0.04 * Math.sin(t / 3)} style={{ mixBlendMode: 'screen' }} />
  </g>
);

// H1: контракт на столе
export const H1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DeskBg t={t} />
    <g transform={`translate(540 ${960 + 10 * Math.sin(t / 8)}) rotate(-4) scale(${kf(t, [[0, 0.95], [len, 1.1]])})`}>
      <Paper id="h1" sig={0} />
    </g>
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.25} />
  </g>
);

// H2: строка подписи, подпись проявляется
export const H2: React.FC<ShotProps> = ({ t, len }) => {
  const sig = easeOut(clamp((t - 26) / 22));
  return (
    <g>
      <DeskBg t={t} />
      <g transform={`translate(540 960) scale(${kf(t, [[0, 2.0], [len, 2.5]])}) rotate(-3) translate(-70 -420)`}>
        <Paper id="h2" sig={sig} />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.22} />
    </g>
  );
};

// H3: ТВОЯ
export const H3: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#10050A" />
    <circle cx={540} cy={900} r={900} fill="url(#g3red)" opacity={0.55} style={{ mixBlendMode: 'screen' }} />
    <Callout t={t} lines={['ТВОЯ']} size={300} cy={900} color="#FF3B4E" glow="#FF1F3A" shake={18} />
  </g>
);

// S1: Накануне вечером
export const S1 = wrap(B.S1, 900, ({ t }) => <Pill text="НАКАНУНЕ 21:40" t={t} y={140} w={640} />);

// S2: ты считаешь деньги
export const S2: React.FC<ShotProps> = ({ t }) => {
  const bal = 30000 + 114000 * 0 + 8100 * easeOut(clamp(t / 40));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A0D12" />
      <circle cx={540} cy={820} r={760} fill="url(#g3warm)" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
      <Pill text="ВЕЧЕР 21:40" t={t} y={250} w={560} />
      {[0, 1, 2, 3, 4].map((s) => (
        <g key={s} transform={`translate(${190 + s * 175} 1450)`}>
          {Array.from({ length: Math.min(12, Math.floor((t - s * 3) / 2.2)) }).map((_, k) => (
            <ellipse key={k} cx={0} cy={-k * 18} rx={62} ry={20} fill="#F2C94C" stroke="#A8801A" strokeWidth={4} />
          ))}
        </g>
      ))}
      <text x={540} y={700} textAnchor="middle" fontFamily={F} fontSize={50} fill="#FFE9C0" letterSpacing={6}>БАЛАНС</text>
      <text x={540} y={900} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={150} fill="#5CFF8A" stroke="#0B1A10" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 40px #18C95A)' }}>{`${ru(bal)} R$`}</text>
    </g>
  );
};

// S3: звонок в дверь
const Door: React.FC<{ open?: number; t: number }> = ({ open = 0, t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#17121F" />
    <rect x={0} y={1500} width={1080} height={420} fill="#0E0B14" />
    {/* light from behind the door */}
    <rect x={200} y={300} width={680} height={1200} fill="#FFD9A0" opacity={0.2 + 0.7 * open} />
    <circle cx={540} cy={900} r={720} fill="url(#g3warm)" opacity={0.25 + 0.7 * open} style={{ mixBlendMode: 'screen' }} />
    <rect x={180} y={280} width={720} height={1240} rx={10} fill="#2A2032" />
    <g transform={`translate(880 0) scale(${1 - 0.78 * open} 1) translate(-880 0)`}>
      <rect x={200} y={300} width={680} height={1200} fill="#4A3A58" />
      <rect x={200} y={300} width={680} height={1200} fill="#000" opacity={0.2} />
      {[[250, 360, 270, 480], [560, 360, 270, 480], [250, 900, 270, 540], [560, 900, 270, 540]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx={8} fill="#5A4868" stroke="#2A2032" strokeWidth={6} />
      ))}
      <circle cx={820} cy={940} r={22} fill="#E9C46A" />
      <circle cx={812} cy={934} r={7} fill="#fff" opacity={0.6} />
    </g>
    <text x={540} y={1450 + 0} textAnchor="middle" fontFamily={F} fontSize={1} fill="none">.</text>
    <rect x={200} y={1490} width={680} height={12} fill="#FFD9A0" opacity={0.6 * (1 - open)} />
  </g>
);
export const S3: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Door t={t} />
    <g transform={`translate(540 200) rotate(${Math.sin(t * 1.7) * 14})`}>
      <path d="M -70 60 Q -70 -70 0 -90 Q 70 -70 70 60 L 90 80 L -90 80 Z" fill="#FFD24A" stroke="#7A5A12" strokeWidth={8} />
      <circle cx={0} cy={104} r={18} fill="#FFD24A" stroke="#7A5A12" strokeWidth={6} />
    </g>
    <Callout t={t - 2} lines={['ДЗЫНЬ!']} size={170} cy={820} color="#FFE14D" glow="#FF9A1F" shake={14} />
  </g>
);

// S4: дверь открывается, на пороге человек в костюме
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const open = easeOut(clamp(t / 20));
  const sc = 2.0;
  const pose: Pose = { ...basePose, x: 540, y: 1480 - LEG_LEN * sc, scale: sc, yaw: 0, look: 0.2, expr: 'neutral', armL: { a: 6, b: -4 }, armR: { a: 6, b: -4 } };
  return (
    <g>
      <Door t={t} open={open} />
      <g transform={`translate(0 ${(1 - open) * 60})`} opacity={clamp(open * 2)}>
        <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0.5} />
      </g>
    </g>
  );
};

// S5: Мы следим за твоими играми
export const SuitFace: React.FC<{ t: number; len: number; sc?: number; look?: number; id?: string; expr?: Pose['expr'] }> = ({ t, len, sc = 4.4, look = 0, expr = 'neutral' }) => {
  const s = sc * (1 + 0.06 * clamp(t / len));
  const pose: Pose = { ...basePose, x: 540, y: 1000 - HEAD.y * s, scale: s, yaw: 0.06, look, expr, armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
      <circle cx={540} cy={900} r={800} fill="url(#g3red)" opacity={0.3} style={{ mixBlendMode: 'screen' }} />
      <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0} />
    </g>
  );
};
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <SuitFace t={t} len={len} look={kf(t, [[0, 0.3], [len, 0]])} />
    {/* a surveillance reticle round the frame */}
    <g stroke="#FF3344" strokeWidth={6} fill="none" opacity={0.75}>
      <path d="M 120 180 L 120 120 L 180 120 M 960 120 L 1020 120 L 1020 180 M 120 1060 L 120 1120 L 180 1120 M 960 1120 L 1020 1120 L 1020 1060" />
    </g>
    <circle cx={150} cy={230} r={14} fill="#FF3344" opacity={0.5 + 0.5 * Math.sin(t / 3)} />
    <text x={185} y={242} fontFamily={F} fontSize={36} fill="#FFE9C0" letterSpacing={4}>REC</text>
  </g>
);

// S6: тысяча игр за неделю
export const S6: React.FC<ShotProps> = ({ t }) => {
  const cols = 25;
  const rows = 40;
  const n = cols * rows * easeOut(clamp(t / 60));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0F0E15" />
      {Array.from({ length: cols * rows }).map((_, i) => {
        if (i > n) return null;
        const c = i % cols;
        const r = Math.floor(i / cols);
        return <rect key={i} x={40 + c * 40} y={380 + r * 38} width={37} height={35} rx={5} fill={RAINBOW[(i * 7 + r) % 6]} opacity={0.88} />;
      })}
      <rect x={0} y={90} width={1080} height={260} fill="#05040A" opacity={0.8} />
      <text x={540} y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={190} fill="#FFE14D" stroke="#120B1F" strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">{ru(Math.min(1000, 1000 * t / 56))}</text>
      <text x={540} y={330} textAnchor="middle" fontFamily={F} fontSize={46} fill="#fff" letterSpacing={3}>игр за неделю</text>
    </g>
  );
};

// S7: «будто знает тебя всю жизнь» (на заднем плане, едва заметно, силуэт Pip)
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 4.4 * (1 + 0.06 * clamp(t / len));
  const pip: Pose = { ...basePose, x: 800, y: 1000 - HEAD.y * 3.2, scale: 3.2, yaw: -0.3, look: -0.6, expr: 'happy', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } };
  return (
    <g>
      <SuitFace t={t} len={len} sc={4.4} look={kf(t, [[0, -0.9], [30, 0.9], [60, -0.5], [len, 0]])} />
      <g opacity={0.12 + 0.05 * Math.sin(t / 6)} style={{ mixBlendMode: 'screen' }}>
        <Hero look={PIP} pose={pip} rimId="rimBlue" shadow={0} />
      </g>
    </g>
  );
};

// S8: звезда Роблокса: планшет
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 2.4;
  const pose: Pose = { ...basePose, x: 540, y: 1150 - LEG_LEN * sc * 0.55, scale: sc, yaw: 0.05, look: 0.2, expr: 'neutral', armL: { a: 6, b: -4 }, armR: { a: 6, b: -4 } };
  const pop = backOut(clamp((t - 10) / 10));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
      <circle cx={540} cy={900} r={800} fill="url(#g3red)" opacity={0.25} style={{ mixBlendMode: 'screen' }} />
      <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0} />
      <g transform={`translate(540 1180) scale(${pop})`}>
        <rect x={-300} y={-300} width={600} height={560} rx={36} fill="#14151A" stroke="#3B3F48" strokeWidth={8} />
        <rect x={-270} y={-270} width={540} height={500} rx={20} fill="#1D2430" />
        <path d="M 0 -200 L 40 -110 L 140 -100 L 66 -34 L 88 62 L 0 14 L -88 62 L -66 -34 L -140 -100 L -40 -110 Z" fill="#FFD24A" stroke="#7A5A12" strokeWidth={8} />
        <text y={170} textAnchor="middle" fontFamily={F} fontSize={34} fill="#FFE9C0" letterSpacing={3}>ЗВЕЗДА ROBLOX</text>
      </g>
    </g>
  );
};

// S9: график: октябрь 2025, рекорд растёт
export const S9: React.FC<ShotProps> = ({ t }) => {
  const prog = easeOut(clamp(t / 70));
  const pts = Array.from({ length: 24 }).map((_, i) => {
    const u = i / 23;
    const y = 1450 - (Math.pow(u, 4.2) * 880 + (rnd(i, 7) - 0.5) * 40 * (1 - u));
    return [130 + u * 820, y] as [number, number];
  });
  const shown = pts.filter((_, i) => i / 23 <= prog);
  const d = shown.map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const last = shown[shown.length - 1] ?? pts[0];
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0B1020" />
      <Pill text="ОКТЯБРЬ 2025" dot={UI.orange} t={t} y={200} w={600} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={110} y={600 + i * 200} width={860} height={2} fill="#fff" opacity={0.08} />)}
      <text x={110} y={560} fontFamily={F} fontSize={34} fill={UI.dim}>игроков одновременно</text>
      <path d={d} stroke="#5CFF8A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 20px #18C95A)' }} />
      <circle cx={last[0]} cy={last[1]} r={22} fill="#fff" stroke="#5CFF8A" strokeWidth={10} />
    </g>
  );
};

// S10: 25 400 000 игроков одновременно
export const S10: React.FC<ShotProps> = ({ t }) => {
  const n = 25_400_000 * easeOut(clamp(t / 42));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0B1020" />
      <circle cx={540} cy={860} r={820} fill="url(#g3cool)" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
      {Array.from({ length: 90 }).map((_, i) => {
        const a = clamp((t - i * 0.35) / 4);
        return <circle key={i} cx={40 + rnd(i, 1) * 1000} cy={250 + rnd(i, 2) * 1350} r={6 + rnd(i, 3) * 8} fill={RAINBOW[i % 6]} opacity={0.6 * a} />;
      })}
      <rect x={0} y={560} width={1080} height={560} fill="#05040A" opacity={0.7} />
      <g transform={`translate(540 800) scale(${1 + 0.03 * Math.sin(t / 3)})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={150} fill="#FFE14D" stroke="#120B1F" strokeWidth={20} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 40px #FF9A1F) drop-shadow(0 10px 0 #000A)' }}>{ru(n)}</text>
      </g>
      <text x={540} y={930} textAnchor="middle" fontFamily={F} fontSize={52} fill="#fff" letterSpacing={4}>ИГРОКОВ ОДНОВРЕМЕННО</text>
      <g opacity={clamp((t - 56) / 8)}>
        <path d="M 330 1040 L 370 1080 L 440 1000" stroke="#5CFF8A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={470} y={1058} fontFamily={F} fontSize={46} fill="#5CFF8A" letterSpacing={3}>ЭТО ПРАВДА</text>
      </g>
    </g>
  );
};

// S11 / S11b: он хочет твою студию
const SuitMedium: React.FC<{ t: number; arm?: number; id?: string }> = ({ t, arm = 6 }) => {
  const sc = 2.5;
  const pose: Pose = { ...basePose, x: 540, y: 1200 - LEG_LEN * sc * 0.55, scale: sc, yaw: 0.05, look: 0.2, expr: 'neutral', armL: { a: 6, b: -4 }, armR: { a: arm, b: arm > 40 ? 12 : -4 } };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
      <circle cx={540} cy={900} r={800} fill="url(#g3red)" opacity={0.25} style={{ mixBlendMode: 'screen' }} />
      <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0} />
    </g>
  );
};
export const S11: React.FC<ShotProps> = ({ t }) => <SuitMedium t={t} arm={kf(t, [[0, 6], [14, 100]])} />;
export const S11b: React.FC<ShotProps> = ({ t }) => (
  <g>
    <SuitMedium t={t} arm={100} />
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.55} />
    <Callout t={t - 4} lines={['ПРОДАЙ']} size={176} cy={700} color="#FFFFFF" glow="#FF3344" shake={10} />
    <Callout t={t - 10} lines={['СТУДИЮ']} size={176} cy={940} color="#FF3B4E" glow="#FF1F3A" shake={12} />
  </g>
);

// S12: сто игр в день
export const S12: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#0F0E15" />
    {Array.from({ length: 100 }).map((_, i) => {
      const c = i % 10;
      const r = Math.floor(i / 10);
      return i < 100 * easeOut(clamp(t / 20)) ? <rect key={i} x={40 + c * 100} y={430 + r * 100} width={96} height={96} rx={12} fill={RAINBOW[(i * 7 + r) % 6]} opacity={0.88} /> : null;
    })}
    <rect x={0} y={500} width={1080} height={760} fill="#05040A" opacity={0.7} />
    <Callout t={t} lines={['100']} size={430} cy={820} color="#FFE14D" glow="#FF9A1F" shake={12} />
    <text x={540} y={1120} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={110} fill="#fff" stroke="#120B1F" strokeWidth={14} paintOrder="stroke">ИГР В ДЕНЬ</text>
  </g>
);

// S12b: тебе нужно только подписать
export const S12b: React.FC<ShotProps> = ({ t }) => (
  <g>
    <SuitMedium t={t} arm={100} />
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.45} />
    <g transform={`translate(540 1260) rotate(${-6 + 2 * Math.sin(t / 8)}) scale(0.72)`}>
      <Paper id="s12b" sig={0} />
    </g>
    <Callout t={t - 33} lines={['ПОДПИШИ']} size={136} cy={560} color="#FFFFFF" glow="#FF3344" shake={10} />
  </g>
);

// S13: ты берёшь ручку
export const S13: React.FC<ShotProps> = ({ t }) => {
  const sh = Math.sin(t * 2.3) * 7;
  const beat = 1 + 0.03 * Math.max(0, Math.sin(t / 2.4));
  return (
    <g>
      <DeskBg t={t} warm={0.8} />
      <g transform={`translate(540 1150) scale(${1.5 * beat}) rotate(-3) translate(0 -260)`}>
        <Paper id="s13" sig={0} />
      </g>
      <g transform={`translate(${620 + sh} ${900 + sh * 0.6}) rotate(-36)`}>
        <rect x={-18} y={-300} width={36} height={420} rx={14} fill="#1C1C26" stroke="#000" strokeWidth={4} />
        <rect x={-18} y={-300} width={12} height={420} rx={6} fill="#fff" opacity={0.22} />
        <rect x={-8} y={-300} width={10} height={140} rx={5} fill="#C9C9D4" />
        <path d="M -18 120 L 0 190 L 18 120 Z" fill="#C9C9D4" />
        <circle cx={0} cy={192} r={5} fill="#2756C8" />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.2} />
    </g>
  );
};

// S14: в строке подпись уже стоит подпись
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const appear = clamp((t - 34) / 6);
  const g = Math.floor(t / 2);
  return (
    <g>
      <DeskBg t={t} warm={0.8} />
      <g transform={`translate(540 960) scale(${kf(t, [[0, 2.1], [len, 2.5]])}) rotate(-3) translate(-70 -420)`}>
        <Paper id="s14" sig={appear > 0 ? 1 : 0} glow={appear} />
      </g>
      {appear > 0 && appear < 1 ? <rect x={0} y={0} width={1080} height={1920} fill="#FF3344" opacity={0.18} /> : null}
      {t >= 34 ? <rect x={0} y={rnd(g, 3) * 1900} width={1080} height={6} fill="#FF3344" opacity={0.2} /> : null}
    </g>
  );
};

// S15: ТВОЯ
export const S15: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#10050A" />
    <circle cx={540} cy={900} r={900} fill="url(#g3red)" opacity={0.55} style={{ mixBlendMode: 'screen' }} />
    <Callout t={t} lines={['ТВОЯ']} size={300} cy={900} color="#FF3B4E" glow="#FF1F3A" shake={18} />
  </g>
);

// S16: дата: завтра, часть 3 из 5
export const S16: React.FC<ShotProps> = ({ t }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 14) / 8));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#050409" />
      <circle cx={540} cy={900} r={700} fill="url(#g3red)" opacity={0.3 * clamp(t / 20)} style={{ mixBlendMode: 'screen' }} />
      <g transform={`translate(540 640) scale(${a})`}>
        <text textAnchor="middle" fontFamily={F} fontSize={72} fill="#FFE9C0" letterSpacing={12}>ДАТА:</text>
      </g>
      <g transform={`translate(540 940) scale(${b * (1 + 0.012 * Math.sin(t / 3))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={190} fill="#fff" stroke="#A8323E" strokeWidth={10} paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 30px #FF3344)' }}>ЗАВТРА</text>
      </g>
      <g opacity={clamp((t - 40) / 10)}>
        <rect x={330} y={1100} width={420} height={70} rx={35} fill="#0B0A10" opacity={0.7} />
        <text x={540} y={1148} textAnchor="middle" fontFamily={F} fontSize={32} fill={UI.text} letterSpacing={5}>ЧАСТЬ 3 ИЗ 5</text>
      </g>
    </g>
  );
};
