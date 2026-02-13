import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Dimensions } from 'react-native';
import Countdown from './Countdown';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth / 2.5;

const deals = [
  { _id: '1', images: [ImageAssets.Man.tshirts4], brand: 'Nike', discount: 50, price: 499, originalPrice: 999, averageRating: 4.3, totalReviews: 250 },
  { _id: '2', images: [ImageAssets.Accessories.shoes3], brand: 'Adidas', discount: 40, price: 899, originalPrice: 1499, averageRating: 3.8, totalReviews: 180 },
  { _id: '3', images: [ImageAssets.Bags.bag3], brand: 'Puma', discount: 60, price: 1199, originalPrice: 2999, averageRating: 4.6, totalReviews: 320 },
  { _id: '4', images: [ImageAssets.Jewelry.jewllery4], brand: 'Reebok', discount: 70, price: 299, originalPrice: 999, averageRating: 4.1, totalReviews: 100 },
  { _id: '5', images: [ImageAssets.Man.shirts3], brand: 'Levis', discount: 55, price: 675, originalPrice: 1499, averageRating: 4.7, totalReviews: 400 },
  { _id: '6', images: [ImageAssets.Accessories.caps3], brand: 'New Era', discount: 30, price: 419, originalPrice: 599, averageRating: 4.0, totalReviews: 90 },
  { _id: '7', images: [ImageAssets.ProductsImages.product1], brand: 'Calvin Klein', discount: 45, price: 824, originalPrice: 1499, averageRating: 4.5, totalReviews: 210 },
  { _id: '8', images: [ImageAssets.ProductsImages.product2], brand: 'H&M', discount: 25, price: 749, originalPrice: 999, averageRating: 3.9, totalReviews: 130 },
  { _id: '9', images: [ImageAssets.Woman.western4], brand: 'Zara', discount: 35, price: 1299, originalPrice: 1999, averageRating: 4.2, totalReviews: 170 },
  { _id: '10', images: [ImageAssets.Man.pants2], brand: 'Jack & Jones', discount: 50, price: 1499, originalPrice: 2999, averageRating: 4.4, totalReviews: 280 },
  { _id: '11', images: [ImageAssets.Accessories.shoes6], brand: 'Woodland', discount: 20, price: 2399, originalPrice: 2999, averageRating: 4.8, totalReviews: 350 },
  { _id: '12', images: [ImageAssets.Bags.bag9], brand: 'American Tourister', discount: 40, price: 1799, originalPrice: 2999, averageRating: 4.1, totalReviews: 190 },
];

const FlashDeals = ({ navigation }) => {
  const theme = useTheme();

  const handleDealPress = (product) => {
    navigation.navigate('ProductDetailScreen', { product });
  };

  const handleViewAll = () => {
    navigation.navigate('ViewAllFlashDealsScreen');
  };

  const renderItem = ({ item }) => (
    <Pressable style={[styles.dealCard, { backgroundColor: theme.secondary }]} onPress={() => handleDealPress(item)}>
      <Image source={item.images[0]} style={styles.dealImage} />
      <View style={styles.timerBadge}>
        <Countdown
          until={1800} // 30 minutes
          size={10}
          onFinish={() => {}}
          digitStyle={{ backgroundColor: 'transparent' }}
          digitTxtStyle={{ color: 'white' }}
          timeToShow={['M', 'S']}
          timeLabels={{ m: null, s: null }}
        />
      </View>
      <Text style={[styles.brand, { color: theme.text }]}>{item.brand}</Text>
      <View style={[styles.priceContainer, { backgroundColor: theme.secondary }]}>
        <Text style={[styles.dealPrice, { color: theme.text }]}>₹{item.price}</Text>
        <Text style={[styles.originalPrice, { color: theme.textMuted }]}>₹{item.originalPrice}</Text>
        <Text style={[styles.dealDiscount, { color: theme.accent }]}>({item.discount}% OFF)</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <SectionHeader title="Flash Deals" onViewAll={handleViewAll} />
        </View>
        <Countdown
          until={3600} // 1 hour
          size={18}
          onFinish={() => alert('Finished')}
          digitStyle={{ backgroundColor: theme.accent, width: 28, height: 28, borderRadius: 5 }}
          digitTxtStyle={{ color: theme.primary, fontSize: 16, fontWeight: 'bold' }}
          timeToShow={['H', 'M', 'S']}
          timeLabels={{ h: 'Hrs', m: 'Mins', s: 'Secs' }}
          timeLabelStyle={{ color: theme.text, fontSize: 10, fontWeight: '600' }}
        />
      </View>
      <FlatList
        data={deals}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  listContainer: {
    paddingLeft: 20,
  },
  dealCard: {
    width: cardWidth,
    marginRight: 15,
    borderRadius: 10,
    overflow: 'hidden', // Ensures content respects borderRadius
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
    marginBottom: 10,
  },
  dealImage: {
    width: '100%',
    height: 180, // Slightly reduced height
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  timerBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 63, 108, 0.9)', // More opaque background
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    fontWeight: 'bold',
    fontSize: 15,
    marginVertical: 4,
    paddingHorizontal: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginBottom: 8,
    flexWrap: 'wrap', // Allow prices to wrap if too long
  },
  dealPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginRight: 6,
    opacity: 0.7,
  },
  dealDiscount: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF3F6C', // Consistent accent color
  },
  digitStyle: {
    backgroundColor: 'transparent', // Make background transparent
    width: 20, // Adjust width for better spacing
    height: 20, // Adjust height for better spacing
    margin: 0,
    padding: 0,
  },
  digitTxtStyle: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  timeLabelStyle: {
    color: 'white',
    fontSize: 10,
    marginLeft: 2,
  },
});

export default FlashDeals;
