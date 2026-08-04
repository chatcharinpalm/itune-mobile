import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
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
  featuredSection: {
    width: '100%',
    marginTop: spacing.lg,
  },
  featuredLabel: {
    alignSelf: 'flex-start',
    fontSize: 15,
    fontFamily: fonts.bodyBold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  featuredCard: {
    width: 130,
    marginRight: spacing.md,
  },
  featuredArtwork: {
    width: 130,
    height: 130,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadow.card,
  },
  featuredTrackName: {
    fontSize: 13,
    fontFamily: fonts.bodyBold,
    color: colors.text,
    marginTop: spacing.xs,
  },
  featuredArtistName: {
    fontSize: 12,
    fontFamily: fonts.label,
    color: colors.textMuted,
    marginTop: 2,
  },
});

interface SearchScreenProps {
  entity: MediaKind;
  placeholder: string;
  emptyLabel: string;
  emptyIcon: string;
  featuredTerm?: string;
  featuredLabel?: string;
}

export function SearchScreen({
  entity,
  placeholder,
  emptyLabel,
  emptyIcon,
  featuredTerm,
  featuredLabel,
}: SearchScreenProps) {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState<ITunesResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [featured, setFeatured] = useState<ITunesResult[]>([]);

  useEffect(() => {
    if (!featuredTerm) return;
    searchItunes(featuredTerm, entity, 10)
      .then(setFeatured)
      .catch(() => {});
  }, [featuredTerm, entity]);

  const handleSearch = async () => {
    if (!term.trim()) {
      setError('Please enter a search term');
      return;
    }
    setError('');
    setLoading(true);
    setSearched(true);
    try {
      const items = await searchItunes(term.trim(), entity);
      setResults(items);
    } catch {
      setError('Search failed. Please try again.');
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
            <Text style={styles.searchButtonLabel}>Search</Text>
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
                  <Text style={styles.emptyText}>No results found</Text>
                </View>
              ) : (
                <View style={styles.emptyState}>
                  <FontAwesome name={emptyIcon as any} size={32} color={colors.textMuted} />
                  <Text style={styles.emptyText}>{emptyLabel}</Text>

                  {featured.length > 0 && (
                    <View style={styles.featuredSection}>
                      <Text style={styles.featuredLabel}>{featuredLabel}</Text>
                      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {featured.map((item) => (
                          <TouchableOpacity
                            key={item.trackId}
                            style={styles.featuredCard}
                            onPress={() => openPreview(item)}
                          >
                            <Image
                              style={styles.featuredArtwork}
                              source={item.artworkUrl100}
                              contentFit="cover"
                              transition={150}
                            />
                            <Text style={styles.featuredTrackName} numberOfLines={1}>
                              {item.trackName}
                            </Text>
                            <Text style={styles.featuredArtistName} numberOfLines={1}>
                              {item.artistName}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </View>
              )
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
