import { SearchScreen } from '@/components/SearchScreen';

export default function VideosTab() {
  return (
    <SearchScreen
      entity="musicVideo"
      placeholder="Search music videos..."
      emptyLabel="Search for your favorite music videos"
      emptyIcon="video-camera"
      featuredTerm="Bruno Mars"
      featuredLabel="Featured Videos"
    />
  );
}
