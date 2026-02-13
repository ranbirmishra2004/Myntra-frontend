import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

import ImageAssets from '../utils/imageAssets';

const productImages = [
  ...Object.values(ImageAssets.Accessories),
  ...Object.values(ImageAssets.Bags),
  ...Object.values(ImageAssets.Jewelry),
  ...Object.values(ImageAssets.Man),
  ...Object.values(ImageAssets.Woman),
  ...Object.values(ImageAssets.Products),
  ...Object.values(ImageAssets.ProductsImages),
  ...Object.values(ImageAssets.MensWear),
  ...Object.values(ImageAssets.WomensWear),
  ...Object.values(ImageAssets.KidsWear),
  ...Object.values(ImageAssets.NewArrivals),
];

const generateProducts = (sectionTitle) => {
  const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'Gucci', 'Louis Vuitton', 'Zara', 'H&M', 'Tommy Hilfiger', 'Calvin Klein'];
  const products = [];
  
  for (let i = 1; i <= 60; i++) {
    products.push({
      _id: i.toString(),
      images: [productImages[i % productImages.length]],
      brand: brands[i % brands.length],
      name: `${sectionTitle} ${i}`,
      price: 799 + i * 100,
      originalPrice: 1299 + i * 150,
      averageRating: parseFloat((3.0 + (i % 15) / 10).toFixed(1)), // Ensure realistic floating point
      totalReviews: 50 + i * 2,
      discount: 15 + (i % 40),
      isFavorite: false,
    });
  }
  return products;
};

const ViewAllProductsScreen = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const sectionTitle = route?.params?.title || 'Products';
  const [products, setProducts] = useState(generateProducts(sectionTitle));
  const [searchText, setSearchText] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [sortBy, setSortBy] = useState('popular');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const handleSearch = (text) => {
    setSearchText(text);
    if (text === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p =>
        p.brand.toLowerCase().includes(text.toLowerCase()) ||
        p.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  const handleSort = (sortOption) => {
    setSortBy(sortOption);
    let sorted = [...filteredProducts];
    
    switch(sortOption) {
      case 'price-low':
        sorted.sort((a, b) => parseInt(a.price) - parseInt(b.price));
        break;
      case 'price-high':
        sorted.sort((a, b) => parseInt(b.price) - parseInt(a.price));
        break;
      case 'rating':
        sorted.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'newest':
        sorted.reverse();
        break;
      default:
        break;
    }
    setFilteredProducts(sorted);
    setShowSortMenu(false);
  };

  const toggleFavorite = (itemId) => {
    const updated = products.map(p => 
      p._id === itemId ? { ...p, isFavorite: !p.isFavorite } : p
    );
    setProducts(updated);
    setFilteredProducts(updated.filter(p => {
      if (searchText === '') return true;
      return p.brand.toLowerCase().includes(searchText.toLowerCase()) ||
             p.name.toLowerCase().includes(searchText.toLowerCase());
    }));
  };

  const renderItem = ({ item }) => (
    <Pressable 
      style={[styles.productCard, { backgroundColor: theme.secondary }]} 
      onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}
    >
      <View style={styles.imageContainer}>
        <Image source={item.images[0]} style={styles.productImage} />
        <Pressable 
          style={styles.wishlistIcon}
          onPress={() => toggleFavorite(item._id)}
        >
          <FontAwesome 
            name={item.isFavorite ? 'heart' : 'heart-o'} 
            size={20} 
            color={item.isFavorite ? '#FF3F6C' : theme.text} 
          />
        </Pressable>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}% OFF</Text>
        </View>
      </View>
      <View style={styles.productInfo}>
        <Text style={[styles.brand, { color: theme.text }]} numberOfLines={1}>{item.brand}</Text>
        <Text style={[styles.name, { color: theme.textMuted }]} numberOfLines={2}>{item.name}</Text>
        <Text style={[styles.price, { color: theme.text }]} numberOfLines={1}>₹{item.price}</Text>
        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            <FontAwesome name="star" size={12} color="#FFD700" />
            <Text style={styles.rating}>{item.averageRating}</Text>
          </View>
          <Text style={[styles.reviewCount, { color: theme.textMuted }]}>({item.totalReviews})</Text>
        </View>
      </View>
    </Pressable>
  );

  const numColumns = 2;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.primary }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.secondary }]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{sectionTitle}</Text>
        <Pressable>
          <MaterialIcons name="share" size={24} color={theme.accent} />
        </Pressable>
      </View>

      {/* Search & Filter Bar */}
      <View style={styles.toolbarContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.secondary }]}>
          <Feather name="search" size={18} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search..."
            placeholderTextColor={theme.textMuted}
            value={searchText}
            onChangeText={handleSearch}
          />
          {searchText ? (
            <Pressable onPress={() => handleSearch('')}>
              <Feather name="x" size={18} color={theme.textMuted} />
            </Pressable>
          ) : null}
        </View>

        <Pressable 
          style={[styles.sortButton, { backgroundColor: theme.secondary }]}
          onPress={() => setShowSortMenu(!showSortMenu)}
        >
          <MaterialIcons name="sort" size={20} color={theme.accent} />
        </Pressable>
      </View>

      {/* Sort Menu */}
      {showSortMenu && (
        <View style={[styles.sortMenu, { backgroundColor: theme.secondary }]}>
          {[
            { label: 'Popular', value: 'popular' },
            { label: 'Price: Low to High', value: 'price-low' },
            { label: 'Price: High to Low', value: 'price-high' },
            { label: 'Rating', value: 'rating' },
            { label: 'Newest', value: 'newest' },
          ].map((option) => (
            <Pressable
              key={option.value}
              style={[
                styles.sortOption,
                sortBy === option.value && { backgroundColor: theme.accent + '20' }
              ]}
              onPress={() => handleSort(option.value)}
            >
              <Text style={[
                styles.sortOptionText,
                { color: sortBy === option.value ? theme.accent : theme.text }
              ]}>
                {option.label}
              </Text>
              {sortBy === option.value && (
                <Feather name="check" size={18} color={theme.accent} />
              )}
            </Pressable>
          ))}
        </View>
      )}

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
    flex: 1,
    textAlign: 'center',
    color: theme.text,
  },
  toolbarContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 20,
    height: 42,
    backgroundColor: theme.secondary,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: theme.text,
  },
  sortButton: {
    width: 42,
    height: 42,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    backgroundColor: theme.secondary,
  },
  sortMenu: {
    marginHorizontal: 15,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
    elevation: 3,
    backgroundColor: theme.secondary,
  },
  sortOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: theme.border,
  },
  sortOptionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 5,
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
  wishlistIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  discountBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: theme.accent,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  productInfo: {
    padding: 10,
  },
  brand: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
    color: theme.text,
  },
  name: {
    fontSize: 11,
    marginBottom: 4,
    minHeight: 22,
    color: theme.textMuted,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
    color: theme.text,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.text,
  },
  reviewCount: {
    fontSize: 10,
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

export default ViewAllProductsScreen;


