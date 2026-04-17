import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ImageAsset } from "@/lib/types";

export function ResourceCard({
  href,
  image,
  type,
  title,
  description,
  meta,
}: {
  href: string;
  image: ImageAsset;
  type: string;
  title: string;
  description: string;
  meta?: string;
}) {
  return (
    <article className="group overflow-hidden rounded-lg border border-rcm-border bg-white">
      <Link href={href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-rcm-slate">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between gap-3">
            <Badge variant="secondary" className="rounded-md bg-rcm-ivory text-rcm-navy">
              {type}
            </Badge>
            <ArrowUpRight className="size-4 text-rcm-gold" aria-hidden />
          </div>
          <h3 className="mt-4 text-xl font-bold text-rcm-navy">{title}</h3>
          <p className="mt-3 line-clamp-3 text-sm text-rcm-fog">{description}</p>
          {meta ? <p className="data-font mt-4 text-xs text-rcm-charcoal">{meta}</p> : null}
        </div>
      </Link>
    </article>
  );
}
