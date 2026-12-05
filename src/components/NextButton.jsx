export default function NextButton({ children, onClick, variant = 'primary' }) {
  return (
    <button type="button" className={`btn ${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}
