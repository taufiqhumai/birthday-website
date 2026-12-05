import Polaroid from '../components/Polaroid.jsx';
import NextButton from '../components/NextButton.jsx';
import { content } from '../data/birthdayContent.js';

export default function Welcome({ onNext }) {
  const c = content.welcome;
  return (
    <section className="page center">
      <h1 className="enter">{c.heading}</h1>
      <p className="lead enter" style={{ animationDelay: '150ms' }}>{c.subheading}</p>
      <Polaroid image={c.image} caption={c.caption} size="lg" rotate={-3} delay={300} />
      <div className="enter" style={{ animationDelay: '500ms' }}>
        <NextButton onClick={onNext}>{c.button}</NextButton>
      </div>
    </section>
  );
}
