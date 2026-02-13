import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import Countdown from '../components/home/Countdown';

import ImageAssets from '../utils/imageAssets';

const productImages = [
  ImageAssets.Accessories.AdiletteSlideSandal,
  ImageAssets.Accessories.AdiletteSlideSandalColor,
  ImageAssets.Accessories.caps1,
  ImageAssets.Accessories.caps3,
  ImageAssets.Accessories.caps4,
  ImageAssets.Accessories.caps5,
  ImageAssets.Accessories.caps6,
  ImageAssets.Accessories.PlatformCanvasSneakers,
  ImageAssets.Accessories.QuiltedHeeledMuleSandal1,
  ImageAssets.Accessories.QuiltedHeeledMuleSandal2,
  ImageAssets.Accessories.RetroSunglasses,
  ImageAssets.Accessories.scrf1,
  ImageAssets.Accessories.scrf2,
  ImageAssets.Accessories.scrf3,
  ImageAssets.Accessories.shoes1,
  ImageAssets.Accessories.shoes2,
  ImageAssets.Accessories.shoes3,
  ImageAssets.Accessories.shoes4,
  ImageAssets.Accessories.shoes5,
  ImageAssets.Accessories.shoes6,
  ImageAssets.Accessories.strawFloppyHat,
  ImageAssets.Accessories.sunglasses1,
  ImageAssets.Accessories.sunglasses2,
  ImageAssets.Accessories.sunglasses3,
  ImageAssets.Bags.bag1,
  ImageAssets.Bags.bag2,
  ImageAssets.Bags.bag3,
  ImageAssets.Bags.bag4,
  ImageAssets.Bags.bag5,
  ImageAssets.Bags.bag6,
  ImageAssets.Bags.bag8,
  ImageAssets.Bags.bag9,
  ImageAssets.Bags.bag10,
  ImageAssets.Bags.bag11,
  ImageAssets.Bags.bag12,
  ImageAssets.Bags.crewNeckChunkyRibSweater,
  ImageAssets.Bags.crossbodyBagWithWideStrap1,
  ImageAssets.Bags.crossbodyBagWithWideStrap2,
  ImageAssets.Bags.danceNylon1,
  ImageAssets.Bags.danceNylonMain,
  ImageAssets.Bags.p27_1,
  ImageAssets.Bags.p27_3,
  ImageAssets.Bags.PrideSportHipPack3,
  ImageAssets.Bags.PrideSportHipPack4,
  ImageAssets.Bags.shopperBagWithLaptop1,
  ImageAssets.Bags.shopperBagWithLaptop2,
  ImageAssets.Jewelry.AdjustableBowlineNecklace,
  ImageAssets.Jewelry.ButterflyCharmHoopEarring2,
  ImageAssets.Jewelry.ButterflyCharmHoopEarring3,
  ImageAssets.Jewelry.ClearCzFloralLetterNecklace1,
  ImageAssets.Jewelry.ClearCzFloralLetterNecklace2,
  ImageAssets.Jewelry.DiamanteButterflyNecklace,
  ImageAssets.Jewelry.FlowerDropEarrings,
  ImageAssets.Jewelry.GoldTeardropTassleEarrings,
  ImageAssets.Jewelry.GoldToneClearCz3,
  ImageAssets.Jewelry.GoldToneClearCz4,
  ImageAssets.Jewelry.GoldToneStarMoonBracelet3,
  ImageAssets.Jewelry.GoldToneStarMoonBracelet4,
  ImageAssets.Jewelry.jewelryBackground,
  ImageAssets.Jewelry.jewllery3,
  ImageAssets.Jewelry.jewllery4,
  ImageAssets.Jewelry.jewllery5,
  ImageAssets.Jewelry.jewllery7,
  ImageAssets.Jewelry.jewllery9,
  ImageAssets.Jewelry.jewllery10,
  ImageAssets.Jewelry.PinClearCzRing1,
  ImageAssets.Jewelry.PinClearCzRing2,
  ImageAssets.Jewelry.RowClearCzRing2,
  ImageAssets.Jewelry.RowClearCzRing3,
  ImageAssets.Man.cargoPantsWithFrontPocket3,
  ImageAssets.Man.cargoPantsWithFrontPocket4,
  ImageAssets.Man.colorBlockBucketHat3,
  ImageAssets.Man.colorBlockBucketHat4,
  ImageAssets.Man.hoodieInBlue1,
  ImageAssets.Man.hoodieInBlue2,
  ImageAssets.Man.jacketWithHoodInStone2,
  ImageAssets.Man.jacketWithHoodInStone4,
  ImageAssets.Man.LeatherChunkySneakers,
  ImageAssets.Man.pants1,
  ImageAssets.Man.pants2,
  ImageAssets.Man.pants3,
  ImageAssets.Man.pants4,
  ImageAssets.Man.pants5,
  ImageAssets.Man.pants6,
  ImageAssets.Man.pants8,
  ImageAssets.Man.pants10,
  ImageAssets.Man.shirts1,
  ImageAssets.Man.shirts2,
  ImageAssets.Man.shirts3,
  ImageAssets.Man.shirts4,
  ImageAssets.Man.shirts5,
  ImageAssets.Man.shirts6,
  ImageAssets.Man.shirts7,
  ImageAssets.Man.shirts8,
  ImageAssets.Man.shirts9,
  ImageAssets.Man.shorts1,
  ImageAssets.Man.shorts2,
  ImageAssets.Man.shorts3,
  ImageAssets.Man.shorts4,
  ImageAssets.Man.shorts5,
  ImageAssets.Man.shorts6,
  ImageAssets.Man.sleeveFlowerPrintRevere,
  ImageAssets.Man.slimFormalShirtInWhite1,
  ImageAssets.Man.slimFormalShirtInWhite3,
  ImageAssets.Man.taperedPantsInCamel1,
  ImageAssets.Man.taperedPantsInCamel4,
  ImageAssets.Man.tshirts1,
  ImageAssets.Man.tshirts2,
  ImageAssets.Man.tshirts4,
  ImageAssets.Man.tshirts5,
  ImageAssets.Man.tshirts8,
  ImageAssets.Man.tshirts10,
  ImageAssets.Woman.andresJasso,
  ImageAssets.Woman.antonLevin,
  ImageAssets.Woman.beanieInChocolateBrown2,
  ImageAssets.Woman.beanieInChocolateBrown3,
  ImageAssets.Woman.bogdanGlisik,
  ImageAssets.Woman.brandsForHim1,
  ImageAssets.Woman.brandsForHim2,
  ImageAssets.Woman.brandsForHim3,
  ImageAssets.Woman.brandsForHim4,
  ImageAssets.Woman.brandsForHim5,
  ImageAssets.Woman.calvinLupiya,
  ImageAssets.Woman.category1,
  ImageAssets.Woman.category2,
  ImageAssets.Woman.category3,
  ImageAssets.Woman.category4,
  ImageAssets.Woman.category5,
  ImageAssets.Woman.category6,
  ImageAssets.Woman.category7,
  ImageAssets.Woman.classicOversizedSweatshirt1,
  ImageAssets.Woman.classicOversizedSweatshirt4,
  ImageAssets.Woman.ethanHaddox,
  ImageAssets.Woman.favicon,
  ImageAssets.Woman.fb,
  ImageAssets.Woman.forHer1,
  ImageAssets.Woman.forHer2,
  ImageAssets.Woman.gShoe1,
  ImageAssets.Woman.gShoe2,
  ImageAssets.Woman.gShoe3,
  ImageAssets.Woman.gShoe4,
  ImageAssets.Woman.girl1,
  ImageAssets.Woman.girl2,
  ImageAssets.Woman.girl3,
  ImageAssets.Woman.girl4,
  ImageAssets.Woman.heels1,
  ImageAssets.Woman.heels2,
  ImageAssets.Woman.heels3,
  ImageAssets.Woman.heels4,
  ImageAssets.Woman.iconGoogle,
  ImageAssets.Woman.image67,
  ImageAssets.Woman.image68,
  ImageAssets.Woman.image76,
  ImageAssets.Woman.image77,
  ImageAssets.Woman.JacketSunBleached1,
  ImageAssets.Woman.JacketSunBleached2,
  ImageAssets.Woman.JacketSunBleached3,
  ImageAssets.Woman.jeans1,
  ImageAssets.Woman.jeans2,
  ImageAssets.Woman.jeans3,
  ImageAssets.Woman.jeans4,
  ImageAssets.Woman.joggers1,
  ImageAssets.Woman.joggers2,
  ImageAssets.Woman.joggers3,
  ImageAssets.Woman.joggers4,
  ImageAssets.Woman.knitDressInGreen,
  ImageAssets.Woman.kurti1,
  ImageAssets.Woman.kurti2,
  ImageAssets.Woman.kurti3,
  ImageAssets.Woman.kurti4,
  ImageAssets.Woman.laurenFleischmann,
  ImageAssets.Woman.mapMarker,
  ImageAssets.Woman.marcusLoke,
  ImageAssets.Woman.merlin1,
  ImageAssets.Woman.merlin2,
  ImageAssets.Woman.merlin5,
  ImageAssets.Woman.merlin6,
  ImageAssets.Woman.myShoes,
  ImageAssets.Woman.myShoes2,
  ImageAssets.Woman.myShoes3,
  ImageAssets.Woman.nike,
  ImageAssets.Woman.nordwoodThemes,
  ImageAssets.Woman.OffTheWall,
  ImageAssets.Woman.PiecesShortSleeveSweater1,
  ImageAssets.Woman.PiecesShortSleeveSweater2,
  ImageAssets.Woman.PiecesShortSleeveSweater3,
  ImageAssets.Woman.quote1,
  ImageAssets.Woman.quote2,
  ImageAssets.Woman.raulHender,
  ImageAssets.Woman.relaxedGymTankTop1,
  ImageAssets.Woman.relaxedGymTankTop4,
  ImageAssets.Woman.shirt1,
  ImageAssets.Woman.shirt2,
  ImageAssets.Woman.shirt3,
  ImageAssets.Woman.shirt4,
  ImageAssets.Woman.shoe1,
  ImageAssets.Woman.shoe2,
  ImageAssets.Woman.shoe3,
  ImageAssets.Woman.shoe4,
  ImageAssets.Woman.SimonaRibbedCardigan3,
  ImageAssets.Woman.SimonaRibbedCardigan5,
  ImageAssets.Woman.smartLongCoatInSage,
  ImageAssets.Woman.SW1,
  ImageAssets.Woman.tShirt,
  ImageAssets.Woman.ultimateCropBandeauTops1,
  ImageAssets.Woman.ultimateCropBandeauTops2,
  ImageAssets.Woman.ultimateCropBandeauTopsBlack1,
  ImageAssets.Woman.ultimateCropBandeauTopsBlack2,
  ImageAssets.Woman.western1,
  ImageAssets.Woman.western2,
  ImageAssets.Woman.western3,
  ImageAssets.Woman.western4,
  (ImageAssets.Products && ImageAssets.Products.p1) || ImageAssets.appLogos.categories,
  (ImageAssets.Products && ImageAssets.Products.p2) || ImageAssets.appLogos.categories,
];

