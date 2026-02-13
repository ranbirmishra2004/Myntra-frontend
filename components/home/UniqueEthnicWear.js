import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const UniqueEthnicWear = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Unique Ethnic Wear' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="UNIQUE ETHNIC" onViewAll={handleViewAll} />
      <View style={styles.imageContainer}>
        <Image
          source={ImageAssets.WomensWear.womens1_png} // Using a local asset
          style={styles.image}
        />
      </View>
      <Pressable style={styles.ctaButton} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: 'Unique Ethnic Wear' })}>
        <Text style={styles.ctaText}>Explore</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#FFF5EE',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    fontFamily: 'serif',
    marginBottom: 10,
  },
  imageContainer: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ctaButton: {
    backgroundColor: '#ff3f6c',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 20,
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default UniqueEthnicWear;