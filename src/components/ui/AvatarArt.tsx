import { useId, useMemo } from "react";
import { generateAvatar } from "../../lib/avatar";

interface AvatarArtProps {
  seed: string;
  size?: number;
  className?: string;
}

export default function AvatarArt({ seed, size = 56, className = "" }: AvatarArtProps) {
  const spec = useMemo(() => generateAvatar(seed), [seed]);
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const clipId = `avatar-clip-${rawId}`;
  const blurId = `avatar-blur-${rawId}`;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`rounded-full ${className}`}
      role="img"
      aria-label={`Abstract avatar for ${seed}`}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
        <filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="100" height="100" fill={spec.background} />
        <g filter={`url(#${blurId})`} transform={`rotate(${spec.rotation} 50 50)`}>
          {spec.blobs.map((b, i) => (
            <circle key={i} cx={b.cx} cy={b.cy} r={b.r} fill={b.color} opacity={b.opacity} />
          ))}
        </g>
        <rect width="100" height="100" fill="black" opacity="0.06" />
      </g>
    </svg>
  );
}
