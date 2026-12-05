"use client";
import { useState } from "react";
import { LuPlay } from "react-icons/lu";
import { getYtId, ytThumb } from "@/data/projects";
import Badge from "@/components/ui/Badge";

/** Click-to-play YouTube cover with a custom play button. */
export default function VideoCover({ videoUrl, title }: { videoUrl: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const videoId = getYtId(videoUrl) ?? "";
  const thumbnail = ytThumb(videoId);

  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden border border-line bg-ink group shadow-card">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={thumbnail}
            alt={`${title} video thumbnail`}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-ink/35 group-hover:bg-ink/25 transition-colors duration-300" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center cursor-pointer"
            aria-label={`Play ${title} walkthrough video`}
          >
            <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-paper flex items-center justify-center shadow-float transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-text group-hover:shadow-accent">
              <LuPlay
                size={26}
                className="fill-ink text-ink ml-1 group-hover:fill-paper group-hover:text-paper transition-colors"
                aria-hidden="true"
              />
            </span>
          </button>
          <Badge variant="dark" className="absolute bottom-4 left-5">
            Design walkthrough
          </Badge>
        </>
      )}
    </div>
  );
}
