import React from 'react';
import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import * as shots from './shots';

// Part 1 of "What if everyone became a Roblox developer with AI?": The Prompt.
export const everyoneDevRu = defineEpisode('EveryoneDevRu', {
  timeline: timeline as Timeline,
  shots: {
    S1: shots.S1, S2: shots.S2, S3: shots.S3, S4: shots.S4, S5: shots.S5, S6: shots.S6, S7: shots.S7, S8: shots.S8,
    S9: shots.S9, S10: shots.S10, S11: shots.S11, S12: shots.S12, S13: shots.S13, S14: shots.S14, S15: shots.S15,
    S16: shots.S16, S17: shots.S17, S18: shots.S18, S19: shots.S19, S20: shots.S20, S21: shots.S21, S22: shots.S22,
  },
  looks: {},
});
