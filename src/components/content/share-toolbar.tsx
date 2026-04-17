"use client";

import { Mail, Send, Copy, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { buildShareLinks } from "@/lib/share";

export function ShareToolbar({ title, url }: { title: string; url: string }) {
  const links = buildShareLinks(title, url);
  const shares = [
    {
      label: "Facebook",
      icon: Share2,
      href: links.facebook,
    },
    {
      label: "WhatsApp",
      icon: Send,
      href: links.whatsapp,
    },
    {
      label: "Telegram",
      icon: Send,
      href: links.telegram,
    },
    {
      label: "Email",
      icon: Mail,
      href: links.email,
    },
  ];

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied");
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share this page">
      {shares.map((share) => {
        const Icon = share.icon;
        return (
          <Button key={share.label} asChild variant="outline" size="sm">
            <a href={share.href} target="_blank" rel="noreferrer">
              <Icon className="size-4" aria-hidden />
              {share.label}
            </a>
          </Button>
        );
      })}
      <Button type="button" variant="outline" size="sm" onClick={copyLink}>
        <Copy className="size-4" aria-hidden />
        Copy link
      </Button>
    </div>
  );
}
