import { SearchScreen } from '@/components/SearchScreen';

export default function VideosTab() {
  return (
    <SearchScreen
      entity="musicVideo"
      placeholder="ค้นหามิวสิควิดีโอ..."
      emptyLabel="ค้นหามิวสิควิดีโอที่คุณชื่นชอบ"
      emptyIcon="video-camera"
    />
  );
}
