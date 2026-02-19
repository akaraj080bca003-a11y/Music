export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  artworkUrl: string;
  isPlaying?: boolean;
}

export interface Playlist {
  id: string;
  title: string;
  artworkUrl: string;
  trackCount: number;
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  queue: Track[];
  queueIndex: number;
}
