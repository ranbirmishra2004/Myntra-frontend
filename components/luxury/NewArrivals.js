import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const NewArrivals = () => {
  return (
    <View style={styles.promoBanner}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} // Placeholder image
        style={styles.promoBannerImage}
      />
      <Text style={styles.promoBannerTitle}>NEW ARRIVALS</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  promoBanner: {
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  promoBannerImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  promoBannerTitle: {
    position: 'absolute',
    top: 20,
    left: 20,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default NewArrivals;
