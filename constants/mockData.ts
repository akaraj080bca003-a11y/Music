import { Track, Playlist } from '../types';

export const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Luna Echo',
    album: 'Nocturnal',
    duration: 243,
    artworkUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    isPlaying: true,
  },
  {
    id: '2',
    title: 'Electric Pulse',
    artist: 'Neon Synthwave',
    album: 'Neon Nights',
    duration: 267,
    artworkUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    title: 'Crystal Waters',
    artist: 'Ambient Flows',
    album: 'Serene Horizons',
    duration: 312,
    artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    title: 'Stellar Journey',
    artist: 'Cosmic Voyager',
    album: 'Space Odyssey',
    duration: 298,
    artworkUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    title: 'Neon Vibes',
    artist: 'Digital Dreams',
    album: 'Cyber Reality',
    duration: 254,
    artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop',
  },
  {
    id: '6',
    title: 'Ocean Breeze',
    artist: 'Coastal Melodies',
    album: 'Beach Sunset',
    duration: 287,
    artworkUrl: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop',
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    title: 'Late Night Favorites',
    artworkUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    trackCount: 24,
  },
  {
    id: '2',
    title: 'Workout Mix',
    artworkUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    trackCount: 18,
  },
  {
    id: '3',
    title: 'Focus & Chill',
    artworkUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop',
    trackCount: 32,
  },
  {
    id: '4',
    title: 'Party Vibes',
    artworkUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=300&h=300&fit=crop',
    trackCount: 42,
  },
];

export const recentlyPlayed: Track[] = mockTracks.slice(0, 4);