const generateProducts = () => {
  const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Gucci', 'Louis Vuitton', 'Zara', 'H&M'];
  const products = [];
  
  for (let i = 1; i <= 50; i++) {
    products.push({
      _id: i.toString(),
      images: [productImages[i % productImages.length]],
      brand: brands[i % brands.length],
      discount: 20 + (i % 50),
      price: 499 + i * 100,
      originalPrice: 999 + i * 150,
      time: Math.floor(1800 + Math.random() * 3600),
      averageRating: parseFloat((3.0 + (Math.random() * 2)).toFixed(1)), // Realistic floating point
      totalReviews: Math.floor(50 + Math.random() * 500),
    });
  }
  return products;
};

const ViewAllFlashDealsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [products, setProducts] = useState(generateProducts());
  const [searchText, setSearchText] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p =>
        p.brand.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[styles.productCard, { backgroundColor: theme.secondary }]} 
      onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={item.images[0]} style={styles.productImage} />
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}% OFF</Text>
        </View>
        <View style={styles.timerBadge}>
          <MaterialIcons name="schedule" size={10} color="white" />
          <Text style={styles.timerText}>
            {Math.floor(item.time / 60)}:{(item.time % 60).toString().padStart(2, '0')}
          </Text>
        </View>
      </View>
      <View style={styles.productInfo}>
        <Text style={[styles.brand, { color: theme.text }]} numberOfLines={1}>{item.brand}</Text>
        <View style={styles.priceContainer}>
          <Text style={[styles.dealPrice, { color: theme.text }]}>₹{item.price}</Text>
          <Text style={[styles.originalPrice, { color: theme.textMuted }]}>₹{item.originalPrice}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const numColumns = 2;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.primary }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.secondary }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Flash Deals</Text>
        <TouchableOpacity>
          <Feather name="filter" size={24} color={theme.accent} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.secondary }]}>
          <Feather name="search" size={20} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search brands..."
            placeholderTextColor={theme.textMuted}
            value={searchText}
            onChangeText={handleSearch}
          />
          {searchText ? (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Feather name="x" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={numColumns}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {filteredProducts.length === 0 && (
        <View style={styles.emptyContainer}>
          <Feather name="inbox" size={60} color={theme.textMuted} />
          <Text style={[styles.emptyText, { color: theme.textMuted }]}>No products found</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    backgroundColor: theme.secondary,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.text,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderRadius: 25,
    height: 45,
    backgroundColor: theme.secondary,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: theme.text,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  productCard: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    backgroundColor: theme.secondary,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 200,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: theme.accent,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },
  discountText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  timerBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  timerText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: 12,
  },
  brand: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: theme.text,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dealPrice: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.text,
  },
  originalPrice: {
    fontSize: 11,
    textDecorationLine: 'line-through',
    color: theme.textMuted,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: theme.textMuted,
  },
});

export default ViewAllFlashDealsScreen;
