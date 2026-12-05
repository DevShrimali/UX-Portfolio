import { LuFileText, LuGlobe, LuImages, LuPlay } from "react-icons/lu";
import type { Project } from "@/data/projects";

/**
 * Compact icon indicators overlaid on project thumbnails to communicate
 * at a glance whether a project includes a full case study, live link,
 * gallery images, or a video walkthrough.
 */
export default function ProjectMediaBadges({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const hasFullCaseStudy = Boolean(project.behanceUrl);
  const hasLiveLink = Boolean(project.websiteUrl || project.appStoreUrl);
  const imageCount = project.gallery.length;
  const hasVideo = Boolean(project.video);

  if (!hasFullCaseStudy && !hasLiveLink && imageCount === 0 && !hasVideo) {
    return null;
  }

  const iconSize = compact ? 12 : 13;

  return (
    <div
      className={`absolute z-20 flex items-center gap-2 rounded-full bg-surface/85 backdrop-blur-md border border-white/15 text-paper shadow-pill ${
        compact ? "bottom-2.5 right-2.5 px-2.5 py-1" : "bottom-4 right-4 px-3 py-1.5"
      }`}
      aria-label={[
        hasFullCaseStudy && "Full case study",
        hasLiveLink && "Live product",
        imageCount > 0 && `${imageCount} ${imageCount === 1 ? "image" : "images"}`,
        hasVideo && "Video walkthrough",
      ]
        .filter(Boolean)
        .join(", ")}
    >
      {hasFullCaseStudy && (
        <span
          title="Full case study"
          className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-paper/95"
        >
          <LuFileText size={iconSize} className="text-accent-on-dark shrink-0" aria-hidden="true" />
          {!compact && <span className="hidden sm:inline">Case Study</span>}
        </span>
      )}

      {hasLiveLink && (
        <span
          title={project.appStoreUrl ? "Live on Play Store" : "Live website"}
          className="inline-flex items-center text-paper/90"
        >
          <LuGlobe size={iconSize} aria-hidden="true" />
        </span>
      )}

      {imageCount > 0 && (
        <span
          title={`${imageCount} ${imageCount === 1 ? "gallery image" : "gallery images"}`}
          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-paper/95"
        >
          <LuImages size={iconSize} aria-hidden="true" />
          <span>{imageCount}</span>
        </span>
      )}

      {hasVideo && (
        <span
          title="Video walkthrough"
          className="inline-flex items-center text-accent-on-dark"
        >
          <LuPlay size={iconSize} className="fill-current" aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
