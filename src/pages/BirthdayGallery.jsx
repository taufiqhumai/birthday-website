import Polaroid from '../components/Polaroid.jsx';
import NextButton from '../components/NextButton.jsx';
import { content } from '../data/birthdayContent.js';

const layout = [
  { size: 'lg', rotate: -4, tape: 'top' },
  { size: 'sm', rotate: 5, tape: 'left' },
  { size: 'md', rotate: -2, tape: 'right' },
  { size: 'sm', rotate: 3, tape: 'top' },
  { size: 'md', rotate: 4, tape: 'left' },
  { size: 'sm', rotate: -5, tape: 'top' },
  { size: 'lg', rotate: 2, tape: 'right' },
  { size: 'md', rotate: -3, tape: 'top' },
];

export default function BirthdayGallery({ onNext }) {
  const c = content.gallery;
  return (
    <section className="page center">
      <h1 className="enter">{c.heading}</h1>
      <p className="lead enter">{c.subtitle}</p>
      <div className="collage">
        {c.photos.map((p, i) => (
          <Polaroid key={p.image + i} {...p} {...layout[i % layout.length]} delay={150 + i * 90} />
        ))}
      </div>
      {c.message && <p className="hand note">{c.message}</p>}
      <NextButton onClick={onNext}>{c.button}</NextButton>
    </section>
  );
}
