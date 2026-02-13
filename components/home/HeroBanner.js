import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

import ImageAssets from '../../utils/imageAssets';

const banners = [
  {
    id: '1',
    title: 'UP TO 80% OFF',
    subtitle: 'Big Fashion Festival',
    image: ImageAssets.BannersImages?.banner1,
    gradient: ['#ff3f6c', '#ff9a8b'],
  },
  {
    id: '2',
    title: 'FLAT 70% OFF',
    subtitle: 'End of Reason Sale',
    image: ImageAssets.BannersImages?.banner2,
    gradient: ['#ffa500', '#ff6347'],
  },
  {
    id: '3',
    title: 'NEW ARRIVALS',
    subtitle: 'Fresh Collection',
    image: ImageAssets.BannersImages?.banner3_1,
    gradient: ['#000000', '#434343'],
  },
  {
    id: '4',
    title: 'NEW COLLECTION',
    subtitle: 'Explore the Latest',
    image: ImageAssets.images.back,
    gradient: ['#4CAF50', '#8BC34A'],
  },
  {
    id: '5',
    title: 'SEASON SALE',
    subtitle: 'Don\'t Miss Out',
    image: ImageAssets.images.back2,
    gradient: ['#1E90FF', '#87CEEB'],
  },
  {
    id: '6',
    title: 'EXCLUSIVE DEALS',
    subtitle: 'Grab Them Now',
    image: ImageAssets.images.back3,
    gradient: ['#FFD700', '#FFA500'],
  },
  {
    id: '7',
    title: 'TRENDING NOW',
    subtitle: 'Hot Styles',
    image: ImageAssets.images.image1,
    gradient: ['#FF69B4', '#FFC0CB'],
  },
  {
    id: '8',
    title: 'FRESH PICKS',
    subtitle: 'Your Daily Dose',
    image: ImageAssets.images.image2,
    gradient: ['#9370DB', '#BA55D3'],
  },
  {
    id: '9',
    title: 'LIMITED EDITION',
    subtitle: 'Unique Styles',
    image: ImageAssets.images.image3,
    gradient: ['#00CED1', '#40E0D0'],
  },
  {
    id: '10',
    title: 'BEST SELLERS',
    subtitle: 'Customer Favorites',
    image: ImageAssets.images.image4,
    gradient: ['#FF4500', '#FF8C00'],
  },
  {
    id: '11',
    title: 'SPECIAL OFFER',
    subtitle: 'Unbeatable Prices',
    image: ImageAssets.images.image5,
    gradient: ['#20B2AA', '#7FFFD4'],
  },
  {
    id: '12',
    title: 'MUST-HAVES',
    subtitle: 'Complete Your Look',
    image: ImageAssets.images.image6,
    gradient: ['#4682B4', '#6A5ACD'],
  },
];

const HeroBanner = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  // Auto-scrolling logic
  useEffect(() => {
    let interval;
    if (flatListRef.current && banners.length > 1) {
      interval = setInterval(() => {
        setActiveIndex(prevIndex => {
          const nextIndex = (prevIndex + 1) % banners.length;
          flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
          return nextIndex;
        });
      }, 3000); // Scroll every 3 seconds
    }

    return () => clearInterval(interval);
  }, [banners.length]); // Re-run effect if banners length changes

  const renderItem = ({ item }) => (
    <LinearGradient colors={item.gradient} style={styles.bannerContainer}>
      <Image source={item.image} style={styles.bannerImage} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
        <Pressable style={styles.ctaButton} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title })}>
          <Text style={styles.ctaText}>SHOP NOW</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={banners}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
      />
      <View style={styles.pagination}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              { backgroundColor: activeIndex === index ? '#ff3f6c' : '#ccc' },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 0,
    marginHorizontal: 12,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  bannerContainer: {
    width: width,
    height: 200,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bannerImage: {
    width: 120,
    height: 180,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    marginLeft: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    marginBottom: 20,
  },
  ctaButton: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  ctaText: {
    color: '#ff3f6c',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 3,
  },
});

export default HeroBanner;