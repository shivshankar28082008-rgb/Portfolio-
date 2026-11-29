export type IntroActId =
  | 'ignition'
  | 'identity'
  | 'montage'
  | 'originals'
  | 'finale'
  | 'reveal';

export interface IntroSequenceAct {
  id: IntroActId;
  label: string;
  startMs: number;
  endMs: number;
}

export const INTRO_SEQUENCE_DURATION_MS = 15000;

export const INTRO_SEQUENCE_ACTS: readonly IntroSequenceAct[] = [
  {
    id: 'ignition',
    label: 'ACT I · IGNITION',
    startMs: 0,
    endMs: 2400,
  },
  {
    id: 'identity',
    label: 'ACT II · CEO & LPU CSE',
    startMs: 2400,
    endMs: 5400,
  },
  {
    id: 'montage',
    label: 'ACT III · THE VISIONARY',
    startMs: 5400,
    endMs: 9800,
  },
  {
    id: 'originals',
    label: 'ACT IV · VERIFIED ORIGINALS',
    startMs: 9800,
    endMs: 11800,
  },
  {
    id: 'finale',
    label: 'ACT V · TANNU KUMARI',
    startMs: 11800,
    endMs: 13800,
  },
  {
    id: 'reveal',
    label: 'ACT VI · GRAND ENTRY',
    startMs: 13800,
    endMs: 15000,
  },
] as const;

export function getIntroActAtTime(elapsedMs: number): {
  act: IntroSequenceAct;
  actProgress: number;
  totalProgress: number;
} {
  const clamped = Math.max(0, Math.min(elapsedMs, INTRO_SEQUENCE_DURATION_MS));
  const totalProgress = clamped / INTRO_SEQUENCE_DURATION_MS;

  const found =
    INTRO_SEQUENCE_ACTS.find((a) => clamped >= a.startMs && clamped < a.endMs) ??
    INTRO_SEQUENCE_ACTS[INTRO_SEQUENCE_ACTS.length - 1];

  const span = Math.max(1, found.endMs - found.startMs);
  const actProgress = Math.max(0, Math.min(1, (clamped - found.startMs) / span));

  return { act: found, actProgress, totalProgress };
}

export function getMontagePortraitIndex(elapsedMs: number, portraitCount: number): number {
  if (portraitCount <= 1) return 0;
  const montageAct = INTRO_SEQUENCE_ACTS.find((a) => a.id === 'montage');
  if (!montageAct) return 0;
  const relative = Math.max(0, elapsedMs - montageAct.startMs);
  const span = Math.max(1, montageAct.endMs - montageAct.startMs);
  const slice = span / portraitCount;
  return Math.min(portraitCount - 1, Math.floor(relative / slice));
}

export function formatCinemaTimecode(
  elapsedMs: number,
  totalMs: number = INTRO_SEQUENCE_DURATION_MS
): string {
  const clamped = Math.max(0, Math.min(elapsedMs, totalMs));
  const currentSec = Math.min(Math.floor(clamped / 1000), Math.ceil(totalMs / 1000));
  const totalSec = Math.round(totalMs / 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(currentSec)} / 00:${pad(totalSec)}`;
}

/**
 * Synthesizes a dramatic 15-second cinema trailer audio cue ("Ta-Dum" sub-bass boom +
 * rising harmonic brass swell + 4-portrait montage pulses + finale slam + curtain split hit)
 * using native Web Audio API. Safely no-ops if AudioContext is unavailable.
 */
export function playCinemaEntrySoundtrack(): () => void {
  if (typeof window === 'undefined') return () => {};
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return () => {};

  let ctx: AudioContext | null = null;
  try {
    ctx = new AudioCtx();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.32, now);
    master.gain.setValueAtTime(0.32, now + 14.1);
    master.gain.exponentialRampToValueAtTime(0.001, now + 15.1);
    master.connect(ctx.destination);

    const triggerBoom = (
      startOffset: number,
      startFreq: number,
      endFreq: number,
      dur: number,
      vol: number
    ) => {
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now + startOffset);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOffset + dur);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.028);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.05);
    };

    // Act I: Iconic double-hit "TA-DUM" opening ignition (0.04s & 0.42s)
    triggerBoom(0.04, 130, 38, 0.55, 0.88);
    triggerBoom(0.42, 168, 30, 1.4, 1.0);

    // Sustained warm cinematic brass chord swell spanning Act II through Act VI (2.2s -> 14.8s)
    const chordFreqs = [110, 164.81, 220, 329.63];
    for (const freq of chordFreqs) {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + 2.1);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, now + 2.1);
      filter.frequency.exponentialRampToValueAtTime(980, now + 9.6);
      filter.frequency.exponentialRampToValueAtTime(1650, now + 12.2);
      filter.frequency.exponentialRampToValueAtTime(380, now + 14.8);
      gain.gain.setValueAtTime(0.001, now + 2.1);
      gain.gain.linearRampToValueAtTime(0.075, now + 4.4);
      gain.gain.linearRampToValueAtTime(0.11, now + 9.8);
      gain.gain.linearRampToValueAtTime(0.15, now + 12.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 14.9);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now + 2.1);
      osc.stop(now + 15.0);
    }

    // Act II: Identity slam beats (2.42s, 3.42s, 4.42s)
    triggerBoom(2.42, 120, 42, 0.42, 0.55);
    triggerBoom(3.42, 128, 42, 0.42, 0.58);
    triggerBoom(4.42, 136, 40, 0.45, 0.62);

    // Act III: 4-Portrait Montage cinematic pulse hits (5.42s, 6.52s, 7.62s, 8.72s)
    triggerBoom(5.42, 114, 44, 0.42, 0.52);
    triggerBoom(6.52, 122, 44, 0.42, 0.55);
    triggerBoom(7.62, 130, 42, 0.44, 0.58);
    triggerBoom(8.72, 142, 40, 0.48, 0.64);

    // Act IV: Verified Originals impact beat (9.82s)
    triggerBoom(9.82, 152, 38, 0.6, 0.72);

    // Act V: Grand Finale Title Slam (11.82s)
    triggerBoom(11.82, 190, 28, 1.5, 1.0);

    // Act VI: Curtain Split & HeroEntryTransition Impact Boom (13.82s)
    triggerBoom(13.82, 165, 26, 1.1, 0.96);
  } catch {
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  }

  return () => {
    if (ctx && ctx.state !== 'closed') {
      ctx.close().catch(() => {});
    }
  };
}
