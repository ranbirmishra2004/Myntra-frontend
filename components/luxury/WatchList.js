import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

import ImageAssets from '../../utils/imageAssets';

const WatchList = ({ navigation }) => {
  return (
    <>
      <Text style={styles.watchListTitle}>THE WATCH LIST</Text>
      <View style={styles.watchListContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { brand: 'DIESEL', model: 'DZ4343', image: ImageAssets.Accessories.shoes1 },
            { brand: 'SEIKO', model: 'SNK809', image: ImageAssets.Accessories.shoes2 },
            { brand: 'VERSACE', model: 'VECN00119', image: ImageAssets.Accessories.shoes3 },
            { brand: 'EMPORIO ARMANI', model: 'AR11216', image: ImageAssets.Accessories.shoes4 },
          ].map((watch, index) => (
            <Pressable key={index} style={styles.watchCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: watch.brand, searchTerm: watch.brand })}>
              <Image source={watch.image} style={styles.watchImage} />
              <Text style={styles.watchBrand}>{watch.brand}</Text>
              <Text style={styles.watchModel}>{watch.model}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  watchListTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 15,
    color: '#333',
  },
  watchListContainer: {
    paddingBottom: 15,
  },
  watchCard: {
    width: width * 0.7, // Take up 70% of the screen width
    marginHorizontal: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#222',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  watchImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  watchBrand: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    marginTop: 10,
  },
  watchModel: {
    color: '#ccc',
    fontSize: 14,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
});

export default WatchList;