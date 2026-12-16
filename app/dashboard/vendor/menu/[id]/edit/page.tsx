"use client";
import { use } from "react";
import MenuForm from "@/components/dashboard/MenuForm";
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <MenuForm itemId={id} />;
}
