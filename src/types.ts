export type MediaKind = 'song' | 'musicVideo';

export interface ITunesResult {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName?: string;
  artworkUrl100?: string;
  previewUrl?: string;
  trackTimeMillis?: number;
  kind?: string;
  trackViewUrl?: string;
}

export interface ITunesSearchResponse {
  resultCount: number;
  results: ITunesResult[];
}
