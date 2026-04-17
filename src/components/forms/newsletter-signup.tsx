"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterSignup({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus(response.ok ? "success" : "error");
    if (response.ok) setEmail("");
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <label className={cn("text-sm font-semibold", tone === "dark" ? "text-white" : "text-rcm-navy")}>
        Email address
      </label>
      <div className="flex gap-2">
        <Input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          className={tone === "dark" ? "bg-white text-rcm-charcoal" : "bg-white"}
        />
        <Button
          type="submit"
          disabled={status === "loading"}
          className="bg-rcm-gold text-rcm-navy hover:bg-rcm-gold-lt"
          aria-label="Subscribe"
        >
          <Send className="size-4" aria-hidden />
        </Button>
      </div>
      {status === "success" ? (
        <p className={cn("text-sm", tone === "dark" ? "text-white/75" : "text-rcm-fog")}>
          Thank you. You are subscribed.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-red-700">Please check the email address and try again.</p>
      ) : null}
    </form>
  );
}
