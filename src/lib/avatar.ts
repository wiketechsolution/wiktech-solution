/* Brand teal/lavender tones only, so generated avatars stay on palette. */
const PALETTE = [
  "#6DB4B8",
  "#5AA3A7",
  "#2F7A7F",
  "#8FCFD2",
  "#A7D6D8",
  "#6B6C9C",
  "#55568A",
  "#9B9CC4",
  "#C3C4DE",
  "#262F4C",
  "#3E4A6B",
];

function hashSeed(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function mulberry32(seed: number) {
  let a = seed;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface AvatarBlob {
  cx: number;
  cy: number;
  r: number;
  color: string;
  opacity: number;
}

export interface AvatarSpec {
  background: string;
  blobs: AvatarBlob[];
  rotation: number;
}

export function generateAvatar(seed: string): AvatarSpec {
  const rand = mulberry32(hashSeed(seed));
  const pick = () => PALETTE[Math.floor(rand() * PALETTE.length)];

  const background = pick();
  const blobCount = 3;
  const blobs: AvatarBlob[] = Array.from({ length: blobCount }, () => ({
    cx: 20 + rand() * 60,
    cy: 20 + rand() * 60,
    r: 26 + rand() * 22,
    color: pick(),
    opacity: 0.65 + rand() * 0.3,
  }));

  return { background, blobs, rotation: Math.floor(rand() * 360) };
}
