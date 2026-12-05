import NextButton from '../components/NextButton.jsx';
import { content } from '../data/birthdayContent.js';

export default function FakeEnding({ onNext }) {
  const c = content.fakeEnding;
  return (
    <section className="page center">
      <div className="paper narrow enter">
        <h1>{c.heading}</h1>
        <p className="lead">{c.text}</p>
        <NextButton onClick={onNext}>{c.button}</NextButton>
      </div>
    </section>
  );
}
