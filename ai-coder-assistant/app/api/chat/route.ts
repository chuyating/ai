import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

// 强制使用边缘运行时，提升全球响应速度，这是部署在 Vercel 上的加分项
export const runtime = "edge";

export async function POST(req: Request) {
  const { messages, codeContext } = await req.json();

  const result = await streamText({
    model: openai("gpt-4o"), // 或者使用 deepseek-chat
    system: `你是一个资深全栈工程师。
    用户当前正在编辑的代码上下文如下：
    ---
    ${codeContext}
    ---
    请结合上下文给出专业的代码建议、重构方案或错误修复。优先输出代码块。`,
    messages,
  });

  return result.toTextStreamResponse();
}
