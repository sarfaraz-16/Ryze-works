import React from "react";
import { Film, ImageIcon } from "lucide-react";

interface ProjectGalleryProps {
  gallery?: string[];
  title: string;
}

const isVideoUrl = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ gallery = [], title }) => {
  const remoteItems = gallery.filter((url) => typeof url === "string" && url.startsWith("http"));
  if (remoteItems.length === 0) return null;

  const images = remoteItems.filter((url) => !isVideoUrl(url));
  const videos = remoteItems.filter(isVideoUrl);

  return (
    <section className="my-14 space-y-10">
      {images.length > 0 && (
        <div>
          <div className="text-[11px] font-mono text-[#B896FF] uppercase tracking-widest mb-4 font-medium flex items-center gap-2">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>CAMPAIGN CREATIVES &amp; DESIGN DELIVERABLES ({images.length})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {images.map((url, idx) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-violet-500/40 bg-[#0B0813]/85 shadow-xl transition-colors duration-200 flex items-center justify-center p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`${title} creative deliverable ${idx + 1}`}
                  loading="lazy"
                  className="w-full aspect-[4/5] object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {videos.length > 0 && (
        <div>
          <div className="text-[11px] font-mono text-[#B896FF] uppercase tracking-widest mb-4 font-medium flex items-center gap-2">
            <Film className="w-3.5 h-3.5" />
            <span>SHORT-FORM VIDEO REELS &amp; PRODUCTION ({videos.length})</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {videos.map((url, idx) => (
              <div
                key={url}
                className="rounded-2xl overflow-hidden border border-white/10 hover:border-violet-500/40 bg-[#070411] p-3 shadow-xl transition-colors duration-200 flex items-center justify-center"
              >
                <video
                  src={url}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${title} video reel ${idx + 1}`}
                  className="w-full h-auto max-h-[460px] rounded-xl bg-black object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;
