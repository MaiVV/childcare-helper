import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { age, type } = await request.json();

    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      input: `
你是一位專業的托育人員。

請幫我設計一個適合 ${age} 幼兒的「${type}」活動。

請用以下格式回答：

活動名稱：
活動目標：
準備材料：
活動玩法：
安全提醒：

內容請簡單、實用，適合托嬰中心使用。
      `,
    });

   const text = response.output_text;

const name = text.match(/活動名稱[：:]\s*(.*)/)?.[1]?.trim() || "";
const goal = text.match(/活動目標[：:]\s*(.*)/)?.[1]?.trim() || "";
const materials = text.match(/準備材料[：:]\s*(.*)/)?.[1]?.trim() || "";
const play = text.match(/活動玩法[：:]\s*(.*)/)?.[1]?.trim() || "";

return Response.json({
  name,
  goal,
  materials,
  play,
});
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "AI 活動產生失敗" },
      { status: 500 }
    );
  }
}