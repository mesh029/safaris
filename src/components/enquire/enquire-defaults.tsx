"use client";

import { useSearchParams } from "next/navigation";
import { EnquireForm } from "@/components/enquire/enquire-form";

export function EnquireDefaultsFromSearch() {
  const params = useSearchParams();

  return (
    <EnquireForm
      defaults={{
        destination: params.get("destination") ?? undefined,
        journey: params.get("journey") ?? undefined,
        stay: params.get("stay") ?? undefined,
      }}
    />
  );
}
