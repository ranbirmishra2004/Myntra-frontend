import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Image, FlatList, Pressable, Text } from 'react-native';

import { useTheme } from '../../src/hooks/useTheme';

const { width: screenWidth } = Dimensions.get('window');

import ImageAssets from '../../utils/imageAssets';

const carouselItems = [
  {
    source: ImageAssets.BannersImages?.banner1,
    title: "Fresh Styles for You",
    subtitle: "Discover the Latest Trends",
  },
  {
    source: ImageAssets.BannersImages?.banner2,
    title: "Exclusive Deals",
    subtitle: "Up to 70% Off All Categories",
  },
  {
    source: ImageAssets.BannersImages?.banner3,
    title: "New Season Collection",
    subtitle: "Shop What's Hot",
  },
  {
    source: ImageAssets.BannersImages?.banner4,
    title: "Elevate Your Wardrobe",
    subtitle: "Premium Brands Available",
  },
  {
    source: ImageAssets.BannersImages?.banner6,
    title: "Summer Essentials",
    subtitle: "Stay Cool and Chic",
  },
  {
    source: ImageAssets.BannersImages?.banner7,
    title: "Footwear Frenzy",
    subtitle: "Step Up Your Style Game",
  },
  {
    source: ImageAssets.BannersImages?.banner8,
    title: "Accessories Galore",
    subtitle: "Complete Your Look",
  },
  {
    source: ImageAssets.BannersImages?.bn1,
    title: "Men's Fashion Week",
    subtitle: "Bold and Contemporary",
  },
  {
    source: ImageAssets.BannersImages?.bn2,
    title: "Women's Power Picks",
    subtitle: "Grace and Glamour",
  },
  {
    source: ImageAssets.BannersImages?.bn3,
    title: "Kids Zone",
    subtitle: "Fun and Fashionable",
  },
  {
    source: ImageAssets.BannersImages?.bn4,
    title: "Home Decor Trends",
    subtitle: "Redefine Your Space",
  },
  {
    source: ImageAssets.BannersImages?.bn5,
    title: "Tech Gadgets",
    subtitle: "Smart Devices for You",
  },
];

const TopCarousel = ({ navigation }) => {
  const { theme } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }).current;

  // Auto-scrolling logic
  useEffect(() => {
    let interval;
    if (flatListRef.current && carouselItems.length > 1) {
      interval = setInterval(() => {
        setActiveIndex(prevIndex => {
          const nextIndex = (prevIndex + 1) % carouselItems.length;
          flatListRef.current.scrollToIndex({ index: nextIndex, animated: true });
          return nextIndex;
        });
      }, 3000); // Scroll every 3 seconds
    }

    return () => clearInterval(interval);
  }, [carouselItems.length]); // Re-run effect if carouselItems length changes

  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Featured Collections' });
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.carouselItem}>
        <Image source={item.source} style={styles.image} resizeMode="cover" />
        <View style={[styles.overlay, { backgroundColor: 'rgba(0, 0, 0, 0.4)' }]}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
          <Pressable style={styles.shopButton}>
            <Text style={styles.shopButtonText}>Shop Now</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={carouselItems}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
      />
      <View style={styles.pagination}>
        {carouselItems.map((_, index) => (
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
    marginBottom: 12,
  },
  carouselItem: {
    width: screenWidth - 24,
    height: 220,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 5,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  shopButton: {
    backgroundColor: '#ff3f6c',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

export default TopCarousel;