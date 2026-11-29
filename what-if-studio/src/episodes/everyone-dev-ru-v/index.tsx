import React from 'react';
import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import * as shots from './shots';

// Part 1 of "What if everyone became a Roblox developer with AI?", vertical 9:16 for TikTok / Shorts / Reels.
// Same timeline, voice and sound as the 16:9 cut (everyone-dev-ru); the shots are cropped or redrawn for a tall frame.
export const everyoneDevRuV = defineEpisode('EveryoneDevRuV', {
  timeline: timeline as Timeline,
  width: 1080,
  height: 1920,
  shots: {
    S1: shots.S1, S2: shots.S2, S3: shots.S3, S4: shots.S4, S5: shots.S5, S6: shots.S6, S7: shots.S7, S8: shots.S8,
    S9: shots.S9, S10: shots.S10, S11: shots.S11, S12: shots.S12, S13: shots.S13, S14: shots.S14, S15: shots.S15,
    S16: shots.S16, S17: shots.S17, S18: shots.S18, S19: shots.S19, S20: shots.S20, S21: shots.S21, S22: shots.S22,
  },
  looks: {},
});
