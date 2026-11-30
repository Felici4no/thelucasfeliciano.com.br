'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import a from '@/app/practice.module.css';

const records = [
  { title: 'better late than never (Deluxe Edition)', artist: 'Felica — The Impossible', artwork: 'spotify-album', source: 'Spotify', url: 'https://open.spotify.com/album/5joqxUWpyZ2x42Ntp2Iyhn', embed: 'https://open.spotify.com/embed/album/5joqxUWpyZ2x42Ntp2Iyhn' },
  { title: 'Miles & Melodies', artist: 'Lucas Feliciano', artwork: 'miles-melodies', source: 'SoundCloud', url: 'https://soundcloud.com/olucasfeliciano/sets/miles-melodies', playlist: '2040297846' },
  { title: 'Ultimamente (deluxe)', artist: 'Lucas Feliciano', artwork: 'ultimamente-deluxe', source: 'SoundCloud', url: 'https://soundcloud.com/olucasfeliciano/sets/ultimamente-deluxe', playlist: '1835359629' },
  { title: 'Frui Vita', artist: 'By Lucas Feliciano', artwork: 'frui-vita', source: 'SoundCloud', url: 'https://soundcloud.com/bylucasfeliciano/sets/frui-vita', playlist: '1669560079' },
  { title: 'Van Gogh Vibes', artist: 'IMPossible Lo-fi', artwork: 'van-gogh-vibes', source: 'SoundCloud', url: 'https://soundcloud.com/im-possible-here/sets/van-gogh-vibes', playlist: '1564805326' },
  { title: 'Utópico?', artist: 'Jovem Triste, Persiste', artwork: 'utopico', source: 'SoundCloud', url: 'https://soundcloud.com/jovem_persiste/sets/utopico', playlist: '1383402655' },
  { title: 'IMP', artist: 'IMPossible', artwork: 'imp', source: 'SoundCloud', url: 'https://soundcloud.com/morefeli/sets/imp', playlist: '1517682346' },
  { title: 'Soundtracks for Epic Moments', artist: 'Playlist', artwork: 'spotify-playlist', source: 'Spotify', url: 'https://open.spotify.com/playlist/1QJPBsMEXmrojedukTZrJY', embed: 'https://open.spotify.com/embed/playlist/1QJPBsMEXmrojedukTZrJY' },
] as const;

type Record = typeof records[number];
function playerUrl(record: Record) {
  return 'playlist' in record
    ? `https://w.soundcloud.com/player/?url=${encodeURIComponent('https://api.soundcloud.com/playlists/' + record.playlist)}&auto_play=true&show_artwork=true&show_comments=false&show_user=true&show_reposts=false&color=%23cf0000`
    : record.embed + '?theme=0';
}

export function MusicShelf() {
  const [active, setActive] = useState<Record | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <>
      <div className={a.musicGrid}>
        {records.map(record => (
          <button key={record.artwork} type="button" className={a.musicCard} onClick={() => { setActive(record); setCollapsed(false); }} aria-pressed={active?.artwork === record.artwork} aria-label={`Listen to ${record.title}`}>
            <div className={a.albumCover}>
              <Image src={`/music/${record.artwork}.${record.artwork === 'spotify-playlist' ? 'webp' : 'jpg'}`} alt={`Artwork for ${record.title}`} width={500} height={500} unoptimized/>
              <span className={a.playMark} aria-hidden="true">{active?.artwork === record.artwork ? '♪' : '▶'}</span>
            </div>
            <strong>{record.title}</strong>
            <small>{record.artist} · {record.source}</small>
          </button>
        ))}
      </div>
      <div className={a.musicFoot}><span>Choose a record. Keep scrolling.</span><a href="https://www.youtube.com/@Felica-The-Impossible/releases" target="_blank" rel="noreferrer">More music ↗</a></div>
      {active && createPortal(
        <aside className={a.player} aria-label="Music player">
          <div className={a.playerHead}>
            <div><span>♪ NOW SELECTED</span><strong>{active.title}</strong></div>
            <div className={a.playerButtons}><button type="button" onClick={() => setCollapsed(value => !value)} aria-label={collapsed ? "Expand player" : "Minimize player"} aria-expanded={!collapsed}>{collapsed ? "+" : "−"}</button><button type="button" onClick={() => setActive(null)} aria-label="Close player and stop music">×</button></div>
          </div>
          <div className={collapsed ? a.playerCollapsed : a.playerContent} aria-hidden={collapsed} inert={collapsed}><iframe key={active.artwork} src={playerUrl(active)} title={`Music player — ${active.title}`} height={active.source === 'Spotify' ? 152 : 166} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="eager" allowFullScreen/>
          <a href={active.url} target="_blank" rel="noreferrer">Open in {active.source} ↗</a></div>
        </aside>,
        document.body
      )}
    </>
  );
}
