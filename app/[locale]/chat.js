"use client";
import { useState } from "react";

export default function Chat({ t }) {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function ask(text) {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: "user", text: q }];
    setMessages(next);
    setQuestion("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessages([...next, { role: "ai", text: data.text }]);
    } catch (e) {
      setMessages(messages);
      setQuestion(q);
      setError(t.errors[e.message] || t.errors.ai);
    }
    setBusy(false);
  }

  return (
    <section>
      {!messages.length && (
        <div className="examples">
          {t.examples.map((x) => (
            <button key={x} type="button" onClick={() => ask(x)}>{x}</button>
          ))}
        </div>
      )}
      <div aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={m.role}>{m.text}</p>
        ))}
        {busy && <p className="ai">{t.wait}</p>}
      </div>
      {error && <p role="alert" className="error">{error}</p>}
      <form onSubmit={(e) => { e.preventDefault(); ask(question); }}>
        <textarea
          rows={3}
          maxLength={2000}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
        />
        <button disabled={busy || !question.trim()}>{t.send}</button>
      </form>
      <p className="note">{t.note}</p>
    </section>
  );
}
