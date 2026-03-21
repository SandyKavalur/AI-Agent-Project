"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/startup/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an AI assistant. Answer clearly and helpfully in chat format.",
            },
            ...messages
              .filter((m) => m.role === "user" || m.role === "assistant")
              .map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: userMessage.content },
          ],
        }),
      });

      const answer = await res.text();
      const assistantMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: answer,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: "Sorry, I couldn\'t reach the AI service right now.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center min-h-screen p-4">
      <Card className="w-full max-w-3xl">
        <CardContent>
          <h1 className="text-2xl font-bold mb-4">AI Chat Interface</h1>

          <div className="space-y-3 mb-4 max-h-[60vh] overflow-y-auto border border-border rounded-lg p-3 bg-card">
            {messages.length === 0 && (
              <p className="text-sm text-muted-foreground">Start the conversation by typing a message.</p>
            )}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-lg p-3 ${
                  msg.role === "user" ? "bg-primary/10 text-primary" : "bg-muted/40 text-foreground"
                }`}
              >
                <p className="text-xs uppercase tracking-wide mb-1">{msg.role}</p>
                <p>{msg.content}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message to the AI..."
              rows={4}
            />
            <div className="flex gap-2">
              <Button onClick={send} disabled={loading || !input.trim()}>
                {loading ? "Thinking..." : "Send"}
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setMessages([]);
                  setInput("");
                }}
              >
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
