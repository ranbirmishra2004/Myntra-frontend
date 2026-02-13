import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import MyntraLogo from '../MyntraLogo';
import { useTheme } from '../../src/hooks/useTheme';

const ExploreHeader = ({ logoSource }) => {
  const { theme } = useTheme();

  return (
    <BlurView intensity={95} style={[styles.container, { backgroundColor: theme.primary }]}>
      {logoSource ? (
        <Image source={logoSource} style={{ width: 30, height: 40, resizeMode: 'contain' }} />
      ) : (
        <MyntraLogo style={{ width: 80, height: 40 }} />
      )}
      <Pressable style={[styles.searchBar, { backgroundColor: theme.secondary }]}>
        <Feather name="search" size={20} color={theme.text} />
        <Text style={[styles.searchText, { color: theme.text }]}>Search brands, trends & styles</Text>
      </Pressable>
      <View style={styles.icons}>
        <Pressable>
          <Feather name="heart" size={24} color={theme.text} style={styles.icon} />
        </Pressable>
        <Pressable>
          <Feather name="bell" size={24} color={theme.text} style={styles.icon} />
        </Pressable>
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 40,
    paddingBottom: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 1,
    borderRadius: 20,
    marginHorizontal: 10,
  },
  searchText: {
    marginLeft: 10,
    fontSize: 16,
  },
  icons: {
    flexDirection: 'row',
  },
  icon: {
    marginLeft: 20,
  },
});

export default ExploreHeader;