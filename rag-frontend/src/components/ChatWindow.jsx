// import Message from "./Message";

// export default function ChatWindow({ messages }) {
//   return (
//     <div className="chat-window">
//       {messages.map((msg, idx) => (
//         <Message key={idx} role={msg.role} text={msg.text} />
//       ))}
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({ messages, generating }) {
  const bottomRef = useRef(null);

  // Auto-scroll when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, generating]);

  // Empty / landing state
  if (messages.length === 0) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
            ☁️ Cloud RAG (Qdrant + Ollama)
          </h1>
          <p style={{ color: "#666", marginBottom: "16px" }}>
            Free Cloud Vector DB • Production-style RAG
          </p>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              background: "#fff3cd",
              color: "#856404",
            }}
          >
            🤖 Upload PDFs and ask questions 😊
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="chat-window"
      style={{
        flex: 1,
        padding: "24px",
        overflowY: "auto",
      }}
    >
      {messages.map((msg, idx) => (
        <Message key={idx} role={msg.role} text={msg.text} />
      ))}

      {/* Generating indicator */}
      {generating && (
        <p style={{ fontStyle: "italic", color: "#888", marginTop: "8px" }}>
          Generating answer…
        </p>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
