import React from 'react';
import { Hero, Pose, basePose, kf, clamp, easeOut, backOut, rnd, LOOKS, HEAD, FONT, Callout, ShotProps } from '../../engine';
import * as V from '../everyone-dev-ru-v/shots';
import * as B from '../everyone-dev-ru/shots';
import * as P3 from '../everyone-dev-3-ru-v/shots';
import { UI, RAINBOW, Block } from '../everyone-dev-ru/shots';

// Часть 4 «Сестрёнка» (вертикально 1080 x 1920): слёзы, пересказ, копия за секунды, выбор, твист с аккаунтами.
const F = FONT.ui;
const SIS = LOOKS.sis;
const ru = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const { Pill, wrap, StudioV, camV, Dark } = V;

// ---------------------------------------------------------------------------------------------------------------
// the dog from the sister's game
// ---------------------------------------------------------------------------------------------------------------
const Dog: React.FC<{ x: number; y: number; s?: number; wire?: boolean; rot?: number; o?: number }> = ({ x, y, s = 1, wire = false, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={110} rx={140} ry={26} fill="#000" opacity={wire ? 0 : 0.15} />
    <ellipse cx={0} cy={20} rx={150} ry={130} fill={wire ? 'none' : '#F2B866'} stroke={wire ? '#7FD4FF' : '#8A5A22'} strokeWidth={wire ? 4 : 8} />
    <ellipse cx={-110} cy={-90} rx={40} ry={70} fill={wire ? 'none' : '#E39B44'} stroke={wire ? '#7FD4FF' : '#8A5A22'} strokeWidth={wire ? 4 : 8} transform="rotate(-18 -110 -90)" />
    <ellipse cx={110} cy={-90} rx={40} ry={70} fill={wire ? 'none' : '#E39B44'} stroke={wire ? '#7FD4FF' : '#8A5A22'} strokeWidth={wire ? 4 : 8} transform="rotate(18 110 -90)" />
    {wire ? (
      <g stroke="#7FD4FF" strokeWidth={3} fill="none" opacity={0.8}>
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => <ellipse key={k} cx={0} cy={20} rx={Math.abs(150 * Math.cos(rot + k * 0.45))} ry={130} />)}
        {[-2, -1, 0, 1, 2].map((k) => <ellipse key={k} cx={0} cy={20 + k * 40} rx={150 * Math.sqrt(Math.max(0, 1 - (k * 0.3) ** 2))} ry={20} />)}
      </g>
    ) : (
      <g>
        <circle cx={-48} cy={-10} r={16} fill="#1A1230" />
        <circle cx={48} cy={-10} r={16} fill="#1A1230" />
        <circle cx={-43} cy={-16} r={5} fill="#fff" />
        <circle cx={53} cy={-16} r={5} fill="#fff" />
        <path d="M -34 40 Q 0 76 34 40" stroke="#1A1230" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M 0 14 L -14 26 L 14 26 Z" fill="#1A1230" />
      </g>
    )}
  </g>
);

const Tag: React.FC<{ text: string; y?: number; t: number; color?: string }> = ({ text, y = 150, t, color = '#FFE14D' }) => (
  <g transform={`translate(540 ${y}) scale(${backOut(clamp(t / 6))})`}>
    <rect x={-210} y={-42} width={420} height={84} rx={42} fill="#0B0A10" opacity={0.7} />
    <text y={14} textAnchor="middle" fontFamily={F} fontSize={44} fill={color} letterSpacing={6}>{text}</text>
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// H1: сестра плачет
// ---------------------------------------------------------------------------------------------------------------
export const CryFace: React.FC<ShotProps & { sc?: number }> = ({ t, len, sc = 4.2 }) => {
  const s = sc * (1 + 0.05 * clamp(t / len));
  const pose: Pose = { ...basePose, x: 540, y: 1000 - HEAD.y * s, scale: s, yaw: 0.08, look: 0, expr: 'worried', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 }, headTilt: Math.sin(t / 9) * 2 };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#070B1A" />
      <circle cx={540} cy={900} r={800} fill="url(#g3cool)" opacity={0.3} style={{ mixBlendMode: 'screen' }} />
      <Hero look={SIS} pose={pose} rimId="rimBlue" shadow={0} />
      {[-1, 1].map((side) => {
        const p = ((t * 1.4 + (side > 0 ? 9 : 0)) % 34) / 34;
        return <ellipse key={side} cx={540 + side * 112} cy={1040 + p * 240} rx={13} ry={20 + p * 8} fill="#7FD4FF" opacity={0.9 - 0.5 * p} />;
      })}
    </g>
  );
};
export const H1: React.FC<ShotProps> = (p) => <CryFace {...p} />;

