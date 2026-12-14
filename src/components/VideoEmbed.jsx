// src/components/VideoEmbed.jsx
// One component for any video source. Paste a URL and it picks the right player:
//   Instagram post/reel  → https://www.instagram.com/reel/ABC123/
//   YouTube              → https://www.youtube.com/watch?v=ABC123 or https://youtu.be/ABC123
//   Vimeo                → https://vimeo.com/123456789
//   Direct video file    → /assets/videos/drift-heloc.mp4 (or any .mp4/.webm URL)
// To swap the video later, change HERO_VIDEO_URL in src/data/heroVideo.js. Nothing else.

import React from 'react';
import VideoPlayer from './VideoPlayer';

function getVideoSource(url) {
  if (!url) return null;

  // Instagram: /p/ID, /reel/ID or /reels/ID
  const ig = url.match(/instagram\.com\/(p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
  if (ig) {
    const kind = ig[1] === 'reels' ? 'reel' : ig[1];
    return {
      type: 'iframe',
      src: `https://www.instagram.com/${kind}/${ig[2]}/embed`,
      orientation: 'portrait',
    };
  }

  // YouTube: watch?v=ID, youtu.be/ID, /shorts/ID, /embed/ID
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (yt) {
    return {
      type: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1&playsinline=1`,
      orientation: url.includes('/shorts/') ? 'portrait' : 'landscape',
    };
  }

  // Vimeo: vimeo.com/ID
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeo[1]}?title=0&byline=0&portrait=0`,
      orientation: 'landscape',
    };
  }

  // Direct video file
  if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) {
    return { type: 'file', src: url, orientation: 'landscape' };
  }

  return null;
}

export default function VideoEmbed({
  url,
  title = 'Drift Financial video',
  poster,              // optional thumbnail for direct video files
  orientation,         // optional override: 'portrait' | 'landscape'
  fill = false,        // true: fill the whole container (used in the hero)
  className = '',
}) {
  const source = getVideoSource(url);
  if (!source) return null;

  // Self-hosted video filling its container, with the custom play button
  if (source.type === 'file' && fill) {
    return <VideoPlayer src={source.src} poster={poster} title={title} className={className} />;
  }

  const isPortrait = (orientation || source.orientation) === 'portrait';

  // Portrait (9:16, e.g. Instagram reels) sits centered in the frame;
  // landscape (16:9) fills the width.
  const frameClass = isPortrait
    ? 'h-full max-h-[640px] aspect-[9/16] mx-auto'
    : 'w-full aspect-video';

  return (
    <div className={`w-full h-full flex items-center justify-center ${className}`}>
      <div className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] bg-P1-Navy shadow-md ${frameClass}`}>
        {source.type === 'file' ? (
          <video
            src={source.src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <iframe
            src={source.src}
            title={title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            scrolling="no"
            className="absolute inset-0 w-full h-full border-0"
          />
        )}
      </div>
    </div>
  );
}