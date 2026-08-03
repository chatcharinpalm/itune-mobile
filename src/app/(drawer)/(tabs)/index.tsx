import { SearchScreen } from '@/components/SearchScreen';

export default function SongsTab() {
  return (
    <SearchScreen
      entity="song"
      placeholder="ค้นหาศิลปิน, เพลง, อัลบั้ม..."
      emptyLabel="ค้นหาเพลงที่คุณชื่นชอบ"
      emptyIcon="music"
    />
  );
}
