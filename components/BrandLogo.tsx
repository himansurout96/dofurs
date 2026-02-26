import Image from 'next/image';

type BrandLogoProps = {
  className?: string;
  compact?: boolean;
};

export default function BrandLogo({ className = '', compact = false }: BrandLogoProps) {
  return (
    <Image
      src="/dofurs-wordmark.svg"
      alt="dofurs logo"
      width={compact ? 210 : 360}
      height={compact ? 64 : 110}
      className={className}
      priority={compact}
    />
  );
}
