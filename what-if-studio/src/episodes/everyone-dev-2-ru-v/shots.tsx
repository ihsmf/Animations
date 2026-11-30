import React from 'react';
import { kf, clamp, easeOut, backOut, rnd, Schematic, SCH, Arrow, SchLabel, CountUp, Hero, HEAD, basePose, LOOKS, FONT, ShotProps } from '../../engine';
import * as B from '../everyone-dev-ru/shots';
import { UI, RAINBOW, Mini } from '../everyone-dev-ru/shots';
import { StudioV, Crop, Pill, wrap, camV, Dark } from '../everyone-dev-ru-v/shots';

// "Что, если все станут разработчиками Roblox с ИИ?" Часть 2 из 5: Золотая лихорадка. Вертикально, 1080 x 1920.
const F = FONT.ui;
const ru = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');

const CookieIcon: React.FC<{ x: number; y: number; r: number; bite?: boolean }> = ({ x, y, r, bite }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#B7733A" stroke="#6A3E18" strokeWidth={r * 0.07} />
    {[[-0.35, -0.3], [0.3, -0.35], [0.05, 0.1], [-0.3, 0.35], [0.4, 0.3]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.11} fill="#4A2A12" />)}
    {bite ? <circle cx={r * 0.85} cy={-r * 0.5} r={r * 0.4} fill="#000" opacity={0} /> : null}
  </g>
);

// ---------- the front page: clones, two columns ----------
const CLONES = [
  ['Укради печеньку', '3,1 млн'], ['Укради печеньку 2', '2,4 млн'], ['Вырасти печеньку', '1,9 млн'], ['Укради вырощенную', '1,2 млн'],
  ['Печенька Тайкун', '880 тыс.'], ['Укради печеньку 3', '760 тыс.'], ['Вырасти печеньку 2', '640 тыс.'], ['Печенька Обби', '510 тыс.'],
  ['Укради печеньку 4', '400 тыс.'], ['Вырасти печеньку 3', '330 тыс.'],
];
const FrontPage: React.FC<{ t: number; shift?: number; headline: string }> = ({ t, shift = 0, headline }) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#1B1D23" />
    {CLONES.concat(CLONES).map(([name, pl], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const a = shift ? 1 : clamp((t - 6 - i * 2) / 6);
      const y = 330 + row * 305 - shift;
      return (
        <g key={i} transform={`translate(${36 + col * 516} ${y - (1 - a) * 40}) scale(1.22)`} opacity={a}>
          <rect x={0} y={0} width={380} height={225} rx={16} fill={RAINBOW[(i * 5 + 1) % 6]} />
          <rect x={0} y={0} width={380} height={225} rx={16} fill="#000" opacity={0.28} />
          <CookieIcon x={190} y={78} r={52} />
          <rect x={0} y={150} width={380} height={75} rx={16} fill="#0B0A10" opacity={0.78} />
          <text x={18} y={186} fontFamily={FONT.title} fontWeight={800} fontSize={25} fill="#fff">{name}</text>
          <text x={18} y={212} fontFamily={F} fontSize={20} fill={UI.dim}>{`● ${pl} играют`}</text>
        </g>
      );
    })}
    <rect x={0} y={0} width={1080} height={300} fill="#24262C" />
    <text x={40} y={110} fontFamily={F} fontSize={58} fill="#fff">Рекомендации</text>
    <text x={40} y={190} fontFamily={F} fontSize={40} fill={UI.blue}>Новое</text>
    <text x={540} y={268} textAnchor="middle" fontFamily={F} fontSize={48} fill={UI.orange}>{headline}</text>
  </g>
);
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camV(540, kf(t, [[0, 900], [len, 1000]]), kf(t, [[0, 1.0], [len, 1.06]]))}>
    <FrontPage t={t} headline={`за сутки: ${ru(40 + 272 * easeOut(clamp(t / 50)))} игр`} />
  </g>
);
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const n = 20000 * easeOut(clamp(t / 50));
  return (
    <g>
      <FrontPage t={t} shift={t * 60} headline="" />
      <rect x={0} y={560} width={1080} height={640} fill="#05040A" opacity={0.72} />
      <text x={540} y={860} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={190} fill={UI.orange} stroke="#1A1230" strokeWidth={14} paintOrder="stroke">{`+${ru(n)}`}</text>
      <text x={540} y={970} textAnchor="middle" fontFamily={F} fontSize={52} fill="#fff" letterSpacing={2}>новых игр за ночь</text>
    </g>
  );
};
export const S4: React.FC<ShotProps> = ({ t }) => (
  <g transform={camV(540, 960, 1 + t * 0.004)}>
    <rect x={-100} y={-100} width={1280} height={2120} fill="#1B1D23" />
    {Array.from({ length: 36 }).map((_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      return (
        <g key={i} transform={`translate(${30 + col * 345} ${60 + row * 160}) scale(0.9)`} opacity={clamp((t - i * 0.4) / 3)}>
          <rect width={350} height={170} rx={14} fill="#E8554E" />
          <rect width={350} height={170} rx={14} fill="#000" opacity={0.28} />
          <CookieIcon x={175} y={72} r={42} />
          <rect y={118} width={350} height={52} rx={14} fill="#0B0A10" opacity={0.78} />
          <text x={14} y={152} fontFamily={FONT.title} fontWeight={800} fontSize={22} fill="#fff">Укради печеньку</text>
        </g>
      );
    })}
  </g>
);

