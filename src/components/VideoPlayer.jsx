"use client";
// src/components/VideoPlayer.jsx
// Self-hosted video (.mp4) with a custom play button.
// Idle: the video fills its container (object-cover, cropped from the top so heads stay in view)
//       and loops silently in the background,
//       with a white circle + gold play icon in the center.
// After clicking play: restarts from the beginning with sound and controls, and shows the
//       whole video (object-contain) so nothing is cropped while it's being watched.

import React, { useEffect, useRef, useState } from 'react';

export default function VideoPlayer({ src, poster, title = 'Video', className = '', focus = 'top' }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Silent background preview, skipped for visitors who prefer reduced motion
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
      video.muted = true;
      video.play().catch(() => {}); // some browsers block autoplay; the poster shows instead
    }
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    video.loop = false;
    video.controls = true;
    video.play().catch(() => {});
    setIsPlaying(true);
  };

  // When the full video finishes, go back to the silent looping preview
  const handleEnded = () => {
    const video = videoRef.current;
    if (!video || !isPlaying) return;
    video.controls = false;
    video.muted = true;
    video.loop = true;
    video.currentTime = 0;
    video.play().catch(() => {});
    setIsPlaying(false);
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-P1-Navy ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onEnded={handleEnded}
        aria-label={title}
        className={`absolute inset-0 w-full h-full transition-all duration-300 ${isPlaying ? 'object-contain' : 'object-cover'}`}
        style={{ objectPosition: isPlaying ? 'center' : focus }}
      />

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors cursor-pointer"
        >
          <span className="flex items-center justify-center size-16 lg:size-24 rounded-full bg-white shadow-lg transition-transform duration-300 group-hover:scale-110">
            {/* Gold play triangle, nudged right so it looks optically centered */}
            <svg viewBox="0 0 24 24" className="w-6 h-6 lg:w-9 lg:h-9 ml-1 text-P2-Gold" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}