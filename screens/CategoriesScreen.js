import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, Pressable, Dimensions, Image, } from 'react-native';
import ImageAssets from '../utils/imageAssets';
import { useTheme } from '../src/hooks/useTheme';

const { width } = Dimensions.get('window');

const categoriesData = [
  { id: '1', title: 'Women' },
  { id: '2', title: 'Men' },
  { id: '3', title: 'Kids' },
  { id: '4', title: 'Home & Living' },
  { id: '5', title: 'Beauty' },
  { id: '6', title: 'Gift Cards' },
  { id: '7', title: 'Myntra Insider' },
  { id: '8', title: 'Electronics' },
  { id: '9', title: 'Sports' },
  { id: '10', title: 'Footwear' },
  { id: '11', title: 'Accessories' },
  { id: '12', title: 'Books' },
];

const categoryContentData = {
  '1': { // Women
    spotlight: [
      { id: 's1', name: 'Dresses', image: ImageAssets.WomensWear.womens1_4 },
      { id: 's2', name: 'Tops', image: ImageAssets.WomensWear.womens10_4 },
      { id: 's3', name: 'Heels', image: ImageAssets.WomensWear.womensK_1 },
      { id: 's4', name: 'Bags', image: ImageAssets.Bags.bag5 },
      { id: 's5', name: 'Jackets', image: ImageAssets.WomensWear.womens11_4 },
      { id: 's6', name: 'Sweaters', image: ImageAssets.WomensWear.womens15_4_jpg },
    ],
    trending: [
      { id: 't1', name: 'Westernwear', image: ImageAssets.WomensWear.womens4_4 },
      { id: 't2', name: 'Ethnicwear', image: ImageAssets.WomensWear.womens6_4 },
      { id: 't3', name: 'Cardigans', image: ImageAssets.WomensWear.womens7_4 },
      { id: 't4', name: 'Coats', image: ImageAssets.WomensWear.womens8_4 },
    ],
  },
  '2': { // Men
    spotlight: [
        { id: 's1', name: 'T-Shirts', image: ImageAssets.MensWear.mens2_4 },
        { id: 's2', name: 'Shirts', image: ImageAssets.MensWear.mens3_4 },
        { id: 's3', name: 'Jeans', image: ImageAssets.MensWear.mens4_3 },
        { id: 's4', name: 'Trousers', image: ImageAssets.MensWear.mens5_4 },
      ],
      trending: [
        { id: 't1', name: 'Casual Shoes', image: ImageAssets.MensWear.mensK_10_2 },
        { id: 't2', name: 'Watches', image: ImageAssets.MensWear.mensK_12_1 },
        { id: 't3', name: 'Formal Wear', image: ImageAssets.MensWear.mens18_4 },
        { id: 't4', name: 'Sportswear', image: ImageAssets.MensWear.mens19_4 },
      ],
  },
  '3': { // Kids
    spotlight: [
      { id: 's7', name: 'Kids T-Shirts', image: ImageAssets.KidsWear.kidsK_2_4 },
      { id: 's8', name: 'Kids Jeans', image: ImageAssets.KidsWear.kidsK_3_3 },
      { id: 's9', name: 'Kids Dresses', image: ImageAssets.KidsWear.kidsK_6_4 },
      { id: 's10', name: 'Kids Footwear', image: ImageAssets.KidsWear.kidsK_7_4 },
    ],
    trending: [
      { id: 't7', name: 'Kids Accessories', image: ImageAssets.KidsWear.kidsK_8_4 },
      { id: 't8', name: 'School Supplies', image: ImageAssets.KidsWear.kidsK_11_4 },
      { id: 't9', name: 'Newborn', image: ImageAssets.KidsWear.kidsNew_1 },
      { id: 't10', name: 'Toys', image: ImageAssets.KidsWear.kidsNew_2 },
    ],
  },
  '4': { // Home & Living
    spotlight: [
      { id: 's10', name: 'Bed Linens', image: ImageAssets.background.bg1 },
      { id: 's11', name: 'Curtains', image: ImageAssets.background.bg2 },
    ],
    trending: [
      { id: 't9', name: 'Kitchenware', image: ImageAssets.background.bg3 },
      { id: 't10', name: 'Storage Solutions', image: ImageAssets.background.bg4 },
    ],
  },
  '5': { // Beauty
    spotlight: [
      { id: 's13', name: 'Skincare', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product1) || ImageAssets.appLogos.categories },
      { id: 's14', name: 'Makeup', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product2) || ImageAssets.appLogos.categories },
    ],
    trending: [
      { id: 't11', name: 'Fragrances', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product3) || ImageAssets.appLogos.categories },
      { id: 't12', name: 'Personal Care', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product4) || ImageAssets.appLogos.categories },
    ],
  },
  '6': { // Gift Cards
    spotlight: [
      { id: 's16', name: 'Birthday Cards', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product5) || ImageAssets.appLogos.categories },
      { id: 's17', name: 'Anniversary Cards', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product6) || ImageAssets.appLogos.categories },
    ],
    trending: [
      { id: 't13', name: 'E-Gift Cards', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product7) || ImageAssets.appLogos.categories },
      { id: 't14', name: 'Physical Gift Cards', image: (ImageAssets.ProductsImages && ImageAssets.ProductsImages.product8) || ImageAssets.appLogos.categories },
    ],
  },
  '7': { // Myntra Insider
    spotlight: [
      { id: 's18', name: 'Insider Exclusive', image: ImageAssets.BannersImages?.bn1 },
      { id: 's19', name: 'Early Access', image: ImageAssets.BannersImages?.bn2 },
    ],
    trending: [
      { id: 't15', name: 'Insider Deals', image: ImageAssets.BannersImages?.bn3 },
      { id: 't16', name: 'Reward Points', image: ImageAssets.BannersImages?.bn4 },
    ],
  },
  '8': { // Electronics
    spotlight: [
      { id: 's20', name: 'Smartphones', image: (ImageAssets.Products && ImageAssets.Products.p1) || ImageAssets.appLogos.categories },
      { id: 's21', name: 'Headphones', image: (ImageAssets.Products && ImageAssets.Products.p2) || ImageAssets.appLogos.categories },
    ],
    trending: [
      { id: 't17', name: 'Laptops', image: (ImageAssets.Products && ImageAssets.Products.p3) || ImageAssets.appLogos.categories },
      { id: 't18', name: 'Cameras', image: (ImageAssets.Products && ImageAssets.Products.p4) || ImageAssets.appLogos.categories },
    ],
  },
  '9': { // Sports
    spotlight: [
      { id: 's23', name: 'Sports Apparel', image: (ImageAssets.Products && ImageAssets.Products.p5) || ImageAssets.appLogos.categories },
      { id: 's24', name: 'Running Shoes', image: (ImageAssets.Products && ImageAssets.Products.p6) || ImageAssets.appLogos.categories },
    ],
    trending: [
      { id: 't19', name: 'Cricket Gear', image: (ImageAssets.Products && ImageAssets.Products.p7) || ImageAssets.appLogos.categories },
      { id: 't20', name: 'Yoga Accessories', image: (ImageAssets.Products && ImageAssets.Products.p8) || ImageAssets.appLogos.categories },
    ],
  },
  '10': { // Footwear
    spotlight: [
      { id: 's26', name: 'Sneakers', image: ImageAssets.Accessories.shoes1 },
      { id: 's27', name: 'Formal Shoes', image: ImageAssets.Accessories.shoes2 },
    ],
    trending: [
      { id: 't21', name: 'Boots', image: ImageAssets.Accessories.shoes3 },
      { id: 't22', name: 'Heels', image: ImageAssets.Accessories.shoes4 },
    ],
  },
  '11': { // Accessories
    spotlight: [
      { id: 's29', name: 'Watches', image: ImageAssets.Jewelry.jewllery3 },
      { id: 's30', name: 'Bags', image: ImageAssets.Bags.bag1 },
    ],
    trending: [
      { id: 't23', name: 'Jewellery', image: ImageAssets.Jewelry.jewllery4 },
      { id: 't24', name: 'Sunglasses', image: ImageAssets.Accessories.sunglasses1 },
    ],
  },
  '12': { // Books
    spotlight: [
      { id: 's32', name: 'Fiction', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog1) || ImageAssets.appLogos.categories },
      { id: 's33', name: 'Non-Fiction', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog2) || ImageAssets.appLogos.categories },
    ],
    trending: [
      { id: 't25', name: 'Children\'s Books', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog3) || ImageAssets.appLogos.categories },
      { id: 't26', name: 'Educational', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog4) || ImageAssets.appLogos.categories },
    ],
  },
};