// ---------- three game cards: steal, grow, steal the grown ----------
const GameCard: React.FC<{ t: number; v: 0 | 1 | 2; title: string[] }> = ({ t, v, title }) => {
  const bg = ['#E8554E', '#3FA862', '#8A5BD6'][v];
  const pop = backOut(clamp(t / 8));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0F0E15" />
      <rect x={0} y={0} width={1080} height={1920} fill={bg} opacity={0.35} />
      <g transform={`translate(540 960) scale(${pop})`}>
        <rect x={-440} y={-720} width={880} height={1440} rx={56} fill={bg} />
        <rect x={-440} y={-720} width={880} height={1440} rx={56} fill="#000" opacity={0.22} />
        <rect x={-420} y={-700} width={840} height={800} rx={40} fill="#FFE9C0" opacity={0.28} />
        {v === 0 ? (
          <g>
            <CookieIcon x={-40} y={-300} r={230} />
            <g transform={`translate(${220 - 80 * easeOut(clamp((t - 4) / 10))} -380)`}>
              <path d="M 260 -220 L 80 -20" stroke="#2E2B3D" strokeWidth={90} strokeLinecap="round" />
              <ellipse cx={30} cy={20} rx={100} ry={74} fill="#F1D3B0" stroke="#121019" strokeWidth={8} />
            </g>
          </g>
        ) : v === 1 ? (
          <g>
            <ellipse cx={0} cy={-90} rx={360} ry={90} fill="#5A3A1A" />
            <path d="M 0 -120 Q -10 -260 0 -330" stroke="#4CAF6A" strokeWidth={26} fill="none" strokeLinecap="round" />
            <path d="M 0 -240 Q -150 -300 -190 -230 Q -90 -200 0 -240 Z" fill="#4CAF6A" />
            <path d="M 0 -280 Q 140 -330 190 -250 Q 90 -230 0 -280 Z" fill="#4CAF6A" />
            <CookieIcon x={0} y={-440 + 200 * (1 - easeOut(clamp((t - 4) / 16)))} r={150 * easeOut(clamp((t - 4) / 16))} />
          </g>
        ) : (
          <g>
            <ellipse cx={0} cy={-90} rx={360} ry={90} fill="#5A3A1A" />
            <CookieIcon x={-120} y={-300} r={170} />
            <g transform="translate(180 -260)">
              <path d="M -90 100 Q -150 -60 0 -150 Q 150 -60 90 100 Z" fill="#8A6A3A" stroke="#4A361A" strokeWidth={8} />
              <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={110} fill="#F2C94C">$</text>
            </g>
          </g>
        )}
        {title.map((l, i) => (
          <text key={i} x={0} y={210 + i * 100} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={88} fill="#fff" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">{l}</text>
        ))}
        <text x={0} y={470} textAnchor="middle" fontFamily={F} fontSize={48} fill="#FFE9C0">{`● ${['3,1', '1,9', '1,2'][v]} млн играют`}</text>
        <rect x={-260} y={540} width={520} height={120} rx={36} fill="#4CAF6A" stroke="#fff" strokeWidth={7} />
        <text x={30} y={620} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={60} fill="#fff">ИГРАТЬ</text>
        <path d="M -190 575 L -190 625 L -140 600 Z" fill="#fff" />
      </g>
    </g>
  );
};
export const S5: React.FC<ShotProps> = ({ t }) => <GameCard t={t} v={0} title={['Укради', 'печеньку']} />;
export const S6: React.FC<ShotProps> = ({ t }) => <GameCard t={t} v={1} title={['Вырасти', 'печеньку']} />;
export const S7: React.FC<ShotProps> = ({ t }) => <GameCard t={t} v={2} title={['Укради', 'вырощенную']} />;

