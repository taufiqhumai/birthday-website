import { useState } from 'react';
import { Tape } from './Decorations.jsx';
import { content } from '../data/birthdayContent.js';

export default function Polaroid({ image, caption, size = 'md', rotate = 0, tape = 'top', delay = 0 }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}${content.imageFolder}${image}`;
  return (
    <figure
      className={`polaroid ${size} enter`}
      style={{ '--rot': `${rotate}deg`, animationDelay: `${delay}ms` }}
    >
      <Tape className={tape} />
      <div className="photo">
        {failed ? (
          <div className="placeholder" role="img" aria-label={`Placeholder for ${image}`}>
            <span className="ph-icon">❀</span>
            <span className="ph-name">{image}</span>
          </div>
        ) : (
          <img src={src} alt={caption || ''} onError={() => setFailed(true)} loading="lazy" />
        )}
      </div>
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  );
}
