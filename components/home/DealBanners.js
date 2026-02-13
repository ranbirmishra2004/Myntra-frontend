import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';
import ImageAssets from '../../utils/imageAssets';

const banners = [
  { id: '1', image: ImageAssets.BannersImages?.banner1, title: 'Flash Sale', subtitle: 'Up to 70% Off' },
  { id: '2', image: ImageAssets.BannersImages?.banner2, title: 'New Arrivals', subtitle: 'Latest Trends' },
  { id: '3', image: ImageAssets.BannersImages?.banner3, title: 'Exclusive Deals', subtitle: 'Members Only' },
  { id: '4', image: ImageAssets.BannersImages?.banner3_1, title: 'Summer Collection', subtitle: 'Hot Styles' },
  { id: '5', image: ImageAssets.BannersImages?.banner3_2, title: 'Winter Wear', subtitle: 'Stay Warm' },
  { id: '6', image: ImageAssets.BannersImages?.banner3_3, title: 'Accessories', subtitle: 'Complete Your Look' },
  { id: '7', image: ImageAssets.BannersImages?.banner6, title: 'Footwear', subtitle: 'Step Out in Style' },
  { id: '8', image: ImageAssets.BannersImages?.banner7, title: 'Bags & Purses', subtitle: 'Carry with Elegance' },
  { id: '9', image: ImageAssets.BannersImages?.banner8, title: 'Jewelry', subtitle: 'Shine Bright' },
  { id: '10', image: ImageAssets.BannersImages?.bg2, title: 'Luxury Items', subtitle: 'Premium Quality' },
  { id: '11', image: ImageAssets.BannersImages?.bn1, title: 'Men\'s Fashion', subtitle: 'Bold & Stylish' },
  { id: '12', image: ImageAssets.BannersImages?.bn2, title: 'Women\'s Fashion', subtitle: 'Grace & Glamour' },
  { id: '13', image: ImageAssets.BannersImages?.bn3, title: 'Kids Wear', subtitle: 'Fun & Comfort' },
  { id: '14', image: ImageAssets.BannersImages?.bn4, title: 'Home Decor', subtitle: 'Make it Beautiful' },
  { id: '15', image: ImageAssets.BannersImages?.bn5, title: 'Electronics', subtitle: 'Tech Savvy' },
  { id: '16', image: ImageAssets.BannersImages?.bna1, title: 'Sports Gear', subtitle: 'Stay Active' },
  { id: '17', image: ImageAssets.BannersImages?.bna3, title: 'Books & Media', subtitle: 'Knowledge & Entertainment' },
  { id: '18', image: ImageAssets.BannersImages?.bna4, title: 'Health & Beauty', subtitle: 'Glow Up' },
];

const DealBanners = ({ navigation }) => {
  const theme = useTheme();

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.bannerCard, { backgroundColor: theme.secondary }]}
      onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title })}
    >
      <Image source={item.image} style={styles.bannerImage} />
      <View style={styles.overlay}>
        <Text style={[styles.bannerTitle, { color: theme.text }]}>{item.title}</Text>
        <Text style={[styles.bannerSubtitle, { color: theme.textMuted }]}>{item.subtitle}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Deal Banners</Text>
      <FlatList
        data={banners}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginBottom: 10,
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  bannerCard: {
    width: 300,
    height: 150,
    borderRadius: 10,
    marginHorizontal: 5,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    fontSize: 12,
  },
});

export default DealBanners;