// ---------- walls of games: 100 000, 100, 1 000 ----------
const Wall: React.FC<{ t: number; cols: number; rows: number; x0: number; y0: number; w: number; h: number; fill: number; label: string; sub: string; labelY: number; size: number }> = ({
  t, cols, rows, x0, y0, w, h, fill, label, sub, labelY, size,
}) => {
  const n = cols * rows * easeOut(clamp(fill));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#0F0E15" />
      {Array.from({ length: cols * rows }).map((_, i) => {
        if (i > n) return null;
        const c = i % cols;
        const r = Math.floor(i / cols);
        return <rect key={i} x={x0 + c * w} y={y0 + r * h} width={w - 3} height={h - 3} rx={Math.min(w, h) * 0.12} fill={RAINBOW[(i * 7 + r) % 6]} opacity={0.88} />;
      })}
      <rect x={0} y={labelY - size - 30} width={1080} height={size + 150} fill="#05040A" opacity={0.78} />
      <text x={540} y={labelY} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={size} fill={UI.orange} stroke="#1A1230" strokeWidth={size * 0.07} paintOrder="stroke">{label}</text>
      <text x={540} y={labelY + 80} textAnchor="middle" fontFamily={F} fontSize={46} fill="#fff" letterSpacing={2}>{sub}</text>
    </g>
  );
};
export const S8: React.FC<ShotProps> = ({ t }) => (
  <Wall t={t} cols={24} rows={36} x0={36} y0={40} w={42} h={52} fill={t / 50} label={ru(100000 * easeOut(clamp(t / 50)))} sub="таких игр к обеду" labelY={1010} size={170} />
);
export const S11: React.FC<ShotProps> = ({ t }) => (
  <Wall t={t} cols={10} rows={10} x0={40} y0={430} w={100} h={100} fill={t / 30} label={ru(Math.min(100, 100 * t / 30))} sub="игр. Готово." labelY={290} size={200} />
);
export const S12: React.FC<ShotProps> = ({ t }) => (
  <Wall t={t} cols={25} rows={40} x0={40} y0={380} w={40} h={38} fill={t / 28} label={ru(Math.min(1000, 1000 * t / 28))} sub="игр. Готово." labelY={250} size={200} />
);

