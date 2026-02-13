import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import MyntraLogo from '../MyntraLogo';
import { useTheme } from '../../src/hooks/useTheme';

const PremiumHeader = ({ onMenuPress, hideRightIcons }) => { // Accept hideRightIcons prop
  const { theme } = useTheme();
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [70, 50], // Adjusted for a more compact header
    extrapolate: 'clamp',
  });

  const logoScale = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={[styles.container, { height: headerHeight, backgroundColor: theme.primary, borderBottomColor: theme.secondary }]}>
      <View style={styles.left}>
        <Pressable onPress={onMenuPress} style={styles.menuIconContainer}>
          <Feather name="menu" size={24} color={theme.text} />
        </Pressable>
        <Animated.View style={{ transform: [{ scale: logoScale }] }}>
          <MyntraLogo style={{ width: 80, height: 40 }} />
        </Animated.View>
      </View>
      <View style={styles.center}>
        <BlurView intensity={90} style={styles.searchBar}>
          <Feather name="search" size={20} color={theme.text} />
          <Text style={[styles.searchText, { color: theme.text }]}>Search for products</Text>
        </BlurView>
      </View>
      {!hideRightIcons && ( // Conditionally render right icons
        <View style={styles.right}>
          <Pressable>
            <Feather name="heart" size={24} color={theme.text} style={styles.icon} />
          </Pressable>
          <Pressable>
            <Feather name="shopping-bag" size={24} color={theme.text} style={styles.icon} />
            <View style={[styles.cartBadge, { backgroundColor: theme.accent }]}>
              <Text style={[styles.cartBadgeText, { color: theme.primary }]}>3</Text>
            </View>
          </Pressable>
        </View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    marginRight: 10,
  },
  center: {
    flex: 1,
    paddingHorizontal: 15,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  searchText: {
    marginLeft: 10,
    fontSize: 16,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: 20,
  },
  cartBadge: {
    position: 'absolute',
    right: -8,
    top: -4,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default PremiumHeader;