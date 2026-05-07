"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import Editor from "@monaco-editor/react";
import { Send, Code2, Sparkles } from "lucide-react";

export default function AIEditorPage() {
  const [code, setCode] = useState(
    '// 在这里输入代码...\nfunction helloWorld() {\n  console.log("Hello AI");\n}'
  );

  // 使用 Vercel AI SDK 提供的 Hook
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: "/api/chat",
    body: { codeContext: code }, // 将左侧代码作为上下文发送
  });

  return (
    <main className="flex h-screen bg-zinc-950 text-white">
      {/* 左侧：代码编辑器 */}
      <div className="w-1/2 border-r border-zinc-800 flex flex-col">
        <div className="p-4 flex items-center gap-2 border-b border-zinc-800">
          <Code2 size={18} className="text-blue-400" />
          <span className="text-sm font-medium">Editor.tsx</span>
        </div>
        <Editor
          height="100%"
          theme="vs-dark"
          defaultLanguage="typescript"
          value={code}
          onChange={(val) => setCode(val || "")}
          options={{ minimap: { enabled: false }, fontSize: 14 }}
        />
      </div>

      {/* 右侧：AI 对话栏 */}
      <div className="w-1/2 flex flex-col">
        <div className="p-4 flex items-center gap-2 border-b border-zinc-800">
          <Sparkles size={18} className="text-purple-400" />
          <span className="text-sm font-medium">AI Assistant</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  m.role === "user"
                    ? "bg-blue-600"
                    : "bg-zinc-800 text-zinc-200"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-zinc-800 flex gap-2"
        >
          <input
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={input}
            placeholder="询问代码改进建议..."
            onChange={handleInputChange}
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded-md transition"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </main>
  );
}
