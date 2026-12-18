"use client";

import { useState } from "react";
import { generateTextAction } from "@/app/actions/aiActions";
import Markdown from "react-markdown";

export default function Home() {
  const [prompt, setPrompt] = useState<string>("");
  const [response, setResponse] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSendPrompt = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    setLoading(true);
    setResponse("");

    try {
      const result = await generateTextAction(prompt);
      setResponse(result);
      setPrompt("");
    } catch (error) {
      console.error("AI Error:", error);
      setResponse("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="mb-8 text-3xl font-bold text-blue-600">AI Chat</h1>

      {response && (
        <div className="mb-6 w-full max-w-3xl rounded-xl bg-white p-5 shadow">
          <div className="prose prose-sm max-w-none text-gray-800">
            <Markdown>{response}</Markdown>
          </div>
        </div>
      )}

      {loading && <p className="mb-4 text-blue-600">AI is generating...</p>}

      <form onSubmit={handleSendPrompt} className="flex w-full max-w-3xl gap-3">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything..."
          className="min-w-0 flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
        />

        <button
          type="submit"
          disabled={!prompt.trim() || loading}
          className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Send"}
        </button>
      </form>
    </main>
  );
}
