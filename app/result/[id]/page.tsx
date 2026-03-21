"use client";

import { useEffect, useState, use } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { Textarea } from "@/components/ui/textarea";

type Result = {
  idea: string;
  market: {
    marketSize: string;
    targetAudience: string;
    competitors: string[];
    opportunity: string;
    risks: string[];
  };
  features: string[];
  futureScope: string[];
  tech: {
    frontend: string;
    backend: string;
    database: string;
    infrastructure: string;
    architectureNotes: string;
  };
};

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<Result | null>(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(`result-${id}`);

    if (stored) {
      setData(JSON.parse(stored));
      return;
    }

    const fetchFromApi = async () => {
      try {
        const res = await fetch(`http://localhost:3001/startup/${id}`);
        if (!res.ok) throw new Error('Failed to fetch startup result');

        const startup = await res.json();

        if (startup) {
          const fromDb: Result = {
            idea: startup.idea,
            market: startup.market,
            features: startup.features,
            futureScope: startup.futureScope,
            tech: startup.tech,
          };
          setData(fromDb);
          localStorage.setItem(`result-${id}`, JSON.stringify(fromDb));
        }
      } catch (err) {
        console.error('Could not load startup from DB:', err);
      }
    };

    fetchFromApi();
  }, [id]);

  if (!data) {
    return (
      <div className="p-10 space-y-4">
        <div className="h-6 w-1/3 bg-gray-300 animate-pulse rounded" />
        <div className="h-4 w-full bg-gray-200 animate-pulse rounded" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <SectionHeader title="📊 Market Analysis" />
      </motion.div>

      {/* IDEA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">💡 Idea</h2>
            <p>{data.idea}</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* MARKET */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">📊 Market Analysis</h2>
            <div className="space-y-3">
              <div>
                <strong>Market Size:</strong> {data.market.marketSize}
              </div>
              <div>
                <strong>Target Audience:</strong> {data.market.targetAudience}
              </div>
              <div>
                <strong>Competitors:</strong> {data.market.competitors?.join(", ") || "None identified"}
              </div>
              <div>
                <strong>Opportunity:</strong> {data.market.opportunity}
              </div>
              <div>
                <strong>Risks:</strong>
                <ul className="list-disc pl-5 mt-1">
                  {data.market.risks?.map((risk, i) => (
                    <li key={i}>{risk}</li>
                  )) || <li>No major risks identified</li>}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* FEATURES */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">🚀 Features</h2>
            <ul className="list-disc pl-5 space-y-1">
              {data.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* FUTURE SCOPE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">🔮 Future Scope</h2>
            <ul className="list-disc pl-5 space-y-1">
              {data.futureScope?.map((scope, i) => (
                <li key={i}>{scope}</li>
              )) || <li>No future scope defined</li>}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* TECH STACK */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-2">⚙️ Tech Stack</h2>
              <ul className="space-y-1">
                <li><strong>Frontend:</strong> {data.tech.frontend}</li>
                <li><strong>Backend:</strong> {data.tech.backend}</li>
                <li><strong>Database:</strong> {data.tech.database}</li>
                <li><strong>Infrastructure:</strong> {data.tech.infrastructure}</li>
              </ul>
              {data.tech.architectureNotes && (
              <div className="mt-3 pt-3 border-t">
                <strong>Architecture Notes:</strong> {data.tech.architectureNotes}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Chat section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="shadow-xl border-muted">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-4">💬 Ask AI about this plan</h2>

            <div className="space-y-3 mb-4 max-h-72 overflow-y-auto">
              {chatMessages.length === 0 && (
                <p className="text-sm text-muted-foreground">Chat with your AI assistant; start by asking about tech stack, strategy, or growth ideas.</p>
              )}

              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-lg p-3 ${
                    msg.role === "user"
                      ? "bg-primary/20 text-primary"
                      : "bg-card/80 text-foreground"
                  }`}
                >
                  <div className="text-xs tracking-wide uppercase font-medium mb-1">
                    {msg.role === "user" ? "You" : "AI"}
                  </div>
                  <div>{msg.content}</div>
                </div>
              ))}
            </div>

            <Textarea
              rows={3}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask the AI about this startup plan..."
            />

            <div className="mt-3 flex gap-2">
              <button
                onClick={async () => {
                  if (!chatInput.trim()) return;

                  const userMessage: ChatMessage = {
                    id: Date.now(),
                    role: "user",
                    content: chatInput.trim(),
                  };

                  setChatMessages((prev) => [...prev, userMessage]);
                  setChatInput("");
                  setChatLoading(true);

                  try {
                    const response = await fetch("http://localhost:3001/startup/chat", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        messages: [
                          {
                            role: "system",
                            content: `You are a helpful AI assistant that uses the following startup plan context: idea=${data?.idea} tech=${data?.tech.frontend},${data?.tech.backend},${data?.tech.database},${data?.tech.infrastructure} and architecture notes=${data?.tech.architectureNotes}. Answer as ChatGPT style.`,
                          },
                          ...chatMessages.map((m) => ({ role: m.role, content: m.content })),
                          { role: "user", content: userMessage.content },
                        ],
                      }),
                    });

                    const text = await response.text();
                    const assistantMessage: ChatMessage = {
                      id: Date.now() + 1,
                      role: "assistant",
                      content: text,
                    };
                    setChatMessages((prev) => [...prev, assistantMessage]);
                  } catch (err) {
                    console.error(err);
                    const errorMessage: ChatMessage = {
                      id: Date.now() + 1,
                      role: "assistant",
                      content: "Sorry, I could not reach the AI service right now.",
                    };
                    setChatMessages((prev) => [...prev, errorMessage]);
                  } finally {
                    setChatLoading(false);
                  }
                }}
                disabled={chatLoading || !chatInput.trim()}
                className="rounded bg-primary px-4 py-2 text-white disabled:opacity-50"
              >
                {chatLoading ? "Thinking..." : "Send"}
              </button>

              <button
                className="rounded border px-4 py-2"
                onClick={() => {
                  setChatInput("");
                  setChatMessages([]);
                }}
              >
                Clear
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}