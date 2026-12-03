import { useState } from 'react';

const FALLBACK_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
      <rect width="600" height="800" fill="#1E1E1E"/>
      <rect x="24" y="24" width="552" height="752" fill="none" stroke="#C6A253" stroke-width="1.5" opacity="0.5"/>
      <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#C6A253" font-family="Georgia, serif" font-size="28" letter-spacing="4">DESIGNED SUITS</text>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FAF7F2" font-family="sans-serif" font-size="13" letter-spacing="3" opacity="0.7">BOUTIQUE ATELIER</text>
    </svg>`
  );

export default function SafeImage({ src, alt, className = '', ...props }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_SVG);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (imgSrc !== FALLBACK_SVG) {
          setImgSrc(FALLBACK_SVG);
        }
      }}
      {...props}
    />
  );
}
