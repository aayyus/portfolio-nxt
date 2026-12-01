import React from "react";
import { GuideShell } from "@/components/GuideChrome";

export default function GuidesLayout({ children }: { children: React.ReactNode }) {
  return <GuideShell>{children}</GuideShell>;
}
