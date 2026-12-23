import { useCallback, useEffect, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export default function useCopy(value: string) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  // A new value has not been copied yet.
  useEffect(() => setStatus("idle"), [value]);

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }, [value]);

  return { status, copy };
}
