import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const trendingItems = [
  {
    id: '1',
    image: ImageAssets.MensWear.mens21_1,
    title: 'Trending in Western Wear',
  },
  {
    id: '2',
    image: ImageAssets.WomensWear.womens16_1,
    title: 'New in Activewear',
  },
  {
    id: '3',
    image: ImageAssets.NewArrivals.newArr4,
    title: "What's New in Ethnic",
  },
  {
    id: '4',
    image: ImageAssets.KidsWear.kidsK_4_1,
    title: "Kids' Latest Trends",
  },
];

const WhatsNew = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'What\'s New' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title, searchTerm: item.title })}>
      <Image source={item.image} style={styles.itemImage} />
      <Text style={styles.itemTitle}>{item.title}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <SectionHeader title="What's New" onViewAll={handleViewAll} />
      <FlatList
        data={trendingItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flex: 1,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  itemImage: {
    width: '100%',
    height: 250,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    padding: 10,
  },
});

export default WhatsNew;