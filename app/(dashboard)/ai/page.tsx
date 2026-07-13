"use client";

import { AiAssistant } from "@/app/components/ai/ai-assistant";
import { useRole } from "@/app/providers/role-provider";

/** AI Assistant page. Port of prototype `Views.ai(role)`. */
export default function AiPage() {
  const { role } = useRole();
  return <AiAssistant role={role} />;
}
