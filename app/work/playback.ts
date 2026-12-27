export type PlaybackControls = {
  position?: () => number;
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  volume: (fraction: number) => void;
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
