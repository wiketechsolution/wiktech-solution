interface SectionPhotoBgProps {
  src: string;
  overlay?: string;
}

export default function SectionPhotoBg({
  src,
  overlay = "from-navy via-navy to-navy",
}: SectionPhotoBgProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
      <div className={`absolute inset-0 bg-gradient-to-b ${overlay}`} />
    </div>
  );
}
