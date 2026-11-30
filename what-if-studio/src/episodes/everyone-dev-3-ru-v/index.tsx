import React from 'react';
import { defineEpisode, Timeline, Subtitles, SubWord } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as shots from './shots';

// Часть 3 «Костюм»: хук-флэшфорвард (контракт), субтитры в безопасной зоне, акценты по центру, голос v3. Вертикально 9:16.
const Sub: React.FC<{ f: number }> = ({ f }) => <Subtitles f={f} words={words as SubWord[]} />;

export const everyoneDev3RuV = defineEpisode('EveryoneDev3RuV', {
  timeline: timeline as Timeline,
  width: 1080,
  height: 1920,
  overlay: Sub,
  shots: {
    H1: shots.H1, H2: shots.H2, H3: shots.H3, S1: shots.S1, S2: shots.S2, S3: shots.S3, S4: shots.S4, S5: shots.S5, S6: shots.S6,
    S7: shots.S7, S8: shots.S8, S9: shots.S9, S10: shots.S10, S11: shots.S11, S11b: shots.S11b, S12: shots.S12, S12b: shots.S12b,
    S13: shots.S13, S14: shots.S14, S15: shots.S15, S16: shots.S16,
  },
  looks: {},
});
