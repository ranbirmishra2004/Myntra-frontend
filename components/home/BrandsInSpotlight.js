import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const spotlightBrands = [
  {
    id: '1',
    image: ImageAssets.BannersImages?.bn1,
  },
  {
    id: '2',
    image: ImageAssets.BannersImages?.bn2,
  },
  {
    id: '3',
    image: ImageAssets.BannersImages?.bn3,
  },
  {
    id: '4',
    image: ImageAssets.BannersImages?.bn4,
  },
  {
    id: '5',
    image: ImageAssets.BannersImages?.bn5,
  },
];

const BrandsInSpotlight = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Brands in the Spotlight' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="Brands in the Spotlight" onViewAll={handleViewAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {spotlightBrands.map((brand) => (
          <Pressable key={brand.id} style={styles.card} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: 'Brands in the Spotlight', brandId: brand.id })}>
            <Image source={brand.image} style={styles.brandImage} />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    width: 300,
    height: 180,
    marginRight: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  brandImage: {
    width: '100%',
    height: '100%',
  },
});

export default BrandsInSpotlight;