// ---------- Studio: «сделай десять игр» ----------
const P2 = 'сделай десять игр';
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const n = clamp(Math.floor((t - 36) / 2.1), 0, P2.length);
  const sent = t >= 74;
  return (
    <Dark>
      <g transform={camV(540, kf(t, [[0, 1180], [len, 1120]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
        <StudioV t={t + 12} id="p2s" built={0} typed={P2.slice(0, n)} sent={sent} prompt={P2} reply={clamp((t - 82) / 8)} lines={['Готово! 10 игр.', 'Скопировал хит.', 'Не за что.']} />
      </g>
    </Dark>
  );
};

// ---------- the first money ----------
export const S13: React.FC<ShotProps> = ({ t }) => {
  const bal = 30000 * easeOut(clamp(t / 40));
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#101218" />
      <rect x={0} y={0} width={1080} height={200} fill={UI.panel} />
      <text x={40} y={125} fontFamily={F} fontSize={54} fill="#fff">Вывод средств</text>
      <Pill text="СРЕДА 09:12" t={t} y={260} w={560} />
      <g transform="translate(60 440)">
        <rect width={960} height={560} rx={48} fill={UI.panel2} />
        <text x={60} y={110} fontFamily={F} fontSize={40} fill={UI.dim}>Заработано в играх</text>
        <text x={60} y={300} fontFamily={FONT.title} fontWeight={900} fontSize={150} fill={UI.orange}>{ru(bal)}</text>
        <text x={60} y={400} fontFamily={F} fontSize={56} fill="#fff">робуксов</text>
        <rect x={60} y={450} width={840} height={26} rx={13} fill="#ffffff" opacity={0.14} />
        <rect x={60} y={450} width={840 * clamp(bal / 30000)} height={26} rx={13} fill={UI.green} />
      </g>
      {Array.from({ length: 10 }).map((_, i) => {
        const p = ((t * 1.6 + i * 9) % 50) / 50;
        return (
          <g key={i} transform={`translate(${130 + i * 90} ${1450 - p * 360})`} opacity={1 - p}>
            <circle r={26} fill="#F2C94C" stroke="#A8801A" strokeWidth={5} />
            <text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={30} fill="#A8801A">R</text>
          </g>
        );
      })}
      <g opacity={clamp((t - 34) / 8)} transform="translate(60 1180)">
        <rect width={960} height={150} rx={40} fill={UI.green} />
        <text x={480} y={100} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={64} fill="#0B2A17">ВЫВЕСТИ</text>
      </g>
    </g>
  );
};

// ---------- the math: 30 000 R$ x 0.0038 = $114 ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Crop fx={960}>
    <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.05]])}) translate(-960 -540)`}>
      <Schematic t={t} id="p2m" />
      <SchLabel x={960} y={150} t={t - 2} text="ЗАРАБОТАНО" size={34} color={SCH.dim} />
      <CountUp x={960} y={280} t={t - 8} to={30000} dur={24} size={92} format={(v) => `${ru(v)} R$`} />
      <SchLabel x={960} y={400} t={t - 46} text="× 0,0038 $" size={56} />
      <SchLabel x={960} y={452} t={t - 48} text="курс вывода за 1 робукс" size={24} color={SCH.dim} />
      <Arrow x0={960} y0={500} x1={960} y1={600} t={t - 50} />
      <CountUp x={960} y={780} t={t - 52} to={114} dur={26} size={190} format={(v) => `$ ${ru(v)}`} />
      <SchLabel x={960} y={860} t={t - 60} text="ДОЛЛАРОВ" size={38} color={SCH.dim} />
      {t > 100 ? <path d="M 770 965 L 805 1000 L 865 930" stroke={SCH.live} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <SchLabel x={890} y={990} t={t - 102} text="ЭТО ПРАВДА" size={36} color={SCH.live} anchor="start" />
    </g>
  </Crop>
);

// ---------- cropped 16:9 shots ----------
export const S1 = wrap(B.S1, 900, ({ t }) => <Pill text="ВТОРНИК 08:01" t={t} y={140} w={620} />);
export const S9 = wrap(B.S15, 1060);
export const S15 = wrap(B.S17, 800);
export const S16 = wrap(B.S7, 820);
export const S17 = wrap(B.S9, 780);
export const S18 = wrap(B.S11, 1040, ({ t }) => (
  <g opacity={Math.floor(t / 7) % 2 === 0 ? 1 : 0.15} transform="translate(540 330)">
    <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={110} fill="#fff" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">ТУК-ТУК!</text>
  </g>
));
export const S19 = wrap(B.S1, 900, ({ t }) => <Pill text="ПРОФИЛЬ КОСТЮМА" dot={UI.red} t={t} y={140} w={700} />);

// ---------- the card: Костюм, 0 games, 1 follower, creator: you ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const row = (at: number) => clamp((t - at) / 6);
  const T = (x: number, y: number, s: number, c: string, txt: string, a: 'start' | 'middle' = 'middle') => (
    <text x={x} y={y} fontFamily={F} fontSize={s} fill={c} textAnchor={a}>{txt}</text>
  );
  const glow = row(116);
  return (
    <Crop fx={960}>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <g transform={`translate(960 540) scale(${kf(t, [[0, 1.0], [len, 1.06]])}) translate(-960 -540)`}>
        <rect x={660} y={50} width={600} height={980} rx={34} fill={UI.panel} stroke={glow > 0 ? UI.red : UI.line} strokeWidth={glow > 0 ? 8 : 4} />
        <clipPath id="p2clip"><rect x={800} y={100} width={320} height={320} rx={24} /></clipPath>
        <rect x={800} y={100} width={320} height={320} rx={24} fill="#15161A" />
        <g clipPath="url(#p2clip)">
          <Hero look={LOOKS.suit} pose={{ ...basePose, x: 960, y: 220 - HEAD.y * 2.5, scale: 2.5, yaw: 0.1, look: kf(t, [[0, 0.8], [len, -0.8]]), expr: 'neutral', armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } }} rimId="rimR" shadow={0} />
        </g>
        <g opacity={row(4)}>
          {T(930, 520, 62, '#fff', 'Костюм')}
          <circle cx={1150} cy={500} r={19} fill={UI.blue} />
          <path d="M 1141 500 L 1148 507 L 1160 493" stroke="#fff" strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {T(960, 565, 26, UI.dim, '@kostyum')}
        </g>
        <g opacity={row(14)}>{T(960, 640, 40, UI.orange, 'Уровень 1')}</g>
        <g opacity={row(22)}>{T(960, 730, 44, UI.text, 'Игр: 0')}</g>
        <g opacity={row(54)}>{T(960, 800, 44, UI.text, 'Подписчиков: 1')}</g>
        <g opacity={row(116)} transform={`translate(960 ${920 - 4 * Math.sin(t)}) scale(${0.8 + 0.2 * backOut(clamp((t - 116) / 8))})`}>
          <text textAnchor="middle" fontFamily={F} fontSize={44} fill={UI.red}>{'Создатель: ты'}</text>
        </g>
        <g opacity={row(10)}>
          <circle cx={830} cy={1000} r={10} fill={UI.green} opacity={0.5 + 0.5 * Math.sin(t / 3)} />
          {T(868, 1010, 30, UI.green, 'наблюдает', 'start')}
        </g>
      </g>
    </Crop>
  );
};

export const S21: React.FC<ShotProps> = ({ t }) => {
  const a = backOut(clamp(t / 8));
  const b = backOut(clamp((t - 10) / 8));
  return (
    <Crop fx={960}>
      <rect x={0} y={0} width={1920} height={1080} fill="#050409" />
      <circle cx={960} cy={520} r={620} fill="url(#g3red)" opacity={0.3 * clamp(t / 20)} style={{ mixBlendMode: 'screen' }} />
      <g transform={`translate(960 400) scale(${a})`}>
        <text textAnchor="middle" fontFamily={F} fontSize={46} fill="#FFE9C0" letterSpacing={8}>СОЗДАТЕЛЬ:</text>
      </g>
      <g transform={`translate(960 640) scale(${b * (1 + 0.012 * Math.sin(t / 3))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={230} fill="#fff" stroke="#A8323E" strokeWidth={9} paintOrder="stroke" style={{ filter: 'drop-shadow(0 0 30px #FF3344)' }}>ТЫ?</text>
      </g>
      <g opacity={clamp((t - 30) / 10)}>
        <rect x={750} y={840} width={420} height={64} rx={32} fill="#0B0A10" opacity={0.7} />
        <text x={960} y={884} textAnchor="middle" fontFamily={F} fontSize={30} fill={UI.text} letterSpacing={5}>ЧАСТЬ 2 ИЗ 5</text>
      </g>
    </Crop>
  );
};
