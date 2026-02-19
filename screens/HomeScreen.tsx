import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import Header from '../components/Header';
import AlbumCard from '../components/AlbumCard';
import { mockTracks, mockPlaylists, recentlyPlayed } from '../constants/mockData';

const { width: screenWidth } = Dimensions.get('window');

interface HomeScreenProps {
  onTrackPress: (trackIndex: number) => void;
  onPlaylistPress: (playlistId: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  onTrackPress,
  onPlaylistPress,
}) => {
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderSectionHeader = (title: string, action?: () => void) => (
    <View style={styles.sectionHeader}>
      <Text style={[Typography.h3, styles.sectionTitle]}>{title}</Text>
      {action && (
        <Text style={[Typography.caption, styles.viewAll]} onPress={action}>
          View All
        </Text>
      )}
    </View>
  );

  const renderRecentlyPlayed = () => (
    <View style={styles.section}>
      {renderSectionHeader('Recently Played')}
      <FlatList
        data={recentlyPlayed}
        renderItem={({ item, index }) => (
          <AlbumCard
            id={item.id}
            title={item.title}
            artworkUrl={item.artworkUrl}
            subtitle={item.artist}
            onPress={() => onTrackPress(index)}
            size="small"
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalListContent}
      />
    </View>
  );

  const renderYourPlaylists = () => (
    <View style={styles.section}>
      {renderSectionHeader('Your Playlists')}
      <FlatList
        data={mockPlaylists.slice(0, 3)}
        renderItem={({ item }) => (
          <AlbumCard
            id={item.id}
            title={item.title}
            artworkUrl={item.artworkUrl}
            subtitle={`${item.trackCount} songs`}
            onPress={() => onPlaylistPress(item.id)}
            size="small"
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalListContent}
      />
    </View>
  );

  const renderFavorites = () => (
    <View style={styles.section}>
      {renderSectionHeader('Favorites')}
      <FlatList
        data={mockTracks.slice(2, 5)}
        renderItem={({ item, index }) => (
          <AlbumCard
            id={item.id}
            title={item.title}
            artworkUrl={item.artworkUrl}
            subtitle={item.artist}
            onPress={() => onTrackPress(index + 2)}
            size="small"
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalListContent}
      />
    </View>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={[Colors.background, '#0F1826']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Header />

          {renderRecentlyPlayed()}
          {renderYourPlaylists()}
          {renderFavorites()}

          {/* Empty space for mini player */}
          <View style={{ height: 100 }} />
        </ScrollView>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 0,
  },
  section: {
    marginVertical: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    color: Colors.textPrimary,
  },
  viewAll: {
    color: Colors.accent,
    fontWeight: '600',
  },
  horizontalListContent: {
    paddingHorizontal: Spacing.lg,
  },
});

export default HomeScreen;
