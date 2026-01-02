import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="chat-input">
      <textarea
        rows="2"
        placeholder={disabled ? "Generating answer..." : "Ask a question..."}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
      />
      <button onClick={handleSend} disabled={disabled}>
        {disabled ? "Generating..." : "Send"}
      </button>
    </div>
  );
}
