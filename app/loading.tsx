import { Pizza } from "lucide-react";
export default function Loading() {
  return <div className="grid min-h-[50vh] place-items-center"><div className="text-center"><Pizza className="mx-auto size-10 animate-bounce text-red-600" /><p className="mt-2 text-muted-foreground">Loading PizzaHub…</p></div></div>;
}
