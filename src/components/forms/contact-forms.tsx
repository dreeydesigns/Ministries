"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm({ prayer = false }: { prayer?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    const payload = prayer
      ? {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          request: String(form.get("message") || ""),
          consent: form.get("consent") === "on",
        }
      : {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          topic: String(form.get("topic") || "General message"),
          message: String(form.get("message") || ""),
        };

    const response = await fetch(prayer ? "/api/prayer" : "/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setStatus(response.ok ? "success" : "error");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-lg border border-rcm-border bg-white p-5">
      <div className="grid gap-2">
        <label htmlFor={`${prayer ? "prayer" : "contact"}-name`} className="font-semibold text-rcm-navy">
          Name
        </label>
        <Input id={`${prayer ? "prayer" : "contact"}-name`} name="name" required />
      </div>
      <div className="grid gap-2">
        <label htmlFor={`${prayer ? "prayer" : "contact"}-email`} className="font-semibold text-rcm-navy">
          Email
        </label>
        <Input id={`${prayer ? "prayer" : "contact"}-email`} name="email" type="email" required={!prayer} />
      </div>
      {!prayer ? (
        <div className="grid gap-2">
          <label htmlFor="contact-topic" className="font-semibold text-rcm-navy">
            Topic
          </label>
          <Input id="contact-topic" name="topic" required />
        </div>
      ) : null}
      <div className="grid gap-2">
        <label htmlFor={`${prayer ? "prayer" : "contact"}-message`} className="font-semibold text-rcm-navy">
          {prayer ? "Prayer request" : "Message"}
        </label>
        <Textarea id={`${prayer ? "prayer" : "contact"}-message`} name="message" required rows={6} />
      </div>
      {prayer ? (
        <label className="flex items-start gap-3 text-sm text-rcm-fog">
          <input name="consent" type="checkbox" required className="mt-1 size-4" />
          I consent to RCM receiving this request for pastoral prayer and care.
        </label>
      ) : null}
      <Button className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt" disabled={status === "loading"}>
        <Send className="size-4" aria-hidden />
        {status === "loading" ? "Sending" : prayer ? "Send prayer request" : "Send message"}
      </Button>
      {status === "success" ? <p className="text-sm text-green-700">Thank you. Your message has been received.</p> : null}
      {status === "error" ? <p className="text-sm text-red-700">Please check the form and try again.</p> : null}
    </form>
  );
}
