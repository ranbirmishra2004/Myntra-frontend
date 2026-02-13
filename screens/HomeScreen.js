import React, { useState, useEffect } from 'react';
import { FlatList, StyleSheet, View, Image } from 'react-native'; // Import FlatList and Image
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import HeroBanner from '../components/home/HeroBanner';
import MyntraCategoryNav from '../components/home/MyntraCategoryNav';
import FooterBanner from '../components/home/FooterBanner';
import SearchOverlay from '../components/home/SearchOverlay';
import FlashDeals from '../components/home/FlashDeals';
import TrendingSearches from '../components/home/TrendingSearches';
import CategoryGrid from '../components/home/CategoryGrid';
import RecommendedForYou from '../components/home/RecommendedForYou';
import NewLaunches from '../components/home/NewLaunches';
import TopBrands from '../components/home/TopBrands';
import StyleInspiration from '../components/home/StyleInspiration';
import FooterBenefits from '../components/home/FooterBenefits';
import SkeletonLoader from '../components/home/SkeletonLoader';
import DealBanners from '../components/home/DealBanners';
import TrendingNow from '../components/home/TrendingNow';
import EditorsPick from '../components/home/EditorsPick';
import BudgetBuys from '../components/home/BudgetBuys';
import BestSellingStyles from '../components/home/BestSellingStyles';
import TopBrandedDeals from '../components/home/TopBrandedDeals';
import TrendingMensWear from '../components/home/TrendingMensWear';
import UniqueEthnicWear from '../components/home/UniqueEthnicWear';
import BrandShowcase from '../components/home/BrandShowcase';
import BrandsInSpotlight from '../components/home/BrandsInSpotlight';
import SponsoredProducts from '../components/home/SponsoredProducts';
import WhatsNew from '../components/home/WhatsNew';
import InternationalBrandsRadar from '../components/home/InternationalBrandsRadar';
import TrendPeek from '../components/home/TrendPeek';
import StyleStories from '../components/home/StyleStories';
import YearOfAthleisure from '../components/home/YearOfAthleisure';
import PromotionalBanner from '../components/home/PromotionalBanner';
import LuxeBanner from '../components/home/LuxeBanner';
import TopCarousel from '../components/home/TopCarousel';
import { useTheme } from '../src/hooks/useTheme';
import MensWear from '../components/home/MensWear';
import WomensWear from '../components/home/WomensWear';
import KidsWear from '../components/home/KidsWear';
import NewArrivals from '../components/home/NewArrivals';

import BlogPosts from '../components/home/BlogPosts';
import RecentlyViewed from '../components/home/RecentlyViewed';

const homeScreenSections = [
  { id: 'categoryNav', component: MyntraCategoryNav },
  { id: 'heroBanner', component: HeroBanner },
  { id: 'recentlyViewed', component: RecentlyViewed },
  { id: 'flashDeals', component: FlashDeals },
  { id: 'dealBanners', component: DealBanners },
  { id: 'trendingSearches', component: TrendingSearches },
  { id: 'categoryGrid', component: CategoryGrid },
  { id: 'trendingNow', component: TrendingNow },
  { id: 'mensWear', component: MensWear },
  { id: 'womensWear', component: WomensWear },
  { id: 'kidsWear', component: KidsWear },
  { id: 'newArrivals', component: NewArrivals },
  { id: 'recommendedForYou', component: RecommendedForYou },
  { id: 'editorsPick', component: EditorsPick },
  { id: 'newLaunches', component: NewLaunches },
  { id: 'budgetBuys', component: BudgetBuys },
  { id: 'bestSellingStyles', component: BestSellingStyles },
  { id: 'topBrandedDeals', component: TopBrandedDeals },
  { id: 'topBrands', component: TopBrands },
  { id: 'trendingMensWear', component: TrendingMensWear },
  { id: 'uniqueEthnicWear', component: UniqueEthnicWear },
  { id: 'brandShowcase', component: BrandShowcase },
  { id: 'brandsInSpotlight', component: BrandsInSpotlight },
  { id: 'sponsoredProducts', component: SponsoredProducts },
  { id: 'whatsNew', component: WhatsNew },
  { id: 'internationalBrandsRadar', component: InternationalBrandsRadar },
  { id: 'trendPeek', component: TrendPeek },
  { id: 'styleStories', component: StyleStories },
  { id: 'blogPosts', component: BlogPosts }, // New section for blog posts
  { id: 'styleInspiration', component: StyleInspiration },
  { id: 'yearOfAthleisure', component: YearOfAthleisure },
  { id: 'promotionalBanner', component: PromotionalBanner },
  { id: 'luxeBanner', component: LuxeBanner },
  { id: 'topCarousel', component: TopCarousel },
  { id: 'footerBenefits', component: FooterBenefits },
  { id: 'footerBanner', component: FooterBanner },
];

// Import the home logo
import ImageAssets from '../utils/imageAssets';

const HomeLogo = ImageAssets.images.logo;

export default function HomeScreen({ navigation }) {
  const theme = useTheme();

  if (!theme) {
    return <SkeletonLoader />;
  }

  const [loading, setLoading] = useState(true);
  const [searchOverlayVisible, setSearchOverlayVisible] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const renderSection = ({ item }) => {
    const Component = item.component;
    return (
      <View style={[styles.sectionWrapper, { backgroundColor: theme?.primary ?? '#FFFFFF' }]}>
        <Component navigation={navigation} />
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme?.primary ?? '#FFFFFF' }]}>
      <Header onSearchPress={() => setSearchOverlayVisible(true)} logoSource={HomeLogo} navigation={navigation} />
      {loading ? (
        <SkeletonLoader />
      ) : (
        <FlatList
          data={homeScreenSections}
          renderItem={renderSection}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={<View style={{ height: 200 }} />} // Temporarily increased padding at the bottom for debugging
        />
      )}
      <SearchOverlay 
        visible={searchOverlayVisible} 
        onClose={() => setSearchOverlayVisible(false)}
        navigation={navigation}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionWrapper: {
    marginVertical: 0,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EFEFEF',
  },
});
