import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';
import { STUDIO } from '../studio.config';

// Three faces: a heavy display face for the title card, a mono for on-screen readouts (timers, labels, chips),
// and a handwriting-ish face for chalk and notes. This studio renders Russian text and offline, so all three are
// local system faces with Cyrillic (Inter, DejaVu Sans Mono, DejaVu Sans) instead of the Latin-only Google faces.
// A local title face from studio.config.ts still loads from public/.
if (STUDIO.titleFont) loadFont({ family: STUDIO.titleFont.family, url: staticFile(STUDIO.titleFont.file), weight: STUDIO.titleFont.weight });

export const FONT = {
  title: STUDIO.titleFont ? STUDIO.titleFont.family : 'Inter',
  ui: 'DejaVu Sans Mono',
  hand: 'DejaVu Sans',
};