// H2: копия за четыре секунды
export const H2: React.FC<ShotProps> = ({ t, len }) => {
  const prog = clamp(t / (len - 4));
  const sec = Math.min(4, prog * 4);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${290 + k * 500} 760)`}>
          <rect x={-230} y={-250} width={460} height={620} rx={36} fill={k ? '#3A1620' : '#1D2A44'} stroke={k ? '#FF3344' : '#7FD4FF'} strokeWidth={6} />
          <Dog x={0} y={0} s={1.1} o={k ? clamp(prog * 1.4) : 1} />
          <text y={330} textAnchor="middle" fontFamily={F} fontSize={40} fill={k ? '#FF7A8A' : '#9FD4FF'} letterSpacing={5}>{k ? 'КОПИЯ' : 'ОРИГИНАЛ'}</text>
        </g>
      ))}
      <rect x={110} y={1420} width={860} height={26} rx={13} fill="#ffffff" opacity={0.14} />
      <rect x={110} y={1420} width={860 * prog} height={26} rx={13} fill="#FF3344" />
      <Callout t={t} lines={[`${sec.toFixed(0)} СЕК`]} size={170} cy={1260} color="#FF3B4E" glow="#FF1F3A" shake={6} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// R0 - R3: что было раньше
// ---------------------------------------------------------------------------------------------------------------
const Recap: React.FC<{ n: number; t: number; children: React.ReactNode; bg?: string }> = ({ n, t, children, bg = '#0A0D16' }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={bg} />
    {children}
    <Tag text={`ЧАСТЬ ${n}`} t={t} y={170} color="#FFE14D" />
    <g transform="translate(540 270)">
      {[1, 2, 3].map((k) => (
        <circle key={k} cx={(k - 2) * 70} cy={0} r={16} fill={k <= n ? '#FFE14D' : '#ffffff'} opacity={k <= n ? 1 : 0.2} />
      ))}
    </g>
  </g>
);
export const R0: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
    <circle cx={540} cy={800} r={820} fill="url(#g3warm)" opacity={0.3} style={{ mixBlendMode: 'screen' }} />
    <Callout t={t} lines={['ЧАСТЬ 4']} size={230} cy={720} color="#FFE14D" glow="#FF9A1F" shake={10} />
    <text x={540} y={880} textAnchor="middle" fontFamily={F} fontSize={52} fill="#FFFFFF" letterSpacing={6} opacity={clamp((t - 10) / 8)}>ПРОДОЛЖЕНИЕ ИСТОРИИ</text>
    <g opacity={clamp((t - 36) / 8)}>
      <text x={540} y={1010} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={84} fill="#7FD4FF" stroke="#120B1F" strokeWidth={12} paintOrder="stroke">ЧТО БЫЛО</text>
      <text x={540} y={1100} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={84} fill="#7FD4FF" stroke="#120B1F" strokeWidth={12} paintOrder="stroke">РАНЬШЕ?</text>
    </g>
  </g>
);
export const R1: React.FC<ShotProps> = ({ t }) => (
  <Recap n={1} t={t}>
    {Array.from({ length: 7 }).map((_, i) => (
      <Block key={i} x={90 + i * 120} y={1500 - i * 70} w={140} h={36} d={60} c={RAINBOW[i % 6]} o={clamp((t - i * 2) / 3)} />
    ))}
    <Callout t={t} lines={['ОББИ ЗА', '10 СЕКУНД']} size={128} cy={760} color="#FFFFFF" glow="#3AA8FF" shake={8} />
  </Recap>
);
export const R2: React.FC<ShotProps> = ({ t }) => (
  <Recap n={2} t={t}>
    <circle cx={540} cy={900} r={700} fill="url(#g3warm)" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
    {Array.from({ length: 14 }).map((_, i) => {
      const p = ((t * 1.7 + i * 11) % 60) / 60;
      return (
        <g key={i} transform={`translate(${90 + ((i * 67) % 900)} ${400 + p * 1200}) rotate(${p * 540})`} opacity={0.9 - 0.4 * p}>
          <circle r={32} fill="#F2C94C" stroke="#A8801A" strokeWidth={6} />
        </g>
      );
    })}
    <Callout t={t} lines={['$114']} size={300} cy={880} color="#5CFF8A" glow="#18C95A" shake={10} />
    <text x={540} y={1090} textAnchor="middle" fontFamily={F} fontSize={52} fill="#FFE9C0" letterSpacing={5}>ЗА ОДНУ НОЧЬ</text>
  </Recap>
);
export const R3: React.FC<ShotProps> = ({ t }) => (
  <Recap n={3} t={t} bg="#120E18">
    <g transform={`translate(540 1080) rotate(-4) scale(0.82)`}>
      <P3.Paper id="r3" sig={1} date={clamp((t - 46) / 6)} dateText="СЕГОДНЯ" />
    </g>
    <Callout t={t - 46} lines={['ДАТА:', 'СЕГОДНЯ']} size={118} cy={520} color="#FF3B4E" glow="#FF1F3A" shake={12} />
  </Recap>
);

// ---------------------------------------------------------------------------------------------------------------
// история: собачка
// ---------------------------------------------------------------------------------------------------------------
export const S1 = wrap(B.S9, 780, ({ t }) => <Pill text="СЕГОДНЯ" t={t} y={140} w={420} />);
export const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#F6C6D8" />
    <rect x={0} y={1260} width={1080} height={660} fill="#E9A9C2" />
    {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={rnd(i, 1) * 1080} cy={100 + rnd(i, 2) * 1000} r={12 + rnd(i, 3) * 30} fill="#fff" opacity={0.35} />)}
    <g transform={`translate(540 900) scale(${backOut(clamp(t / 10))}) rotate(${Math.sin(t / 5) * 4})`}>
      <Dog x={0} y={0} s={2.4} />
    </g>
    <Tag text="ИГРА СЕСТРЫ" t={t} y={200} color="#FF8FB5" />
    <Callout t={t - 12} lines={['ПОНЧИК']} size={190} cy={1480} color="#FFFFFF" glow="#FF5E9A" shake={8} />
  </g>
);
export const S3: React.FC<ShotProps> = ({ t }) => {
  const n = 1_000_000 * easeOut(clamp(t / 50));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0F0E15" />
      {Array.from({ length: 160 }).map((_, i) => {
        const a = clamp((t - i * 0.25) / 4);
        return <circle key={i} cx={30 + rnd(i, 1) * 1020} cy={260 + rnd(i, 2) * 1400} r={8 + rnd(i, 3) * 10} fill={RAINBOW[i % 6]} opacity={0.55 * a} />;
      })}
      <Dog x={540} y={560} s={1.3} />
      <rect x={0} y={880} width={1080} height={420} fill="#05040A" opacity={0.75} />
      <text x={540} y={1060} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={150} fill="#FFE14D" stroke="#120B1F" strokeWidth={20} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 40px #FF9A1F)' }}>{ru(n)}</text>
      <text x={540} y={1170} textAnchor="middle" fontFamily={F} fontSize={52} fill="#fff" letterSpacing={4}>ИГРОКОВ К УТРУ</text>
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// копия
// ---------------------------------------------------------------------------------------------------------------
const Pair: React.FC<{ t: number; stamp?: number }> = ({ t, stamp = 0 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#0A060E" />
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${290 + k * 500} 780)`} opacity={k ? clamp((t - 8) / 6) : 1}>
        <rect x={-230} y={-260} width={460} height={640} rx={36} fill={k ? '#3A1620' : '#1D2A44'} stroke={k ? '#FF3344' : '#7FD4FF'} strokeWidth={6} />
        <Dog x={0} y={0} s={1.1} />
        <text y={340} textAnchor="middle" fontFamily={F} fontSize={38} fill={k ? '#FF7A8A' : '#9FD4FF'} letterSpacing={4}>{k ? 'ОТ КОСТЮМА' : 'ОТ СЕСТРЫ'}</text>
      </g>
    ))}
    {stamp > 0 ? (
      <g transform={`translate(790 760) rotate(-14) scale(${backOut(clamp(stamp))})`}>
        <rect x={-200} y={-70} width={400} height={140} rx={16} fill="none" stroke="#FF3B4E" strokeWidth={12} />
        <text y={34} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={100} fill="#FF3B4E">КОПИЯ</text>
      </g>
    ) : null}
  </g>
);
export const S4: React.FC<ShotProps> = ({ t }) => <Pair t={t} stamp={(t - 30) / 8} />;
export const S5: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Pair t={t + 40} stamp={1} />
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.5} />
    <Callout t={t} lines={['ОТ', 'КОСТЮМА']} size={132} cy={880} color="#FF3B4E" glow="#FF1F3A" shake={12} />
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// ИИ: модель за секунды
// ---------------------------------------------------------------------------------------------------------------
const CMD = '/generate собачка';
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const n = clamp(Math.floor((t - 8) / 1.6) + 1, 0, CMD.length);
  const sent = t >= 36;
  const dogA = clamp((t - 44) / 8);
  const sec = Math.min(3, Math.max(0, (t - 36) / 6));
  const avatar = dogA > 0 ? <Dog x={540} y={360} s={0.9 * backOut(dogA)} /> : null;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 1100], [len, 1000]]), kf(t, [[0, 1.0], [len, 1.08]]))}>
        <StudioV t={t + 12} id="q4s" built={0} typed={CMD.slice(0, n)} sent={sent} prompt={CMD} avatar={avatar} reply={clamp((t - 56) / 8)} lines={['Готово! Модель', 'собачки создана.', 'Заняло 3 сек.']} />
      </g>
      <g opacity={sent ? 1 : 0}>
        <rect x={340} y={210} width={400} height={92} rx={46} fill="#0B0A10" opacity={0.75} />
        <text x={540} y={272} textAnchor="middle" fontFamily={F} fontSize={52} fill="#7FD4FF" letterSpacing={4}>{`0:0${Math.floor(sec)}`}</text>
      </g>
    </Dark>
  );
};
export const S7: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#08101C" />
    <circle cx={540} cy={760} r={780} fill="url(#g3cool)" opacity={0.3} style={{ mixBlendMode: 'screen' }} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={0} y={i * 160 + ((t * 6) % 160)} width={1080} height={2} fill="#7FD4FF" opacity={0.08} />)}
    <Dog x={540} y={760} s={2.5} wire rot={t / 10} />
    <Callout t={t - 36} lines={['ЗА', 'СЕКУНДЫ']} size={138} cy={1220} color="#FFFFFF" glow="#3AA8FF" shake={10} />
  </g>
);
export const S8: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#08140E" />
    <circle cx={540} cy={860} r={720} fill="url(#g3cool)" opacity={0.25} style={{ mixBlendMode: 'screen' }} />
    <path d="M 300 880 L 440 1010 L 700 720" stroke="#5CFF8A" strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(t / 6)} style={{ filter: 'drop-shadow(0 0 30px #18C95A)' }} />
    <Callout t={t - 4} lines={['ЭТО ПРАВДА']} size={118} cy={1250} color="#5CFF8A" glow="#18C95A" shake={8} />
    <text x={540} y={1400} textAnchor="middle" fontFamily={F} fontSize={30} fill="#9FD4B4" letterSpacing={3} opacity={clamp((t - 10) / 8)}>Roblox Cube 3D: 3D-модель по тексту</text>
  </g>
);

