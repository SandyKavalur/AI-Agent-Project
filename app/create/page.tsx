"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AuthButton } from "@/components/auth-button";

type AgentStatus = "idle" | "running" | "done" | "error";

type StatusMap = {
  market: AgentStatus;
  product: AgentStatus;
  architect: AgentStatus;
};

export default function CreatePage() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<StatusMap>({
    market: "idle",
    product: "idle",
    architect: "idle",
  });

  const router = useRouter();

  const { data: session } = useSession();

  const handleSubmit = async () => {
    if (!idea || !session?.user?.email) return;

    setLoading(true);
    setStatus({ market: "running", product: "idle", architect: "idle" });

    try {
      const userEmail = session.user.email;

      const marketRes = await fetch("http://localhost:3001/startup/generate/market", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, userEmail }),
      });
      const market = await marketRes.json();
      setStatus((prev) => ({ ...prev, market: marketRes.ok ? "done" : "error", product: "running" }));

      const productRes = await fetch("http://localhost:3001/startup/generate/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, userEmail }),
      });
      const product = await productRes.json();
      setStatus((prev) => ({ ...prev, product: productRes.ok ? "done" : "error", architect: "running" }));

      const architectRes = await fetch("http://localhost:3001/startup/generate/architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, userEmail }),
      });
      const architect = await architectRes.json();
      setStatus((prev) => ({ ...prev, architect: architectRes.ok ? "done" : "error" }));

      const data = {
        idea,
        market,
        features: product.features || [],
        futureScope: product.futureScope || [],
        tech: architect,
      };

      const saveRes = await fetch("http://localhost:3001/startup/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, userEmail }),
      });

      if (!saveRes.ok) {
        throw new Error("Failed to save startup in DB");
      }

      const { id } = await saveRes.json();

      localStorage.setItem(`result-${id}`, JSON.stringify(data));
      router.push(`/result/${id}`);
    } catch (error) {
      setStatus({ market: "error", product: "error", architect: "error" });
      console.error("Agent error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen px-4">
      <Card className="w-full max-w-2xl p-6">
        <CardContent>
          <h2 className="text-2xl font-semibold mb-4">
            Enter your startup idea
          </h2>

          <Textarea
            placeholder="Describe your startup idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="mb-4"
          />

          <div className="space-y-2 mb-4">
            {[
              { key: "market", label: "Market Agent" },
              { key: "product", label: "Product Agent" },
              { key: "architect", label: "Architect Agent" },
            ].map((step) => {
              const state = status[step.key as keyof StatusMap];
              const statusIcon =
                state === "done"
                  ? "✅"
                  : state === "running"
                  ? "🚀"
                  : state === "error"
                  ? "❌"
                  : "⚪";
              const statusLabel =
                state === "done"
                  ? "complete"
                  : state === "running"
                  ? "running..."
                  : state === "error"
                  ? "error"
                  : "idle";

              return (
                <p key={step.key} className="text-sm">
                  {statusIcon} {step.label} {state !== "idle" && "-"} {statusLabel}
                </p>
              );
            })}
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || !session?.user?.email}
            className="w-full"
          >
            {loading ? "Generating..." : session?.user?.email ? "Generate Startup" : "Login to generate"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}