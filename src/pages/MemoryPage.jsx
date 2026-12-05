import Polaroid from '../components/Polaroid.jsx';
import NextButton from '../components/NextButton.jsx';

export default function MemoryPage({ memory, index, onNext }) {
  const rotate = index % 2 === 0 ? -3 : 3;
  return (
    <section className="page memory">
      <div className="memory-photo">
        <Polaroid image={memory.image} caption={memory.caption} size="xl" rotate={rotate} />
      </div>
      <div className="memory-text paper enter" style={{ animationDelay: '250ms' }}>
        <h2>{memory.chapter}</h2>
        {memory.date && <p className="hand date">{memory.date}</p>}
        <p>{memory.text}</p>
        <NextButton onClick={onNext}>{memory.button || 'Next →'}</NextButton>
      </div>
    </section>
  );
}
