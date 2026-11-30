import React from 'react';
import { defineEpisode, Timeline, Subtitles, SubWord } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as shots from './shots';

// Часть 4 «Сестрёнка»: хук (слёзы), пересказ частей 1–3, копия за секунды, выбор, твист с аккаунтами. Вертикально 9:16.
const Sub: React.FC<{ f: number }> = ({ f }) => <Subtitles f={f} words={words as SubWord[]} />;

export const everyoneDev4RuV = defineEpisode('EveryoneDev4RuV', {
  timeline: timeline as Timeline,
  width: 1080,
  height: 1920,
  overlay: Sub,
  shots: {
    H1: shots.H1, H2: shots.H2, R0: shots.R0, R1: shots.R1, R2: shots.R2, R3: shots.R3, S1: shots.S1, S2: shots.S2, S3: shots.S3,
    S4: shots.S4, S5: shots.S5, S6: shots.S6, S7: shots.S7, S8: shots.S8, S9: shots.S9, S10: shots.S10, S11: shots.S11, S12: shots.S12,
    S13: shots.S13, S14: shots.S14, S15: shots.S15, S16: shots.S16, S17: shots.S17,
  },
  looks: {},
});
