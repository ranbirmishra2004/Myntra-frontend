import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Animated } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const subCategories = {
  Women: [
    { name: 'Dresses', image: ImageAssets.Woman.classicOversizedSweatshirt1 },
    { name: 'Tops', image: ImageAssets.Woman.ultimateCropBandeauTops1 },
    { name: 'Kurtas', image: ImageAssets.Woman.kurti1 },
    { name: 'Sarees', image: ImageAssets.Woman.western1 },
    { name: 'Heels', image: ImageAssets.Woman.heels1 },
    { name: 'Bags', image: ImageAssets.Bags.bag1 },
  ],
  Men: [
    { name: 'T-Shirts', image: ImageAssets.Man.tshirts8 },
    { name: 'Shirts', image: ImageAssets.Man.shirts8 },
    { name: 'Jeans', image: ImageAssets.Man.jeans1 },
    { name: 'Trousers', image: ImageAssets.Man.pants10 },
    { name: 'Shoes', image: ImageAssets.Accessories.shoes4 },
    { name: 'Watches', image: ImageAssets.Jewelry.jewllery10 },
  ],
  // Add more categories
};

const MagazineGrid = ({ category }) => {
  const { theme } = useTheme();
  const [data, setData] = useState(subCategories[category] || []);
  const scale = new Animated.Value(1);

  useEffect(() => {
    setData(subCategories[category] || []);
  }, [category]);

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.card, { backgroundColor: theme.primary }]}
      onPressIn={() => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Image source={item.image} style={styles.image} />
        <View style={styles.overlay}>
          <Text style={styles.cardTitle}>{item.name}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.name}
      numColumns={3}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  card: {
    width: '31%',
    aspectRatio: 3 / 4,
    margin: '1%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 8,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default MagazineGrid;