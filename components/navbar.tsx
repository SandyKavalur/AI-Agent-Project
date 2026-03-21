import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b">
      <Link href="/" className="font-bold text-lg">
        AI Builder
      </Link>

      <Link href="/create">
        <Button>Get Started</Button>
      </Link>
    </div>
  );
}