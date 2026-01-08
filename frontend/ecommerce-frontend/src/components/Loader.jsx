import "../css/Loader.css";

export default function Loader({ text }) {
  return (
    <div className="loader-container">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}
