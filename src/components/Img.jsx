import { useState } from 'react';

// Lazy image that quietly disappears if the file is missing,
// so the CSS gradient behind it stays visible as a fallback.
export default function Img({ src, alt = '', width, height, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
