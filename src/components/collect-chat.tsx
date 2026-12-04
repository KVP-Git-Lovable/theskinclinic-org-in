import { useEffect } from "react";
import { CLINIC } from "@/lib/clinic";

const SCRIPT_ID = "collect-chat-launcher";

/**
 * Loads the clinic's Collect.chat widget (the same one used on the old website).
 * It is added after the page has loaded in the browser, so it can't delay or break server rendering.
 * The greeting and questions are edited in the Collect.chat dashboard, not here.
 */
export function CollectChat() {
  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;
    (window as Window & { CollectId?: string }).CollectId = CLINIC.collectChatId;
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = "https://collectcdn.com/launcher.js";
    document.head.appendChild(script);
  }, []);

  return null;
}
