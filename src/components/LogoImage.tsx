// components/LogoImage.tsx
import { useState } from 'react';

const FALLBACK_LOGO =
  'https://i.pinimg.com/736x/3e/b1/4b/3eb14b900d9056c11ff8d953de469782.jpg';

type LogoImageProps = Readonly<{
  logo?: string;
  name?: string;
  size?: number;
}>;

export function LogoImage({
  logo,
  name,
  size = 40,
}: LogoImageProps) {
  const [imgError, setImgError] = useState(false);

  // No logo at all → fallback image
  if (!logo) {
    return (
      <img
        src={FALLBACK_LOGO}
        alt={name}
        width={size}
        height={size}
        className="rounded object-contain"
      />
    );
  }

  // Image URL
  if (logo.startsWith('http')) {
    return (
      <img
        src={imgError ? FALLBACK_LOGO : logo}
        alt={name}
        width={size}
        height={size}
        onError={() => setImgError(true)}
        className="rounded object-contain"
      />
    );
  }

  // Emoji (or text)
  return (
    <div
      className="flex items-center justify-center rounded"
      style={{ width: size, height: size }}
    >
      <span className="text-xl">{logo}</span>
    </div>
  );
}