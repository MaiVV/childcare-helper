"use client";

import { useState } from "react";

export default function Home() {
  const [age, setAge] = useState("1-2歲");
  const [type, setType] = useState("感官探索");
  const [apiKey, setApiKey] = useState("");
  const [result, setResult] = useState({
    age: "1-2歲",
    type: "感官探索",
    name: "請輸入你的 OpenAI API Key",
    goal: "輸入 API Key 後，就可以請 AI 幫你設計活動。",
    materials: "—",
    play: "—",
  });

  const generateActivity = async () => {
    if (!apiKey.trim()) {
      setResult({
        age,
        type,
        name: "請先輸入 OpenAI API Key",
        goal: "需要 API Key 才能使用 AI 產生活動。",
        materials: "—",
        play: "—",
      });
      return;
    }

    setResult({
      age,
      type,
      name: "AI 正在幫你想活動...",
      goal: "請稍等一下",
      materials: "準備中",
      play: "AI 正在產生活動內容",
    });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age,
          type,
          apiKey,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "產生活動失敗");
      }

      setResult({
        age,
        type,
        name: data.name,
        goal: data.goal,
        materials: data.materials,
        play: data.play,
      });
    } catch (error) {
      console.error(error);

      setResult({
        age,
        type,
        name: "活動產生失敗",
        goal: "請確認 API Key 是否正確，或稍後再試一次。",
        materials: "—",
        play: "如果一直失敗，請檢查 OpenAI API Key 是否有效。",
      });
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-100 px-6 py-12 text-gray-700">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 text-center">
          <div className="mb-3 text-6xl">🧸</div>

          <h1 className="text-4xl font-bold text-orange-700">
            AI 托育活動靈感小幫手
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            輸入自己的 OpenAI API Key，
            <br />
            讓 AI 幫你找適合寶寶的活動靈感！
          </p>
        </header>

        <section className="rounded-3xl bg-white p-8 shadow-lg">
          <div className="mb-5">
            <label className="mb-2 block font-bold">
              🔑 OpenAI API Key
            </label>

            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="請輸入你的 OpenAI API Key"
              className="w-full rounded-xl border-2 border-orange-200 p-3 outline-none focus:border-orange-400"
            />

            <p className="mt-2 text-sm text-gray-500">
              API Key 只用於這次產生活動，不會儲存在瀏覽器中。
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-bold">
                👶 選擇孩子年齡
              </label>

              <select
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border-2 border-orange-200 p-3 outline-none focus:border-orange-400"
              >
                <option>0-1歲</option>
                <option>1-2歲</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-bold">
                🎨 選擇活動類型
              </label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border-2 border-orange-200 p-3 outline-none focus:border-orange-400"
              >
                <option>感官探索</option>
                <option>語言發展</option>
                <option>精細動作</option>
                <option>大肌肉活動</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateActivity}
            className="mt-6 w-full rounded-xl bg-orange-500 py-4 text-lg font-bold text-white shadow-md transition hover:bg-orange-600"
          >
            ✨ 幫我想活動
          </button>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-lg">
          <p className="text-center text-sm font-bold text-orange-500">
            💡 今日活動推薦
          </p>

          <h2 className="mt-3 text-center text-3xl font-bold text-orange-700">
            {result.name}
          </h2>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl bg-orange-50 p-4">
              <h3 className="font-bold">🎯 活動目標</h3>
              <p className="mt-1">{result.goal}</p>
            </div>

            <div className="rounded-2xl bg-yellow-50 p-4">
              <h3 className="font-bold">🧺 準備材料</h3>
              <p className="mt-1">{result.materials}</p>
            </div>

            <div className="rounded-2xl bg-green-50 p-4">
              <h3 className="font-bold">🎈 活動玩法</h3>
              <p className="mt-1">{result.play}</p>
            </div>
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-gray-500">
          🧸 專為 0～2 歲幼兒設計的 AI 活動靈感小工具
        </footer>
      </div>
    </main>
  );
}