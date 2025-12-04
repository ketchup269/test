"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";

export default function Page() {
  const { data = "ok" } = useQuery({ queryKey: ["hello"], queryFn: async () => "Hello Qapp" });

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Qapp — Setup verification</h1>
      <p className="mt-4 text-green-600">{data}</p>
      <div className="mt-6">
        <Button>shadcn Button</Button>
      </div>
    </main>
  );
}
