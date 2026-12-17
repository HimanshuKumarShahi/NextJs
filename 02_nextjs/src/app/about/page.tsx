"use client";
import { useState } from "react";
import { testAction } from "@/app/actions/test";

export default function about() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    const result = await testAction(name);

    setMessage(result.message);
  }

  return (
    <>
      <main className="p-8">
        <div>about page </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="border p-2 text-white bg-slate-900 rounded"
        />

        <button
          onClick={handleSubmit}
          className="ml-2 rounded bg-blue-600 px-4 py-2 text-white"
        >
          Submit
        </button>

        <p className="mt-4">{message}</p>
      </main>
    </>
  );
}
