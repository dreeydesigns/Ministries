export function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-rcm-border bg-rcm-navy">
      <div className="aspect-video">
        <iframe
          src={src}
          title={title}
          className="size-full"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
