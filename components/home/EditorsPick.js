import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';
import ImageAssets from '../../utils/imageAssets';

const EditorsPick = ({ navigation }) => {
  const { theme } = useTheme(); // Use useContext to access theme

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Editor\'s Pick' });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <SectionHeader title="Editor's Pick" onViewAll={handleViewAll} />
      <Pressable activeOpacity={0.8} style={styles.imageContainer} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: 'Editor\'s Pick' })}>
      <Image
        source={ImageAssets.BannersImages?.banner3_1}
        style={styles.image}
      />
      <View style={styles.overlay}>
        <Text style={[styles.title, { color: theme.text }]}>Editor's Pick</Text>
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>Seasonal Highlights</Text>
      </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 15,
    left: 15,
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    fontFamily: 'serif', // Keep original font if desired
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'serif', // Keep original font if desired
  },
});

export default EditorsPick;