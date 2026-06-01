import { useState, useEffect } from 'react';

const PLACEHOLDER = 'https://picsum.photos/seed/madcart-fallback/600/600';

export default function ProductImage({ src, alt, className = '', ...props }) {
  const [url, setUrl] = useState(src || PLACEHOLDER);

  useEffect(() => {
    setUrl(src || PLACEHOLDER);
  }, [src]);

  return (
    <img
      {...props}
      src={url}
      alt={alt}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (url !== PLACEHOLDER) setUrl(PLACEHOLDER);
      }}
    />
  );
}
