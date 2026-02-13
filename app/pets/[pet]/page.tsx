"use client";
import React, { useEffect, useRef, useState } from "react";

type Message = { id: string; role: "pet" | "user" | "system"; text: string };

export default function PetChat() {
  const idCounter = useRef(0);
  const makeId = () => `${Date.now()}-${++idCounter.current}`;

  const [messages, setMessages] = useState<Message[]>([
    { id: makeId(), role: "pet", text: "Meow. Speak, human." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { id: makeId(), role: "user", text: input.trim() };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg.text, pet: "cat" }),
      });

      const data = await res.json();

      const replyText = data?.reply || data?.error || "The pet is silent.";

      const petMsg: Message = { id: makeId(), role: "pet", text: String(replyText) };
      setMessages((prev) => [...prev, petMsg]);
    } catch (e) {
      const petMsg: Message = {
        id: makeId(),
        role: "pet",
        text: "Something went wrong. Try again later.",
      };
      setMessages((prev) => [...prev, petMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-zinc-900 rounded-2xl shadow-xl p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <img src="/pets/cat.png" alt="Pet avatar" className="w-12 h-12 rounded-full" />
          <h1 className="text-xl font-semibold">Pet Judge AI</h1>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto space-y-3 mb-4" aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-3 rounded-xl max-w-[80%] ${
                msg.role === "user" ? "bg-indigo-600 self-end ml-auto" : "bg-zinc-800"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            aria-label="Message input"
            className="flex-1 bg-zinc-800 rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Confess something..."
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button
            type="button"
            onClick={sendMessage}
            className="bg-indigo-600 px-4 rounded-xl disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </main>
  );
}
