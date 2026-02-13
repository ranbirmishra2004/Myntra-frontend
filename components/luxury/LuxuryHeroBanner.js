import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Dimensions, FlatList } from 'react-native'; // Added FlatList

import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');

import ImageAssets from '../../utils/imageAssets';

const heroBanners = [
  { id: '1', image: ImageAssets.BannersImages.banner1, title: 'Spring Couture', subtitle: 'Explore the New Arrivals', screen: 'ProductDetailScreen', params: { productId: 'spring_couture_collection' } },
  { id: '2', image: ImageAssets.BannersImages.banner2, title: 'Timeless Elegance', subtitle: 'Hand-picked for You', screen: 'CategoryScreen', params: { category: 'Timeless' } },
  { id: '3', image: ImageAssets.BannersImages?.banner3_1, title: 'Iconic Designs', subtitle: 'Redefine Your Style', screen: 'ViewAllProductsScreen', params: { searchTerm: 'iconic' } },
  { id: '4', image: ImageAssets.BannersImages?.banner3_2, title: 'New Trends', subtitle: 'Discover the Latest', screen: 'ViewAllProductsScreen', params: { searchTerm: 'new trends' } },
  { id: '5', image: ImageAssets.BannersImages?.banner3_3, title: 'Exclusive Offers', subtitle: 'Don\'t Miss Out', screen: 'OffersScreen' }, // Assuming an OffersScreen
];

const LuxuryHeroBanner = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const renderItem = ({ item }) => (
    <View style={luxuryStyles.heroBannerItem}>
      {item.image ? (
        <Image source={item.image} style={luxuryStyles.heroBannerImage} />
      ) : (
        <View style={[luxuryStyles.heroBannerImage, { backgroundColor: '#333', justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={{ color: 'white' }}>Image Not Available</Text>
        </View>
      )}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={luxuryStyles.heroBannerGradient}
      >
        <Text style={luxuryStyles.heroBannerTitle}>{item.title}</Text>
        <Text style={luxuryStyles.heroBannerSubtitle}>{item.subtitle}</Text>
        <Pressable
          style={luxuryStyles.heroBannerCTA}
          onPress={() => {
            if (item.screen) {
              navigation.navigate(item.screen, item.params);
            }
          }}
        >
          <Text style={luxuryStyles.heroBannerCTAText}>SHOP NOW</Text>
        </Pressable>
      </LinearGradient>
    </View>
  );

  return (
    <View style={luxuryStyles.heroBannerContainer}>
      <FlatList
        ref={flatListRef}
        data={heroBanners}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
      <View style={luxuryStyles.heroPaginationContainer}>
        {heroBanners.map((_, index) => (
          <View
            key={index}
            style={[
              luxuryStyles.heroDotStyle,
              activeIndex === index ? {} : luxuryStyles.heroInactiveDotStyle,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const luxuryStyles = StyleSheet.create({
  heroBannerContainer: {
    marginBottom: 20,
  },
  heroBannerItem: {
    width: screenWidth,
    height: screenWidth * 0.7, // Aspect ratio for cinematic feel
  },
  heroBannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroBannerGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 20,
  },
  heroBannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  heroBannerSubtitle: {
    fontSize: 16,
    color: 'white',
    marginBottom: 15,
  },
  heroBannerCTA: {
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
  },
  heroBannerCTAText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'gold',
  },
  heroPaginationContainer: {
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    paddingVertical: 8,
  },
  heroDotStyle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 0,
    backgroundColor: 'gold',
  },
  heroInactiveDotStyle: {
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
});

export default LuxuryHeroBanner;