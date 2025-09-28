import React from 'react';
import { Link } from 'react-router-dom';

export default function Catalog(){
  // simple static catalog for demo
  const videos = [
    { id: 'myvideo', title: 'Protected Video (login required)' },
    { id: 'trailer', title: 'Trailer (public HLS, unencrypted)' }
  ];
  return (
    <div style={{padding:20}}>
      <h2>Catalog</h2>
      <ul>
        {videos.map(v => (
          <li key={v.id}>
            <Link to={v.id === 'trailer' ? `http://localhost:4000/hls/trailer/master.m3u8` : `/player/${v.id}`}>
              {v.title}
            </Link>
          </li>
        ))}
      </ul>
      <p>Note: Trailer uses a public HLS URL and can be viewed without login.</p>
    </div>
  );
}