// ---------------------------------------------------------------------------------------------------------------
// выбор
// ---------------------------------------------------------------------------------------------------------------
export const S9: React.FC<ShotProps> = ({ t, len, f }) => (
  <g>
    <CryFace t={t} len={len} f={f} />
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.6 * clamp((t - 44) / 6)} />
    <Callout t={t - 46} lines={['УКРАЛИ', 'МОЮ ИГРУ']} size={130} cy={780} color="#FF3B4E" glow="#FF1F3A" shake={10} />
  </g>
);
export const S10 = wrap(B.S11, 1040, ({ t }) => (
  <g transform="translate(540 1560) rotate(-5) scale(0.5)" opacity={clamp(t / 6)}>
    <P3.Paper id="s10" sig={0} />
  </g>
));
export const S11: React.FC<ShotProps> = (p) => {
  const Base = wrap(B.S15, 1060);
  const beat = Math.max(0, Math.sin(p.t / 2.4));
  return (
    <g>
      <Base {...p} />
      <rect x={0} y={0} width={1080} height={1920} fill="url(#g3red)" opacity={0.12 + 0.28 * beat} style={{ mixBlendMode: 'screen' }} />
      <Callout t={p.t - 14} lines={['?']} size={420} cy={860} color="#FFFFFF" glow="#FF3344" pulse={0.05} />
    </g>
  );
};
export const S12: React.FC<ShotProps> = ({ t }) => {
  const e = easeOut(clamp(t / 14));
  return (
    <g>
      <P3.DeskBg t={t} />
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${540 + (k ? 1 : -1) * 260 * e} ${960 + 60 * e}) rotate(${(k ? 1 : -1) * 24 * e})`}>
          <clipPath id={`rip${k}`}>{k ? <rect x={0} y={-520} width={400} height={1060} /> : <rect x={-400} y={-520} width={400} height={1060} />}</clipPath>
          <g clipPath={`url(#rip${k})`}><P3.Paper id={`r12${k}`} sig={1} /></g>
        </g>
      ))}
      <Callout t={t} lines={['РВЁШЬ']} size={190} cy={560} color="#FFFFFF" glow="#FF3344" shake={14} />
    </g>
  );
};
export const S13: React.FC<ShotProps> = (p) => <P3.SuitFace {...p} expr="smug" look={0} />;

