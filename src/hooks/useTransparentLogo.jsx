import { useState, useEffect } from 'react';

/**
 * Processes the logo image to remove its dark background,
 * making it transparent so it blends with any page background.
 */
export function useTransparentLogo(src) {
  const [processedSrc, setProcessedSrc] = useState(null);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Remove dark pixels (background) by making them transparent
      // Keep light pixels (text, icons) as white
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Calculate brightness (0-255)
        const brightness = (r * 0.299 + g * 0.587 + b * 0.114);

        if (brightness < 80) {
          // Dark pixel → fully transparent
          data[i + 3] = 0;
        } else if (brightness < 140) {
          // Mid-tone → partially transparent, boost to white
          const alpha = Math.round(((brightness - 80) / 60) * 255);
          data[i] = 255;
          data[i + 1] = 255;
          data[i + 2] = 255;
          data[i + 3] = alpha;
        } else {
          // Bright pixel → keep as white, full opacity
          data[i] = Math.min(255, r + 40);
          data[i + 1] = Math.min(255, g + 40);
          data[i + 2] = Math.min(255, b + 40);
          data[i + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setProcessedSrc(canvas.toDataURL('image/png'));
    };
    img.src = src;
  }, [src]);

  return processedSrc;
}
