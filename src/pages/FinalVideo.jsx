
import { useState, useRef } from 'react';
import { content } from '../data/birthdayContent.js';

export default function FinalVideo() {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef(null);

  const startVideo = async () => {
    setPlaying(true);

    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      console.log('Fullscreen was not allowed:', error);
    }
  };

  return (
    <div className="video-stage">
      {!playing ? (
        <button
          type="button"
          className="btn primary unmute"
          onClick={startVideo}
        >
          {content.finalVideo.unmuteLabel}
        </button>
      ) : (
        <iframe
          ref={iframeRef}
          src={`https://www.youtube.com/embed/${content.video}?autoplay=1&playsinline=1&rel=0`}
          title="Birthday Surprise"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </div>
  );
}
