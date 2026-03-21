"use client";

import Link from "next/link";
import { AuthButton } from "./auth-button";

export function Sidebar() {
  return (
    <div className="w-64 border-r bg-muted/40 p-4 space-y-4">
      <h1 className="text-xl font-bold my-5">🚀 AI Builder</h1>

      <nav className="space-y-2 my-5">
        <Link href="/" className="block hover:underline">
          Dashboard
        </Link>
        <Link href="/create" className="block hover:underline">
          Create Startup
        </Link>
        <Link href="/chat" className="block hover:underline">
          AI Chat
        </Link>
        <div className="mt-5">
          <AuthButton />
        </div>
      </nav>
    </div>
  );
}
