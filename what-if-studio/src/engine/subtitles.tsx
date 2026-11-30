import React from 'react';
import { backOut, clamp } from './anim';
import { FONT } from './fonts';

// Subtitles for a tall frame and "callouts": one big phrase popped dead centre for the line that matters most.

export type SubWord = { w: string; s: number; e: number; p?: string };
const EMPH = /^(никто|костюм|правда|готово|победа|\d[\d  ]*|ни|одного|ноль|игрока|тысяч|миллионов|миллиардов|лет)$/i;

type Chunk = { a: number; b: number; words: { w: string; a: number; b: number }[] };

const buildChunks = (words: SubWord[], fps: number, maxChars: number): Chunk[] => {
  const out: Chunk[] = [];
  let cur: Chunk | null = null;
  let len = 0;
  words.forEach((x) => {
    const a = Math.round(x.s * fps);
    const b = Math.round(x.e * fps);
    const l = x.w.length;
    if (cur && len + 1 + l > maxChars) {
      out.push(cur);
      cur = null;
    }
    if (!cur) {
      cur = { a, b, words: [] };
      len = 0;
    } else len += 1;
    cur.words.push({ w: x.w, a, b });
    cur.b = b;
    len += l;
    if (/[.?!:]/.test(x.p ?? '')) {
      out.push(cur);
      cur = null;
    }
  });
  if (cur) out.push(cur);
  return out;
};

/**
 * Word-by-word subtitles in TikTok's safe zone (clear of the top bar, the right-hand buttons and the caption area):
 * centred, y about 1340 of 1920, at most 860 wide. The word being spoken is yellow and pops; spoken words are white;
 * the key words (numbers, "никто", "костюм"...) are hot orange.
 */
export const Subtitles: React.FC<{ f: number; words: SubWord[]; fps?: number; cy?: number; maxChars?: number; maxW?: number }> = ({
  f, words, fps = 30, cy = 1340, maxChars = 15, maxW = 860,
}) => {
  const chunks = React.useMemo(() => buildChunks(words, fps, maxChars), [words, fps, maxChars]);
  const i = chunks.findIndex((c, k) => f >= c.a - 2 && f < Math.min(c.b + 16, chunks[k + 1] ? chunks[k + 1].a - 2 : 1e9));
  if (i < 0) return null;
  const c = chunks[i];
  const t = f - (c.a - 2);
  const pop = backOut(clamp(t / 6));
  const upper = c.words.map((x) => x.w.toUpperCase());
  const unit = upper.reduce((s, w) => s + w.length * 0.8, 0) + (upper.length - 1) * 0.36;
  const size = Math.min(88, maxW / unit);
  const widths = upper.map((w) => w.length * 0.8 * size);
  const total = widths.reduce((s, w) => s + w, 0) + (upper.length - 1) * 0.36 * size;
  let x = -total / 2;
  return (
    <g transform={`translate(540 ${cy}) scale(${0.78 + 0.22 * pop}) rotate(${(1 - pop) * -2})`} opacity={clamp(t / 3)}>
      {upper.map((w, k) => {
        const word = c.words[k];
        const active = f >= word.a && f < word.b + 3;
        const spoken = f >= word.b + 3;
        const emph = EMPH.test(c.words[k].w);
        const kick = active ? 1 + 0.16 * backOut(clamp((f - word.a) / 5)) : 1;
        const fill = active ? '#FFE14D' : emph ? '#FF7A2F' : spoken ? '#FFFFFF' : '#FFFFFFB0';
        const cx = x + widths[k] / 2;
        x += widths[k] + 0.36 * size;
        return (
          <g key={k} transform={`translate(${cx} 0) scale(${kick})`}>
            <text textAnchor="middle" y={size * 0.34} fontFamily={FONT.title} fontWeight={900} fontSize={size} fill={fill} stroke="#0B0612" strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke" style={{ filter: active ? 'drop-shadow(0 0 18px #FFB800) drop-shadow(0 6px 0 #000A)' : 'drop-shadow(0 6px 0 #000A)' }}>
              {w}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** One big phrase, dead centre, with a pop, a glow and (optionally) a shake: the shot's maximum accent. */
export const Callout: React.FC<{ t: number; lines: string[]; size?: number; cx?: number; cy?: number; color?: string; glow?: string; shake?: number; pulse?: number }> = ({
  t, lines, size = 130, cx = 540, cy = 860, color = '#FFE14D', glow = '#FF9A1F', shake = 0, pulse = 0,
}) => {
  if (t < 0) return null;
  const pop = backOut(clamp(t / 7));
  const sk = shake ? Math.sin(t * 3.1) * shake * (1 - clamp(t / 22)) : 0;
  const beat = 1 + pulse * Math.sin(t / 3);
  return (
    <g transform={`translate(${cx + sk} ${cy}) scale(${pop * beat}) rotate(${(1 - pop) * -6})`}>
      {lines.map((l, i) => (
        <text key={i} y={(i - (lines.length - 1) / 2) * size * 1.04 + size * 0.34} textAnchor="middle" fontFamily={FONT.title} fontWeight={900} fontSize={size} fill={color} stroke="#120B1F" strokeWidth={size * 0.15} strokeLinejoin="round" paintOrder="stroke" style={{ filter: `drop-shadow(0 0 ${size * 0.3}px ${glow}) drop-shadow(0 9px 0 #000A)` }}>
          {l}
        </text>
      ))}
    </g>
  );
};
