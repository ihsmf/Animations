import React from 'react';
import { Hero, Pose, basePose, kf, clamp, easeOut, rnd, LOOKS, HEAD, FONT, Callout, ShotProps } from '../../engine';
import * as V from '../everyone-dev-ru-v/shots';
import * as P2 from '../everyone-dev-2-ru-v/shots';
import * as B from '../everyone-dev-ru/shots';

// Часть 2, версия 2 (вертикально): хук-флэшфорвард, акценты по центру, субтитры.
const F = FONT.ui;
const SUIT = LOOKS.suit;
// the account card, a little smaller and lifted, so the subtitles don't sit on its text
const UP = 'translate(540 100) scale(0.78) translate(-540 0)';
const { Pill, Dark, camV, StudioV, wrap } = V;

// H1: хук: $114 растёт, монеты
export const H1: React.FC<ShotProps> = ({ t }) => {
  const n = 114 * easeOut(clamp(t / 44));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A0D12" />
      <circle cx={540} cy={820} r={760} fill="url(#g3warm)" opacity={0.45} style={{ mixBlendMode: 'screen' }} />
      {Array.from({ length: 16 }).map((_, i) => {
        const p = ((t * 1.7 + i * 11) % 62) / 62;
        return (
          <g key={i} transform={`translate(${90 + ((i * 61) % 900)} ${200 + p * 1500}) rotate(${p * 540})`} opacity={0.9 - 0.4 * p}>
            <circle r={34} fill="#F2C94C" stroke="#A8801A" strokeWidth={6} />
            <text y={12} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={36} fill="#A8801A">$</text>
          </g>
        );
      })}
      <text x={540} y={560} textAnchor="middle" fontFamily={F} fontSize={52} fill="#FFE9C0" letterSpacing={8} opacity={clamp(t / 6)}>ТЫ ЗАРАБОТАЛ</text>
      <g transform={`translate(540 940) scale(${0.9 + 0.1 * Math.sin(t / 2.4)})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={300} fill="#5CFF8A" stroke="#0B1A10" strokeWidth={34} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 54px #18C95A) drop-shadow(0 12px 0 #000A)' }}>{`$${Math.round(n)}`}</text>
      </g>
    </g>
  );
};

// H1b: ЗА ОДНУ НОЧЬ
export const H1b: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#070A1E" />
    {Array.from({ length: 40 }).map((_, i) => (
      <circle key={i} cx={rnd(i, 1) * 1080} cy={rnd(i, 2) * 1500} r={2 + rnd(i, 3) * 4} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t / 4 + i))} />
    ))}
    <circle cx={800} cy={420} r={150} fill="#F4E9C6" />
    <circle cx={850} cy={390} r={140} fill="#070A1E" />
    <Callout t={t} lines={['ЗА ОДНУ', 'НОЧЬ']} size={168} cy={1000} color="#FFFFFF" glow="#6A7CFF" shake={10} />
  </g>
);

// H2: профиль Костюма мелькает
export const H2: React.FC<ShotProps> = ({ t }) => {
  const g = Math.floor(t / 2);
  const on = rnd(g, 1) > 0.3;
  const jx = (rnd(g, 2) - 0.5) * 22;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#050409" />
      <g opacity={on ? 1 : 0.3} transform={`translate(${jx} 0) ${UP}`}>
        <P2.S20 t={100} len={176} f={0} />
      </g>
      <g opacity={on ? 0.22 : 0} style={{ mixBlendMode: 'screen' }} transform={`translate(${-jx * 1.6} 0) ${UP}`}>
        <P2.S20 t={100} len={176} f={0} />
      </g>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={0} y={i * 240 + ((t * 9) % 240)} width={1080} height={4} fill="#fff" opacity={0.07} />
      ))}
    </g>
  );
};

// H3: ТВОЁ ИМЯ
export const H3: React.FC<ShotProps> = ({ t, len }) => {
  const g = Math.floor(t / 2);
  const on = rnd(g, 1) > 0.25;
  const jx = (rnd(g, 2) - 0.5) * 26;
  const sc = 4.4 * (1 + 0.05 * clamp(t / len));
  const pose: Pose = { ...basePose, x: 540 + jx, y: 1000 - HEAD.y * sc, scale: sc, yaw: 0.08, look: kf(t, [[0, 0.9], [len, -0.9]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } };
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#07050C" />
      <circle cx={540} cy={900} r={800} fill="url(#g3red)" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
      <g opacity={on ? 0.85 : 0.25}>
        <Hero look={SUIT} pose={pose} rimId="rimRed" shadow={0} />
      </g>
      <g opacity={on ? 0.28 : 0} style={{ mixBlendMode: 'screen' }} transform={`translate(${-jx * 1.4} 0)`}>
        <Hero look={SUIT} pose={{ ...pose, x: 540 + jx * 2 }} rimId="rimBlue" shadow={0} />
      </g>
      <rect x={0} y={560} width={1080} height={620} fill="#05040A" opacity={clamp((t - 24) / 4) * 0.55} />
      <Callout t={t - 26} lines={['ТВОЁ', 'ИМЯ']} size={250} cy={860} color="#FF3B4E" glow="#FF1F3A" shake={14} />
    </g>
  );
};

// S1: «вернёмся на день назад»: перемотка, затем ВТОРНИК
const S1base = wrap(B.S1, 900);
export const S1: React.FC<ShotProps> = (p) => {
  const { t } = p;
  const rew = t < 40;
  return (
    <g>
      <S1base {...p} />
      {rew ? (
        <g>
          {Array.from({ length: 14 }).map((_, i) => (
            <rect key={i} x={0} y={(i * 150 + t * 40) % 1920} width={1080} height={5 + (i % 3) * 4} fill="#fff" opacity={0.12 + 0.1 * rnd(i + Math.floor(t / 2), 4)} />
          ))}
          <rect x={0} y={0} width={1080} height={1920} fill="#7FD4FF" opacity={0.08} />
          <Callout t={t - 2} lines={['ДЕНЬ', 'НАЗАД']} size={210} cy={780} color="#7FD4FF" glow="#3AA8FF" shake={8} />
          <text x={540} y={1090} textAnchor="middle" fontFamily={F} fontSize={72} fill="#FFFFFF" letterSpacing={8} opacity={0.9}>{'◀◀ ПЕРЕМОТКА'}</text>
        </g>
      ) : (
        <Pill text="ВТОРНИК 08:01" t={t} y={140} w={620} />
      )}
    </g>
  );
};

// S10: «ты пишешь ИИ: сделай десять игр»: по центру, максимальный акцент
const PR = 'сделай десять игр';
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const start = 28;
  const n = clamp(Math.floor((t - start) / 2) + 1, 0, PR.length);
  const typed = PR.slice(0, n);
  const a = typed.slice(0, 6).toUpperCase();
  const b = typed.slice(7).toUpperCase();
  const done = n >= PR.length;
  const burst = done ? clamp((t - (start + 2 * PR.length)) / 12) : 0;
  const ready = t >= 73;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 1180], [len, 1120]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
        <StudioV t={t + 12} id="q10" built={0} typed={typed} sent={false} prompt="сделай десять игр" />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.74} />
      <circle cx={540} cy={900} r={560 + 120 * burst} fill="url(#g3cool)" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
      <text x={540} y={520} textAnchor="middle" fontFamily={F} fontSize={50} fill="#FFE9C0" letterSpacing={7} opacity={clamp((t - 8) / 8)}>ТЫ ПИШЕШЬ ИИ:</text>
      {!ready ? (
        <g transform={`translate(540 800) scale(${done ? 1 + 0.07 * Math.sin(Math.min(1, burst) * Math.PI) : 1})`}>
          <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={190} fill="#FFFFFF" stroke="#120B1F" strokeWidth={26} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 36px #3AA8FF) drop-shadow(0 10px 0 #000A)' }}>{a}</text>
          <text y={190} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={128} fill="#FFE14D" stroke="#120B1F" strokeWidth={20} strokeLinejoin="round" paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 44px #FF9A1F) drop-shadow(0 10px 0 #000A)' }}>{b}</text>
          {!done && Math.floor(t / 6) % 2 === 0 ? (
            <rect x={(n <= 6 ? a.length * 0.8 * 190 : b.length * 0.8 * 128) / 2 + 12} y={n <= 6 ? -150 : 60} width={14} height={n <= 6 ? 170 : 150} fill="#3AA8FF" />
          ) : null}
        </g>
      ) : (
        <Callout t={t - 73} lines={['ГОТОВО!']} size={250} cy={900} color="#5CFF8A" glow="#18C95A" shake={12} />
      )}
    </Dark>
  );
};

// S19: карточка Костюма, затем СОЗДАТЕЛЬ: ТЫ по центру
export const S19: React.FC<ShotProps> = ({ t, len, f }) => {
  const dim = clamp((t - 120) / 4);
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#050409" />
      <g transform={UP}>
        <P2.S20 t={t} len={len} f={f} />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#05040A" opacity={0.7 * dim} />
      <Callout t={t - 122} lines={['СОЗДАТЕЛЬ:']} size={118} cy={720} color="#FFFFFF" glow="#FF3344" shake={8} />
      <Callout t={t - 126} lines={['ТЫ']} size={420} cy={1010} color="#FF3B4E" glow="#FF1F3A" shake={16} />
    </g>
  );
};
