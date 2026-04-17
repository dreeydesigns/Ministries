"use client";

import { useRef, useState } from "react";
import { Gauge, PlayCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AudioPlayer({ src, title }: { src: string; title: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [speed, setSpeed] = useState("1");

  function updateSpeed(value: string) {
    setSpeed(value);
    if (audioRef.current) {
      audioRef.current.playbackRate = Number(value);
    }
  }

  return (
    <div className="rounded-lg border border-rcm-border bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Audio teaching</p>
          <h2 className="mt-2 text-xl font-bold text-rcm-navy">{title}</h2>
        </div>
        <div className="flex items-center gap-2">
          <Gauge className="size-4 text-rcm-gold" aria-hidden />
          <Select value={speed} onValueChange={updateSpeed}>
            <SelectTrigger className="w-28">
              <SelectValue aria-label="Playback speed" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0.75">0.75x</SelectItem>
              <SelectItem value="1">1x</SelectItem>
              <SelectItem value="1.25">1.25x</SelectItem>
              <SelectItem value="1.5">1.5x</SelectItem>
              <SelectItem value="2">2x</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <audio ref={audioRef} controls preload="metadata" className="mt-5 w-full">
        <source src={src} type="audio/mpeg" />
        <track kind="captions" label="Transcript available below" />
      </audio>
      <p className="mt-3 inline-flex items-center gap-2 text-sm text-rcm-fog">
        <PlayCircle className="size-4" aria-hidden />
        Browser resume and background playback depend on the listener device.
      </p>
    </div>
  );
}
