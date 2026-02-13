import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const luxeCategoriesData = [
  {
    id: '1',
    title: 'Watches',
    image: 'https://via.placeholder.com/150/B8860B/FFFFFF?text=Watches', // Gold themed placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Watches',
  },
  {
    id: '2',
    title: 'Handbags',
    image: 'https://via.placeholder.com/150/C0C0C0/000000?text=Handbags', // Silver themed placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Handbags',
  },
  {
    id: '3',
    title: 'Jewellery',
    image: 'https://via.placeholder.com/150/FFD700/000000?text=Jewellery', // Yellow gold themed placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Jewellery',
  },
  {
    id: '4',
    title: 'Footwear',
    image: 'https://via.placeholder.com/150/A9A9A9/000000?text=Footwear', // Dark grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Footwear',
  },
  {
    id: '5',
    title: 'Apparel',
    image: 'https://via.placeholder.com/150/696969/FFFFFF?text=Apparel', // Dim grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Apparel',
  },
  {
    id: '6',
    title: 'Eyewear',
    image: 'https://via.placeholder.com/150/2F4F4F/FFFFFF?text=Eyewear', // Dark slate grey elegant placeholder
    targetScreen: 'ViewAllProductsScreen',
    categoryName: 'Eyewear',
  },
];

const getStyles = (theme) => StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: 'black',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'gold',
    textAlign: 'center',
    marginBottom: 20,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  row: {
    justifyContent: 'space-around', // Distribute items evenly
    marginBottom: 10,
  },
  categoryCard: {
    width: width / 3 - 20, // Third screen width minus padding
    alignItems: 'center',
    marginHorizontal: 5,
    marginBottom: 15,
  },
  categoryImage: {
    width: 80,
    height: 80,
    borderRadius: 40, // Circular images
    marginBottom: 10,
    borderColor: 'gold', // Subtle gold border
    borderWidth: 1,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'silver',
    textAlign: 'center',
  },
});

const LuxeCategoryGrid = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => navigation.navigate(item.targetScreen, { title: item.title, searchTerm: item.categoryName })}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryTitle}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Shop By Category</Text>
      <FlatList
        data={luxeCategoriesData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={3} // 3 items per row
        scrollEnabled={false} // Disable inner scroll
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

export default LuxeCategoryGrid;