"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarDays, HeartHandshake, Home, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: Home },
  { label: "Devotion", href: "/devotional", icon: BookOpen },
  { label: "Media", href: "/watch", icon: PlayCircle },
  { label: "Events", href: "/events", icon: CalendarDays },
  { label: "Give", href: "/give", icon: HeartHandshake },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-[900] border-t border-rcm-border bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(11,31,74,0.08)] backdrop-blur md:hidden"
    >
      <div className="grid h-[60px] grid-cols-5">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-0 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-rcm-fog",
                active && "text-rcm-gold"
              )}
            >
              <Icon className="size-5" aria-hidden />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
