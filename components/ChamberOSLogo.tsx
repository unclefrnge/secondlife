const dimensions = {
  mark: [3540, 1856],
  stacked: [2679, 2003],
  horizontal: [3626, 611],
  wordmark: [2604, 598]
} as const;

type Props = {
  variant: keyof typeof dimensions;
  width: number;
  decorative?: boolean;
  className?: string;
};

export function ChamberOSLogo({ variant, width, decorative, className = '' }: Props) {
  const [w, h] = dimensions[variant];
  const mask = `url("/brand/chamberos/${variant}.svg") center / contain no-repeat`;
  return <span className={`block bg-[var(--paper)] forced-colors:bg-[CanvasText] [forced-color-adjust:none] ${className}`}
    role={decorative ? undefined : 'img'} aria-hidden={decorative} aria-label={decorative ? undefined : 'ChamberOS'}
    style={{ width, aspectRatio: `${w}/${h}`, WebkitMask: mask, mask }} />;
}