// ---------------------------------------------------------------------------------------------------------------
// ноутбук, аккаунты, финал
// ---------------------------------------------------------------------------------------------------------------
export const S14: React.FC<ShotProps> = ({ t }) => {
  const open = easeOut(clamp(t / 22));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#07050C" />
      <circle cx={540} cy={900} r={760} fill="url(#g3cool)" opacity={0.15 + 0.3 * open} style={{ mixBlendMode: 'screen' }} />
      <rect x={120} y={1500} width={840} height={60} rx={20} fill="#2E3140" />
      <g transform={`translate(0 1500) scale(1 ${0.04 + 0.96 * open}) translate(0 -1500)`}>
        <rect x={160} y={560} width={760} height={940} rx={30} fill="#10131C" stroke="#3B3F48" strokeWidth={8} />
        <rect x={190} y={590} width={700} height={880} rx={16} fill="#0B1A33" />
      </g>
      <g opacity={clamp((t - 22) / 6)}>
        <text x={540} y={860} textAnchor="middle" fontFamily={F} fontSize={52} fill="#9FD4FF" letterSpacing={6}>ВХОД...</text>
        <rect x={280} y={920} width={520} height={20} rx={10} fill="#ffffff" opacity={0.15} />
        <rect x={280} y={920} width={520 * clamp((t - 22) / 18)} height={20} rx={10} fill="#3AA8FF" />
      </g>
    </g>
  );
};
export const S15: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#0B1A33" />
    <text x={540} y={170} textAnchor="middle" fontFamily={F} fontSize={50} fill="#9FD4FF" letterSpacing={6}>ВСЕ АККАУНТЫ</text>
    {Array.from({ length: 11 }).map((_, i) => {
      const a = clamp((t - i * 3) / 4);
      return (
        <g key={i} transform={`translate(70 ${250 + i * 120})`} opacity={a}>
          <rect width={940} height={100} rx={22} fill="#142744" stroke="#2A4A7A" strokeWidth={3} />
          <circle cx={56} cy={50} r={30} fill={RAINBOW[i % 6]} />
          <text x={110} y={46} fontFamily={F} fontSize={32} fill="#fff">{`Пип_${String(i + 1).padStart(3, '0')}`}</text>
          <text x={110} y={82} fontFamily={F} fontSize={26} fill="#5CFF8A">Создатель: ты</text>
        </g>
      );
    })}
    <text x={540} y={1640} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={96} fill="#FFE14D" stroke="#120B1F" strokeWidth={12} paintOrder="stroke">{`${ru(1000 * easeOut(clamp(t / 40)))} аккаунтов`}</text>
  </g>
);
export const S16: React.FC<ShotProps> = ({ t }) => (
  <g>
    <S15 t={60} len={60} f={0} />
    <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.78} />
    <Callout t={t} lines={['СОЗДАТЕЛЬ']} size={118} cy={700} color="#FFFFFF" glow="#FF3344" shake={8} />
    <Callout t={t - 48} lines={['ТЫ']} size={460} cy={1040} color="#FF3B4E" glow="#FF1F3A" shake={18} />
  </g>
);
export const S17: React.FC<ShotProps> = ({ t }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 14) / 8));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#050409" />
      <circle cx={540} cy={900} r={700} fill="url(#g3red)" opacity={0.3 * clamp(t / 20)} style={{ mixBlendMode: 'screen' }} />
      <g transform={`translate(540 700) scale(${a})`}>
        <text textAnchor="middle" fontFamily={F} fontSize={62} fill="#FFE9C0" letterSpacing={10}>ДАЛЬШЕ</text>
      </g>
      <g transform={`translate(540 940) scale(${b * (1 + 0.012 * Math.sin(t / 3))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={170} fill="#fff" stroke="#A8323E" strokeWidth={9} paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 30px #FF3344)' }}>ФИНАЛ</text>
      </g>
      <g opacity={clamp((t - 34) / 10)}>
        <rect x={330} y={1060} width={420} height={70} rx={35} fill="#0B0A10" opacity={0.7} />
        <text x={540} y={1108} textAnchor="middle" fontFamily={F} fontSize={32} fill={UI.text} letterSpacing={5}>ЧАСТЬ 4 ИЗ 5</text>
      </g>
    </g>
  );
};
