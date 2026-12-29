export default function Button({ text, color = "dark", onClick, type = "button" }) {
  return (
    <button type={type} className={`ui-button button-${color}`} onClick={onClick}>
      {text}
    </button>
  );
}
