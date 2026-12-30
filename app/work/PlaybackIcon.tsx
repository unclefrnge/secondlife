type Icon = 'play' | 'pause' | 'cancel' | 'retry' | 'shuffle' | 'repeat' | 'queue' | 'add' | 'remove' | 'back' | 'previous' | 'next' | 'volume' | 'fullscreen' | 'controls';
export function PlaybackIcon({ name }: { name: Icon }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {name === 'play' && <path d="M7.5 4.2 20 12 7.5 19.8Z" fill="currentColor" stroke="none" />}
    {name === 'pause' && <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" stroke="none" />}
    {name === 'cancel' && <rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" stroke="none"/>}
    {name === 'retry' && <path d="M20 10a8 8 0 1 0-1.5 7.5M20 4v6h-6"/>}
    {name === 'shuffle' && <><path d="M3 6h2c5 0 8 12 13 12h3m-4-4 4 4-4 4M3 18h2c2 0 4-2.4 5.6-4.8M13 8.6C14.5 6.9 16 6 18 6h3m-4-4 4 4-4 4" /></>}
    {name === 'repeat' && <><path d="M4 12V9a4 4 0 0 1 4-4h11m-3-3 3 3-3 3M20 12v3a4 4 0 0 1-4 4H5m3 3-3-3 3-3" /></>}
    {name === 'queue' && <><path d="M3 6h18M3 12h13M3 18h8"/><path d="m16 16 5 3-5 3z" fill="currentColor" stroke="none"/></>}
    {name === 'add' && <path d="M3 5h15M3 10h11M3 15h6m8-2v8m-4-4h8" />}
    {name === 'controls' && <path d="M4 7h16M4 17h16M8 4v6m8 4v6" />}
    {name === 'previous' && <path d="M5 5h2v14H5zm13 0L8 12l10 7z" fill="currentColor" stroke="none" />}
    {name === 'next' && <path d="M17 5h2v14h-2zM6 5l10 7-10 7z" fill="currentColor" stroke="none" />}
    {name === 'volume' && <path d="M3 10h3l5-4v12l-5-4H3zm12-1c2 2 2 4 0 6m3-9c4 3 4 9 0 12" />}
    {name === 'fullscreen' && <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />}
    {name === 'remove' && <path d="M6 12h12" />}
    {name === 'back' && <path d="m14.5 5-7 7 7 7" />}
  </svg>;
}
