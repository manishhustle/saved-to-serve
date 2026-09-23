import React, { useState } from "react";
import { Play, Video, ExternalLink, AlertCircle } from "lucide-react";

interface TestimonyVideoPlayerProps {
  videoUrl: string;
  poster?: string;
  title?: string;
  className?: string;
  autoPlay?: boolean;
}

export function parseVideoSource(url: string): {
  type: "youtube" | "vimeo" | "direct";
  embedUrl: string;
} {
  if (!url) return { type: "direct", embedUrl: "" };

  const clean = url.trim();

  // YouTube match: watch?v=..., youtu.be/..., embed/...
  const ytMatch = clean.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    return {
      type: "youtube",
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`,
    };
  }

  // Vimeo match: vimeo.com/123456789
  const vimeoMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
    };
  }

  return {
    type: "direct",
    embedUrl: clean,
  };
}

export const TestimonyVideoPlayer: React.FC<TestimonyVideoPlayerProps> = ({
  videoUrl,
  poster,
  title = "Testimony Video",
  className = "",
}) => {
  const [hasError, setHasError] = useState(false);
  const parsed = parseVideoSource(videoUrl);

  if (!videoUrl) return null;

  if (hasError) {
    return (
      <div className={`rounded-2xl border border-sand dark:border-ivory/20 bg-champagne/40 dark:bg-obsidian-surface/60 p-4 text-center space-y-2 ${className}`}>
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-headings dark:text-ivory">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          <span>Unable to embed this video directly</span>
        </div>
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-emerald-accent dark:text-gold-warm font-semibold underline hover:opacity-80"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Open Video in New Tab</span>
        </a>
      </div>
    );
  }

  if (parsed.type === "youtube" || parsed.type === "vimeo") {
    return (
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md border border-sand dark:border-ivory/15 ${className}`}>
        <iframe
          src={parsed.embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-md border border-sand dark:border-ivory/15 group ${className}`}>
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        src={parsed.embedUrl}
        onError={() => setHasError(true)}
        className="w-full h-full object-contain bg-black"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default TestimonyVideoPlayer;
