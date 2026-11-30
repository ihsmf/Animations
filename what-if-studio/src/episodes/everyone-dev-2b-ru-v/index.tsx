import React from 'react';
import { defineEpisode, Timeline, Subtitles, SubWord } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as shots from './shots';
import * as P2 from '../everyone-dev-2-ru-v/shots';

// Часть 2, версия 2: хук-флэшфорвард, субтитры в безопасной зоне, акценты по центру, голос v3.
const Sub: React.FC<{ f: number }> = ({ f }) => <Subtitles f={f} words={words as SubWord[]} />;

export const everyoneDev2bRuV = defineEpisode('EveryoneDev2bRuV', {
  timeline: timeline as Timeline,
  width: 1080,
  height: 1920,
  overlay: Sub,
  shots: {
    H1: shots.H1, H1b: shots.H1b, H2: shots.H2, H3: shots.H3, S1: shots.S1, S2: P2.S2, S3: P2.S3, S4: P2.S4, S5: P2.S5, S6: P2.S6,
    S7: P2.S7, S8: P2.S8, S9: P2.S9, S10: shots.S10, S11: P2.S11, S12: P2.S12, S13: P2.S13, S14: P2.S14, S15: P2.S16,
    S16: P2.S17, S17: P2.S18, S18: P2.S19, S19: shots.S19, S20: P2.S21,
  },
  looks: {},
});
