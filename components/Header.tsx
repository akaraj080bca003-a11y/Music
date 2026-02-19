import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import { getGreeting } from '../utils/helpers';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

interface HeaderProps {
  greeting?: string;
  onProfilePress?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  greeting,
  onProfilePress,
}) => {
  const displayGreeting = greeting || getGreeting();

  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Text style={[Typography.h2, styles.greeting]}>
          {displayGreeting}
        </Text>
        <Text style={[Typography.caption, styles.date]}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.profileButton}
        onPress={onProfilePress}
        activeOpacity={0.7}
      >
        <View style={styles.profileIcon}>
          <MaterialIcons name="person" size={24} color={Colors.accent} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.background,
  },
  leftContainer: {
    flex: 1,
  },
  greeting: {
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  date: {
    color: Colors.textSecondary,
  },
  profileButton: {
    marginLeft: Spacing.md,
  },
  profileIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: `${Colors.accent}20`,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: `${Colors.accent}40`,
  },
});

export default Header;
