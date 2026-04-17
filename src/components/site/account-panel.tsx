"use client";

import { useState } from "react";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AccountPanel() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    "Sign in with email to track saved resources and giving once Supabase credentials are connected."
  );

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setMessage("Supabase is not configured yet. Add credentials in .env.local to enable login.");
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/account` },
    });
    setMessage(error ? error.message : "Check your email for a secure sign-in link.");
  }

  return (
    <form onSubmit={signIn} className="grid gap-4 rounded-lg border border-rcm-border bg-white p-6">
      <div className="flex items-center gap-3">
        <UserRound className="size-6 text-rcm-gold" aria-hidden />
        <h2 className="text-xl font-bold text-rcm-navy">Optional account access</h2>
      </div>
      <p className="text-rcm-fog">{message}</p>
      <label className="grid gap-2 font-semibold text-rcm-navy">
        Email address
        <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
      </label>
      <Button className="h-12 bg-rcm-gold font-bold text-rcm-navy hover:bg-rcm-gold-lt">
        Send sign-in link
      </Button>
    </form>
  );
}
