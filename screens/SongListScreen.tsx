import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SectionList,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import SongItem from '../components/SongItem';
import { mockTracks } from '../constants/mockData';
import { Track } from '../types';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface SongListScreenProps {
  currentTrackId?: string;
  onTrackPress: (trackIndex: number) => void;
  onBackPress: () => void;
}

const SongListScreen: React.FC<SongListScreenProps> = ({
  currentTrackId,
  onTrackPress,
  onBackPress,
}) => {
  const [fadeAnim] = React.useState(new Animated.Value(0));

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={onBackPress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <MaterialIcons name="chevron-left" size={28} color={Colors.accent} />
      </TouchableOpacity>
      <Text style={[Typography.h3, styles.headerTitle]}>All Songs</Text>
      <View style={{ width: 28 }} />
    </View>
  );

  const renderSongItem = ({ item, index }: { item: Track; index: number }) => (
    <SongItem
      track={item}
      isPlaying={item.id === currentTrackId}
      onPress={() => onTrackPress(index)}
      onMenuPress={() => {}}
    />
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={[Colors.background, '#0F1826']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        {renderHeader()}

        <FlatList
          data={mockTracks}
          renderItem={renderSongItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          scrollEventThrottle={16}
        />

        {/* Empty space for mini player */}
        <View style={{ height: 100 }} />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    paddingTop: Spacing.xl,
    backgroundColor: `${Colors.background}99`,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    color: Colors.textPrimary,
  },
  listContent: {
    paddingVertical: Spacing.md,
  },
});

export default SongListScreen;
