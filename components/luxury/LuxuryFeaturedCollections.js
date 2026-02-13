import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image, Dimensions } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const featuredCollectionsData = [
  {
    id: '1',
    title: 'The Editor\'s Curation',
    subtitle: 'Handpicked styles for the discerning few',
    image: 'https://via.placeholder.com/300x200/5C4033/FFFFFF?text=Editor%27s+Pick', // Darker elegant placeholder
    targetScreen: 'ViewAllProductsScreen', // Example
  },
  {
    id: '2',
    title: 'Boutique A-Z',
    subtitle: 'Discover exclusive designer boutiques',
    image: 'https://via.placeholder.com/300x200/808080/FFFFFF?text=Boutique+A-Z', // Grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen', // Example
  },
  {
    id: '3',
    title: 'New Season Arrivals',
    subtitle: 'Fresh off the runway',
    image: 'https://via.placeholder.com/300x200/A9A9A9/FFFFFF?text=New+Arrivals', // Lighter grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen', // Example
  },
  {
    id: '4',
    title: 'Vintage & Archival',
    subtitle: 'Timeless pieces with a story',
    image: 'https://via.placeholder.com/300x200/4F4F4F/FFFFFF?text=Vintage', // Dark grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen', // Example
  },
];

const getStyles = (theme) => StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: 'black', // Luxury screen always has black background
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'gold', // Luxury accent color
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 10, // Add horizontal padding
  },
  collectionCard: {
    width: (width / 2) - 15, // Half screen width minus padding
    backgroundColor: '#1a1a1a', // Dark card background
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: 'gold',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginHorizontal: 5, // Space between cards
  },
  collectionImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  textContainer: {
    padding: 10,
  },
  collectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'silver',
    marginBottom: 5,
  },
  collectionSubtitle: {
    fontSize: 12,
    color: '#aaa',
  },
});

const LuxuryFeaturedCollections = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const renderItem = ({ item }) => (
    <Pressable style={styles.collectionCard} onPress={() => navigation.navigate(item.targetScreen, { title: item.title, searchTerm: item.title })}>
      <Image source={{ uri: item.image }} style={styles.collectionImage} />
      <View style={styles.textContainer}>
        <Text style={styles.collectionTitle}>{item.title}</Text>
        <Text style={styles.collectionSubtitle}>{item.subtitle}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Featured Collections</Text>
      <FlatList
        data={featuredCollectionsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2} // Grid layout
        scrollEnabled={false} // Disable inner scroll for aesthetic
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

export default LuxuryFeaturedCollections;
