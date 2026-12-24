import { useState } from 'react';
import type { ProfileImage } from '@/data/solutionProfiles';

export function SolutionGallery({ images }: { images: ProfileImage[] }) {
  const [active, setActive] = useState(0);
  if (images.length === 0) return null;
  const current = images[Math.min(active, images.length - 1)];

  return (
    <figure className="rk-gallery">
      <div className="rk-gallery-stage">
        <img src={current.src} alt={current.alt} />
      </div>
      <figcaption>{current.caption}</figcaption>
      {images.length > 1 && (
        <div className="rk-gallery-thumbs">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Ver imagen ${i + 1} de ${images.length}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <img src={image.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
