"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

type Startup = {
  id: string;
  idea: string;
  market: Record<string, unknown>;
  features: string[];
  futureScope: string[];
  tech: Record<string, unknown>;
  userId?: string;
  createdAt: string;
};

export default function Home() {
  const { data: session } = useSession();
  const [data, setData] = useState<Startup[]>([]);

  useEffect(() => {
    if (!session?.user?.email) return;

    fetch(`http://localhost:3001/startup?userEmail=${encodeURIComponent(session.user.email)}`)
      .then((res) => res.json())
      .then(setData);
  }, [session]);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Your Startups</h1>

        {data.map((item) => (
          <div key={item.id} className="p-4 border rounded">
            {item.idea}
          </div>
        ))}
      </div>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Build Your Startup with AI 🚀
        </motion.h1>

        <p className="text-muted-foreground max-w-xl mb-8 text-lg">
          Turn your idea into a full product — architecture, UI, roadmap,
          and pitch deck — powered by AI agents.
        </p>

        <Link href="/create">
          <Button size="lg" className="text-lg px-8 py-6">
            Get Started
          </Button>
        </Link>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-20 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">
            How it works
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-2">
                    {step.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center text-center px-6 py-24">
        <h2 className="text-4xl font-bold mb-4">
          Ready to build your startup?
        </h2>

        <p className="text-muted-foreground mb-6">
          Let AI do the heavy lifting.
        </p>

        <Link href="/create">
          <Button size="lg">Start Now</Button>
        </Link>
      </section>
    </main>
  );
}

const features = [
  {
    title: "AI Market Research",
    description: "Analyze competitors and validate your idea instantly.",
  },
  {
    title: "System Architecture",
    description: "Get production-ready architecture for your startup.",
  },
  {
    title: "Auto Code Generation",
    description: "Generate starter code and APIs with AI.",
  },
];

const steps = [
  {
    title: "Enter Idea",
    description: "Describe your startup idea in simple terms.",
  },
  {
    title: "AI Processing",
    description: "Our agents generate a full startup plan.",
  },
  {
    title: "Launch",
    description: "Get everything you need to build and launch.",
  },
];