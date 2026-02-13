import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ExploreHeader from '../components/explore/ExploreHeader';
import SmartCategoryRow from '../components/explore/SmartCategoryRow';
import HeroFashionCarousel from '../components/explore/HeroFashionCarousel';
import TrendingPicks from '../components/explore/TrendingPicks';
import TopBrands from '../components/explore/TopBrands';
import MegaDeals from '../components/explore/MegaDeals';
import JustDropped from '../components/explore/JustDropped';

// New imports from home components
import BrandShowcase from '../components/home/BrandShowcase';
import CategoryGrid from '../components/home/CategoryGrid';
import PromotionalBanner from '../components/home/PromotionalBanner';
import RecommendedForYou from '../components/home/RecommendedForYou';
import NewLaunches from '../components/home/NewLaunches';


import { useTheme } from '../src/hooks/useTheme';
import ImageAssets from '../utils/imageAssets';
import {
  categories,
  heroBanners,
  trendingPicks,
  topBrands,
  megaDeals,
  justDropped,
} from '../exploreMockData';

// Dummy data for new components (if not already provided by exploreMockData)
const dummyRecommendedProducts = [
  { _id: 'rec1', images: [ImageAssets.ProductsImages.product1], brand: 'FashionCo', name: 'Stylish Top', price: 999, averageRating: 4.5, totalReviews: 100, discount: 20 },
  { _id: 'rec2', images: [ImageAssets.ProductsImages.product2], brand: 'UrbanWear', name: 'Comfort Jeans', price: 1499, averageRating: 4.2, totalReviews: 80, discount: 15 },
  { _id: 'rec3', images: [ImageAssets.ProductsImages.product3], brand: 'ChicLook', name: 'Elegant Dress', price: 1999, averageRating: 4.8, totalReviews: 120, discount: 25 },
  { _id: 'rec4', images: [ImageAssets.ProductsImages.product5], brand: 'Trendy', name: 'Casual Shirt', price: 799, averageRating: 4.3, totalReviews: 90, discount: 10 },
  { _id: 'rec5', images: [ImageAssets.ProductsImages.product6], brand: 'StyleHub', name: 'Summer Dress', price: 1299, averageRating: 4.6, totalReviews: 110, discount: 30 },
  { _id: 'rec6', images: [ImageAssets.ProductsImages.product7], brand: 'Fashionista', name: 'Leather Jacket', price: 2999, averageRating: 4.9, totalReviews: 150, discount: 20 },
  { _id: 'rec7', images: [ImageAssets.ProductsImages.product8], brand: 'UrbanStyle', name: 'Sneakers', price: 2499, averageRating: 4.4, totalReviews: 130, discount: 15 },
  { _id: 'rec8', images: [ImageAssets.ProductsImages.product9], brand: 'ChicWear', name: 'Handbag', price: 1899, averageRating: 4.7, totalReviews: 140, discount: 25 },
];

const dummyNewLaunches = [
  { _id: 'new1', images: [ImageAssets.ProductsImages.product4], brand: 'FreshStyle', name: 'New Season Jacket', price: 3999, originalPrice: 4999, discount: 20 },
  { _id: 'new2', images: [ImageAssets.ProductsImages.product5], brand: 'TrendSetter', name: 'Latest Sneakers', price: 2999, originalPrice: 3999, discount: 25 },
  { _id: 'new3', images: [ImageAssets.ProductsImages.product6], brand: 'VogueApparel', name: 'Designer Handbag', price: 5999, originalPrice: 7999, discount: 25 },
];

const ExploreLogo = ImageAssets.appLogos.explore;

const ExploreScreen = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <View style={[styles.loaderContainer, { backgroundColor: theme.primary }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <ExploreHeader logoSource={ExploreLogo} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <SmartCategoryRow categories={categories} navigation={navigation} />
        <HeroFashionCarousel banners={heroBanners} navigation={navigation} />
        
        {/* Added new components */}
        <BrandShowcase navigation={navigation} />
        <CategoryGrid navigation={navigation} />
        <PromotionalBanner navigation={navigation} />
        <RecommendedForYou products={dummyRecommendedProducts} navigation={navigation} />
        <NewLaunches products={dummyNewLaunches} navigation={navigation} />

        <TrendingPicks products={trendingPicks} navigation={navigation} />
        <TopBrands brands={topBrands} navigation={navigation} />
        <MegaDeals deals={megaDeals} navigation={navigation} />
        <JustDropped items={justDropped} navigation={navigation} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ExploreScreen;
