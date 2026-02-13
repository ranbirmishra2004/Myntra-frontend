import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';

import ImageAssets from '../../utils/imageAssets';

const luxuryBrands = [
  { id: '1', name: 'Gucci', logo: ImageAssets.BannersImages?.bn1 },
  { id: '2', name: 'Prada', logo: ImageAssets.BannersImages?.bn2 },
  { id: '3', name: 'LV', logo: ImageAssets.BannersImages?.bn3 },
  { id: '4', name: 'Versace', logo: ImageAssets.BannersImages?.bn4 },
  { id: '5', name: 'Burberry', logo: ImageAssets.BannersImages?.bn5 },
];

const LuxuryBrandRow = ({ navigation }) => (
  <View style={luxuryStyles.sectionWrapper}>
    <Text style={luxuryStyles.sectionTitle}>FEATURED LUXURY BRANDS</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={luxuryStyles.brandRowContent}>
      {luxuryBrands.map(brand => (
        <Pressable key={brand.id} style={luxuryStyles.brandCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: brand.name, searchTerm: brand.name })}>
          <Image source={brand.logo} style={luxuryStyles.brandLogo} />
          <Text style={luxuryStyles.brandName}>{brand.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);

const luxuryStyles = StyleSheet.create({
  sectionWrapper: {
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    letterSpacing: 1,
    color: 'gold',
  },
  brandRowContent: {
    //
  },
  brandCard: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'gold',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#111',
    shadowColor: 'gold',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  brandLogo: {
    width: '70%',
    height: '70%',
    resizeMode: 'contain',
  },
  brandName: {
    fontSize: 10,
    marginTop: 5,
    fontWeight: 'bold',
    color: 'silver',
  },
});

export default LuxuryBrandRow;