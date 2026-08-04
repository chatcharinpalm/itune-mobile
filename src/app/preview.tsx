import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radius, shadow, spacing } from '@/theme';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
  },
  artwork: {
    width: 220,
    height: 220,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    marginTop: spacing.lg,
    ...shadow.glow,
  },
  video: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: radius.lg,
    backgroundColor: '#000',
    marginTop: spacing.lg,
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.display,
    color: colors.text,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  artist: {
    fontSize: 15,
    fontFamily: fonts.label,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xl,
    ...shadow.card,
  },
  unavailable: {
    marginTop: spacing.xl,
    color: colors.textMuted,
    fontSize: 14,
    fontFamily: fonts.label,
  },
});

export default function Preview() {
  const params = useLocalSearchParams<{
    kind: string;
    title: string;
    artist: string;
    artwork: string;
    previewUrl: string;
  }>();

  if (params.kind === 'musicVideo') {
    return <VideoPreview {...params} />;
  }
  return <SongPreview {...params} />;
}

function SongPreview({
  title,
  artist,
  artwork,
  previewUrl,
}: {
  title: string;
  artist: string;
  artwork: string;
  previewUrl: string;
}) {
  const player = useAudioPlayer(previewUrl || null);
  const status = useAudioPlayerStatus(player);

  const togglePlay = () => {
    if (status.playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image source={artwork} style={styles.artwork} contentFit="cover" transition={150} />
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {artist}
        </Text>

        {previewUrl ? (
          <TouchableOpacity style={styles.playButton} onPress={togglePlay}>
            <FontAwesome name={status.playing ? 'pause' : 'play'} size={26} color="white" />
          </TouchableOpacity>
        ) : (
          <Text style={styles.unavailable}>No audio preview available for this song</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

function VideoPreview({
  title,
  artist,
  previewUrl,
}: {
  title: string;
  artist: string;
  previewUrl: string;
}) {
  const player = useVideoPlayer(previewUrl || null, (p) => {
    p.play();
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {previewUrl ? (
          <VideoView
            player={player}
            style={styles.video}
            nativeControls
            fullscreenOptions={{ enable: true }}
          />
        ) : (
          <Text style={styles.unavailable}>No video preview available for this item</Text>
        )}
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {artist}
        </Text>
      </View>
    </SafeAreaView>
  );
}
