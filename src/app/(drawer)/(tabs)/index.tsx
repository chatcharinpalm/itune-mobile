import { SearchScreen } from '@/components/SearchScreen';

export default function SongsTab() {
  return (
    <SearchScreen
      entity="song"
      placeholder="Search artist, song, album..."
      emptyLabel="Search for your favorite songs"
      emptyIcon="music"
      featuredTerm="Taylor Swift"
      featuredLabel="Featured Songs"
    />
  );
}
