import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const internationalBrands = [
  {
    id: '1',
    logo: ImageAssets.BannersImages?.bna1,
    price: '₹2,999',
  },
  {
    id: '2',
    logo: ImageAssets.BannersImages?.bna3,
    price: '₹1,499',
  },
  {
    id: '3',
    logo: ImageAssets.BannersImages?.bna4,
    price: '₹3,499',
  },
  {
    id: '4',
    logo: ImageAssets.Woman.brandsForHim1,
    price: '₹1,999',
  },
  {
    id: '5',
    logo: ImageAssets.Man.c_1,
    price: '₹2,499',
  },
];

const InternationalBrandsRadar = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'International Brands Radar' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="International Brands Radar" onViewAll={handleViewAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {internationalBrands.map((brand) => (
          <Pressable key={brand.id} style={styles.card} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: `Shop ${brand.name || 'Brand'}`, searchTerm: brand.name })}>
            <Image source={brand.logo} style={styles.brandLogo} />
            <Text style={styles.price}>{brand.price}</Text>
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
    width: 150,
    height: 180,
    marginRight: 10,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  brandLogo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  price: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default InternationalBrandsRadar;