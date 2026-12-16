import Link from "next/link";
import { Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <Pizza className="mx-auto size-16 text-red-500" />
      <h1 className="mt-4 text-4xl font-extrabold">404 — Slice Not Found</h1>
      <p className="mt-2 text-muted-foreground">The page you ordered does not exist.</p>
      <Link href="/"><Button className="mt-6 bg-gradient-to-r from-red-600 to-orange-500 text-white">Back to Home</Button></Link>
    </div>
  );
}
