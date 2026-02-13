import React from 'react';
import { View, Text, StyleSheet, Pressable, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const FragranceAndBeauty = ({ navigation }) => {
  return (
    <>
      <Text style={styles.fragranceBeautyTitle}>FRAGRANCE & BEAUTY</Text>
      <View style={styles.fragranceBeautyGrid}>
        {[
          { name: 'Luxury Perfume', image: ImageAssets.Products.p1 },
          { name: 'Premium Skincare', image: ImageAssets.Products.p2 },
          { name: 'High-End Lipstick', image: ImageAssets.Products.p3 },
          { name: 'Designer Foundation', image: ImageAssets.Products.p4 },
        ].map((item, index) => (
          <Pressable key={index} style={styles.fragranceBeautyCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.name, searchTerm: item.name })}>
            <Image source={item.image} style={styles.fragranceBeautyImage} />
            <Text style={styles.fragranceBeautyText}>{item.name}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  fragranceBeautyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 15,
    color: '#333',
  },
  fragranceBeautyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  fragranceBeautyCard: {
    width: (width - 40) / 2, // Two columns with some padding
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  fragranceBeautyImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  fragranceBeautyText: {
    padding: 10,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default FragranceAndBeauty;