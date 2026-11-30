import React from 'react';
import { defineEpisode, Timeline, Subtitles, SubWord } from '../../engine';
import timeline from './timeline.json';
import words from './words.json';
import * as shots from './shots';
import * as V from '../everyone-dev-ru-v/shots';

// Часть 1, версия 2: хук, субтитры в безопасной зоне, акценты по центру, голос v3.
const Sub: React.FC<{ f: number }> = ({ f }) => <Subtitles f={f} words={words as SubWord[]} />;

export const everyoneDev1bRuV = defineEpisode('EveryoneDev1bRuV', {
  timeline: timeline as Timeline,
  width: 1080,
  height: 1920,
  overlay: Sub,
  shots: {
    H1: shots.H1, H2: shots.H2, S1: V.S1, S2: V.S2, S3: shots.S3, S4: shots.S4, S5: V.S5, S6: V.S6, S7: V.S7, S8: V.S8,
    S9: V.S9, S10: V.petShot(19), S11: V.S11, S12: V.recipeShot(40), S13: V.S13, S14: shots.S14, S15: shots.S15,
    S16: V.S18, S17: V.S19, S18: V.S20, S19: shots.S19, S20: shots.S20,
  },
  looks: {},
});
