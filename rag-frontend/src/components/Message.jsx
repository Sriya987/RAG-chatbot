export default function Message({ role, text }) {
  return (
    <div className={`message ${role}`}>
      <strong>{role === "user" ? "You" : "Bot"}:</strong> {text}
    </div>
  );
}
