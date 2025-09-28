import React, { useEffect, useRef, useState } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import { getSignedUrl, postAnalytics, getProgress, saveProgress } from '../services/api';
import { useParams } from 'react-router-dom';

export default function Player() {
  const { videoId } = useParams();
  const vRef = useRef(null);
  const playerRef = useRef(null);
  const [playlistUrl, setPlaylistUrl] = useState(null);
  const [error, setError] = useState(null);
  const [user] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));

  // Fetch signed HLS URL
  useEffect(() => {
    async function fetchSigned() {
      try {
        const r = await getSignedUrl(videoId);
        if (r && r.url) {
          setPlaylistUrl(r.url);
        } else {
          setError("Signed URL not found for video: " + videoId);
          console.error("getSignedUrl response:", r);
        }
      } catch (err) {
        setError("Failed to fetch signed URL: " + err.message);
      }
    }
    fetchSigned();
  }, [videoId]);

  // Setup video.js player
  useEffect(() => {
    if (!playlistUrl) return;
    if (playerRef.current) return;

    const p = videojs(vRef.current, {
      controls: true,
      preload: 'auto',
      fluid: true,
      sources: [{ src: playlistUrl, type: 'video/mp4' }  ]
    });

    // Analytics events
    p.on('play', () => postAnalytics({ videoId, event: 'play', time: Math.floor(p.currentTime()) }));
    p.on('pause', () => postAnalytics({ videoId, event: 'pause', time: Math.floor(p.currentTime()) }));
    p.on('ended', () => postAnalytics({ videoId, event: 'ended', time: Math.floor(p.currentTime()) }));

    // Resume last progress
    (async () => {
      try {
        const resp = await getProgress(videoId);
        if (resp && resp.lastTime) {
          p.one('loadedmetadata', () => p.currentTime(resp.lastTime));
        }
      } catch (err) {
        console.warn("getProgress failed:", err.message);
      }
    })();

    // Save progress every 10s
    const interval = setInterval(() => {
      if (!p.paused()) {
        saveProgress(videoId, Math.floor(p.currentTime()));
      }
    }, 10000);

    // Cleanup
    playerRef.current = p;
    return () => {
      clearInterval(interval);
      p.dispose();
      playerRef.current = null;
    };
  }, [playlistUrl, videoId]);

  return (
    <div style={{ padding: 20 }}>
      <h3>Watch: {videoId}</h3>

      {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}

      <div style={{ position: 'relative', maxWidth: 1600 }}>
        <div data-vjs-player>
          <video ref={vRef} className="video-js vjs-big-play-centered" playsInline />
        </div>

        {/* watermark */}
        {user && (
          <div
            style={{
              position: 'absolute',
              left: 10,
              top: 10,
              background: 'rgba(0,0,0,0.3)',
              color: '#fff',
              padding: '6px 10px',
              borderRadius: 6,
              pointerEvents: 'none',
              animation: 'float 6s ease-in-out infinite'
            }}
          >
            {user.email}
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0); }
          25% { transform: translate(6px, -3px); }
          50% { transform: translate(0, -6px); }
          75% { transform: translate(-6px, -3px); }
          100% { transform: translate(0,0); }
        }
      `}</style>
    </div>
  );
}
