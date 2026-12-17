import { cn } from "@/lib/utils";
const styles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  approved: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  accepted: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
  inactive: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  completed: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
  premium: "bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white",
  free: "bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  paid: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  vendor: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200",
  customer: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
  admin: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-200",
  // logo palette by category
  "classic pizzas": "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  "vegetarian pizzas": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  "meat lovers": "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200",
  "specialty / gourmet pizzas": "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200",
  "sides & appetizers": "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200",
  "beverages & desserts": "bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-200",
};
export function Badge({ value, className, children }: { value: string; className?: string; children?: React.ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize", styles[value?.toLowerCase()] || styles.inactive, className)}>{children ?? value}</span>;
}
export function Card({ className, children }: any) {
  return <div className={cn("rounded-2xl border bg-card text-card-foreground shadow-sm", className)}>{children}</div>;
}
export function StatCard({ title, value, sub }: { title: string; value: any; sub?: string }) {
  return <Card className="p-5"><p className="text-sm text-muted-foreground">{title}</p><p className="mt-1 text-3xl font-bold">{value}</p>{sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}</Card>;
}
export function SkeletonCard() {
  return <div className="animate-pulse rounded-2xl border bg-card p-0 overflow-hidden"><div className="aspect-[4/3] bg-muted" /><div className="p-4 space-y-2"><div className="h-4 bg-muted rounded w-3/4" /><div className="h-3 bg-muted rounded w-1/2" /><div className="h-8 bg-muted rounded w-full" /></div></div>;
}
export function EmptyState({ title, message, action }: any) {
  return <div className="rounded-2xl border border-dashed py-16 text-center px-4"><p className="text-4xl">🍕</p><h3 className="mt-3 font-semibold text-lg">{title}</h3><p className="text-muted-foreground mt-1">{message}</p>{action}</div>;
}
