import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
export default function PaymentCancel() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <XCircle className="mx-auto size-16 text-red-500" />
      <h1 className="mt-4 text-3xl font-extrabold">Payment Cancelled</h1>
      <p className="mt-3 text-muted-foreground">No charge was made and Premium was not activated. You can try again whenever you are ready.</p>
      <Link href="/dashboard/vendor/premium"><Button className="mt-6 bg-gradient-to-r from-[#E63A22] to-[#F7941E] hover:from-[#06994C] hover:to-[#06994C] text-white">Back to Subscription</Button></Link>
    </div>
  );
}