const CategoriesLogo = ImageAssets.appLogos.categories;

const CategoriesScreen = ({ navigation, route }) => {
  const { theme } = useTheme();

  const getCategoryIdFromName = (name) => {
    if (!name) return '1';
    const foundCategory = categoriesData.find(cat => cat.title.toLowerCase() === name.toLowerCase());
    return foundCategory ? foundCategory.id : '1';
  };
  
  const [activeCategory, setActiveCategory] = useState(() => getCategoryIdFromName(route.params?.initialCategory));

  useEffect(() => {
    if (route.params?.initialCategory) {
      setActiveCategory(getCategoryIdFromName(route.params.initialCategory));
    }
  }, [route.params?.initialCategory]);


  const renderCategoryItem = ({ item }) => (
    <Pressable
      style={[styles.categoryItem, activeCategory === item.id && { backgroundColor: theme.primary }]}
      onPress={() => setActiveCategory(item.id)}
    >
      {activeCategory === item.id && <View style={[styles.activeIndicator, { backgroundColor: theme.accent }]} />}
      <Text style={[styles.categoryText, { color: theme.textMuted }, activeCategory === item.id && { color: theme.text, fontWeight: 'bold' }]}>{item.title}</Text>
    </Pressable>
  );

  const renderContentItem = ({ item }) => (
    <Pressable style={styles.contentItem} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.name, searchTerm: item.name })}>
      <Image source={item.image} style={styles.imagePlaceholder} />
      <Text style={[styles.itemText, { color: theme.text }]}>{item.name}</Text>
    </Pressable>
  );

  const activeContent = categoryContentData[activeCategory] || {};

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <View style={[styles.leftPanel, { backgroundColor: theme.secondary }]}>
        <FlatList
          data={categoriesData}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          style={styles.categoryList}
        />
      </View>
      <ScrollView style={styles.rightPanel}>
        {activeContent.spotlight && (
          <View style={styles.contentSection}>
            <Text style={[styles.sectionHeader, { color: theme.text }]}>Spotlight</Text>
            <View style={styles.gridContainer}>
              {activeContent.spotlight.map((item) => (
                <Pressable key={item.id} style={styles.contentItem} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.name, searchTerm: item.name })}>
                  <Image source={item.image} style={styles.imagePlaceholder} />
                  <Text style={[styles.itemText, { color: theme.text }]}>{item.name}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
        {activeContent.trending && (
          <View style={styles.contentSection}>
            <Text style={[styles.sectionHeader, { color: theme.text }]}>Trending</Text>
            <View style={styles.gridContainer}>
              {activeContent.trending.map((item) => (
                <Pressable key={item.id} style={styles.contentItem} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.name, searchTerm: item.name })}>
                  <Image source={item.image} style={styles.imagePlaceholder} />
                  <Text style={[styles.itemText, { color: theme.text }]}>{item.name}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPanel: {
    width: width * 0.25,
    flex: 1,
  },
  categoryList: {
    paddingVertical: 10,
  },
  categoryItem: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  activeCategoryItem: {},
  activeIndicator: {
    width: 4,
    height: '100%',
    position: 'absolute',
    left: 0,
  },
  categoryText: {
    fontSize: 12,
    textAlign: 'center',
    flex: 1,
  },
  activeCategoryText: {},
  rightPanel: {
    flex: 1,
    paddingHorizontal: 15,
  },
  contentSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 15,
    marginTop: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contentItem: {
    width: (width * 0.75 - 60) / 3,
    alignItems: 'center',
    marginBottom: 20,
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  itemText: {
    fontSize: 11,
    textAlign: 'center',
  },
});

export default CategoriesScreen;


