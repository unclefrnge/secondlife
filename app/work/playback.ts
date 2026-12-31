export type PlaybackControls = {
  position?: () => number;
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  volume?: (fraction: number) => void;
};
export type PlayerEvents = {
  onReady?: () => void;
  onNeedsGesture?: () => void;
  onWaiting?: () => void;
  onControls: (controls: PlaybackControls | null) => void;
  onPlaying: (playing: boolean) => void;
  onProgress: (seconds: number, duration: number) => void;
  onEnd: () => void;
  onError: () => void;
};

export type PlaybackPhase = 'idle' | 'starting' | 'playing' | 'buffering' | 'paused' | 'gesture' | 'failed' | 'ended' | 'native';

type ActionKind = 'play' | 'pause' | 'cancel' | 'retry' | 'replay' | 'open';
type ActionIcon = 'play' | 'pause' | 'cancel' | 'retry' | 'controls';

export function playbackAction(phase: PlaybackPhase, available: boolean, native: boolean): {
  kind: ActionKind; label: string; icon: ActionIcon; enabled: boolean; busy: boolean;
} {
  const busy = phase === 'starting' || phase === 'buffering';
  if (phase === 'failed') return { kind: 'retry', label: 'Retry', icon: 'retry', enabled: available, busy };
  if (native || phase === 'native') return { kind: 'open', label: 'Open player for', icon: 'controls', enabled: available, busy: false };
  if (phase === 'starting') return { kind: 'cancel', label: 'Cancel start of', icon: 'cancel', enabled: available, busy };
  if (phase === 'playing' || phase === 'buffering') return { kind: 'pause', label: 'Pause', icon: 'pause', enabled: available, busy };
  if (phase === 'ended') return { kind: 'replay', label: 'Replay', icon: 'retry', enabled: available, busy };
  return { kind: 'play', label: 'Play', icon: 'play', enabled: available, busy };
}
