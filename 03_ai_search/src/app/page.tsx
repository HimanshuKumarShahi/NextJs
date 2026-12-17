"use client";

import { useState } from "react";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);

    setInput("");
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: `Hello! You asked: "${userMessage}". I'm your AI assistant. How can I help you further?`,
      },
    ]);

    setLoading(false);
  }

  return (
    <main className="flex h-screen flex-col bg-gray-100">
      <section className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="m-auto text-center">
            <h2 className="text-2xl font-bold text-gray-700">Welcome!</h2>
            <p className="mt-2 text-gray-500">Start a conversation with AI.</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-3 ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-800 shadow-sm"
              }`}
            >
              <p className="mb-1 text-xs font-bold">
                {message.role === "user" ? "You" : "AI"}
              </p>
              {message.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="self-start rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
            AI is typing...
          </div>
        )}
      </section>

      <footer className="border-t bg-white p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="mx-auto flex w-full max-w-3xl gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="min-w-0 flex-1 rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </footer>
    </main>
  );
}
