import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { searchItunes } from '@/api/itunes';
import { colors, fonts, radius, shadow, spacing } from '@/theme';
import { ITunesResult, MediaKind } from '@/types';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  searchRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  inputWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: spacing.md,
    top: 16,
    zIndex: 1,
  },
  input: {
    height: 48,
    paddingLeft: spacing.xl + spacing.sm,
    paddingRight: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
    fontSize: 15,
    fontFamily: fonts.body,
    color: colors.text,
  },
  searchButton: {
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    ...shadow.glow,
  },
  searchButtonLabel: {
    color: 'white',
    fontFamily: fonts.labelBold,
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    fontFamily: fonts.label,
    marginBottom: spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: spacing.xl * 2,
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    fontFamily: fonts.label,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.md,
    ...shadow.card,
  },
  artwork: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
  },
  cardBody: {
    flex: 1,
  },
  trackName: {
    fontSize: 15,
    fontFamily: fonts.bodyBold,
    color: colors.text,
  },
  artistName: {
    fontSize: 13,
    fontFamily: fonts.label,
    color: colors.textMuted,
    marginTop: 2,
  },
  playChip: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
});

interface SearchScreenProps {
  entity: MediaKind;
  placeholder: string;
  emptyLabel: string;
  emptyIcon: string;
}

export function SearchScreen({ entity, placeholder, emptyLabel, emptyIcon }: SearchScreenProps) {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<ITunesResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!term.trim()) {
      setError('กรุณาระบุคำค้นหา');
      return;
    }
    setError('');
    setLoading(true);
    setSearched(true);
    try {
      const items = await searchItunes(term.trim(), entity);
      setResults(items);
    } catch {
      setError('ค้นหาไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setLoading(false);
    }
  };

  const openPreview = (item: ITunesResult) => {
    router.push({
      pathname: '/preview',
      params: {
        kind: entity,
        title: item.trackName,
        artist: item.artistName,
        artwork: item.artworkUrl100?.replace('100x100', '400x400') ?? '',
        previewUrl: item.previewUrl ?? '',
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.searchRow}>
          <View style={styles.inputWrap}>
            <FontAwesome
              name="search"
              size={16}
              color={colors.textMuted}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.input}
              value={term}
              onChangeText={setTerm}
              placeholder={placeholder}
              placeholderTextColor={colors.textMuted}
              returnKeyType="search"
              onSubmitEditing={handleSearch}
            />
          </View>
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonLabel}>ค้นหา</Text>
          </TouchableOpacity>
        </View>

        {!!error && <Text style={styles.errorText}>{error}</Text>}

        {loading ? (
          <ActivityIndicator style={{ marginTop: spacing.xl }} color={colors.primary} />
        ) : (
          <FlatList
            data={results}
            keyExtractor={(item) => String(item.trackId)}
            contentContainerStyle={{ paddingBottom: 90 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.card} onPress={() => openPreview(item)}>
                <Image
                  style={styles.artwork}
                  source={item.artworkUrl100}
                  contentFit="cover"
                  transition={150}
                />
                <View style={styles.cardBody}>
                  <Text style={styles.trackName} numberOfLines={1}>
                    {item.trackName}
                  </Text>
                  <Text style={styles.artistName} numberOfLines={1}>
                    {item.artistName}
                  </Text>
                </View>
                <View style={styles.playChip}>
                  <FontAwesome name="play" size={14} color={colors.primary} />
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              searched ? (
                <View style={styles.emptyState}>
                  <FontAwesome name="frown-o" size={32} color={colors.textMuted} />
                  <Text style={styles.emptyText}>ไม่พบผลลัพธ์</Text>
                </View>
              ) : (
                <View style={styles.emptyState}>
                  <FontAwesome name={emptyIcon as any} size={32} color={colors.textMuted} />
                  <Text style={styles.emptyText}>{emptyLabel}</Text>
                </View>
              )
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
