// PromptBuilder.jsx
import { useState } from "react";

export default function PromptBuilder() {
  const [prompt, setPrompt] = useState("");
  const [role, setRole] = useState("expert");
  const [task, setTask] = useState("");
  const [copied, setCopied] = useState(false);

  const buildPrompt = () => {
    if (!task.trim()) return;

    let text = "";

    if (role.trim()) {
      text += `You are a ${role.trim()}.\n\n`;
    }

    text += `${task.trim()}\n\n`;
    text += `Be precise, specific, and helpful.`;

    setPrompt(text.trim());
    setCopied(false);
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const reset = () => {
    setRole("expert");
    setTask("");
    setPrompt("");
    setCopied(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-900 text-gray-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
            Prompt Builder
          </h1>
          <p className="mt-3 text-gray-400">
            Create better AI prompts — fast & structured
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Left */}
          <div className="space-y-6">
            {/* Role */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-5">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                You are a ...
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="senior React developer with 10+ years experience"
                className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
              />
            </div>

            {/* Task */}
            <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-5">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Task / Instruction
              </label>
              <textarea
                value={task}
                onChange={(e) => setTask(e.target.value)}
                rows={6}
                placeholder="Write a complete React component..."
                className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/40 resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={buildPrompt}
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white font-medium py-4 rounded-xl"
              >
                Generate Prompt
              </button>

              <button
                onClick={reset}
                className="px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-gray-300"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Right */}
          <div className="bg-gray-900/70 border border-gray-800 rounded-xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-indigo-300">
                Your Prompt
              </h2>

              {prompt && (
                <button
                  onClick={copyPrompt}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              )}
            </div>

            <div className="flex-1 bg-gray-950 rounded-lg p-5 border border-gray-800 font-mono text-sm text-gray-300 whitespace-pre-wrap overflow-auto">
              {prompt || (
                <div className="h-full flex items-center justify-center text-gray-600 italic">
                  Generated prompt will appear here...
                </div>
              )}
            </div>

            {prompt && (
              <div className="mt-4 text-xs text-gray-500 text-center">
                {prompt.length} characters
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
