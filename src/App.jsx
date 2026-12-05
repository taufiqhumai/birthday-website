import { useState } from 'react';
import Decorations from './components/Decorations.jsx';
import Welcome from './pages/Welcome.jsx';
import BirthdayGallery from './pages/BirthdayGallery.jsx';
import MemoryPage from './pages/MemoryPage.jsx';
import FakeEnding from './pages/FakeEnding.jsx';
import FinalVideo from './pages/FinalVideo.jsx';
import { content } from './data/birthdayContent.js';

export default function App() {
  // 0 welcome, 1 gallery, 2..n memories, then fake ending, then video
  const memCount = content.memories.length;
  const fakeIdx = 2 + memCount;
  const videoIdx = fakeIdx + 1;
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, videoIdx));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  // Called directly from the click so the browser allows fullscreen + sound.
  const startFinale = () => {
    document.documentElement.requestFullscreen?.().catch(() => {});
    setStep(videoIdx);
  };

  if (step === videoIdx) return <FinalVideo />;

  let page;
  if (step === 0) page = <Welcome onNext={next} />;
  else if (step === 1) page = <BirthdayGallery onNext={next} />;
  else if (step < fakeIdx) page = <MemoryPage memory={content.memories[step - 2]} index={step - 2} onNext={next} />;
  else page = <FakeEnding onNext={startFinale} />;

  const total = fakeIdx + 1; // chapters before the video
  return (
    <div className="app">
      <Decorations />
      <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i <= step ? 'dot on' : 'dot'} />
        ))}
      </div>
      {step > 0 && (
        <button type="button" className="back" onClick={back} aria-label="Previous page">← Back</button>
      )}
      <main key={step} className="fade">{page}</main>
    </div>
  );
}
