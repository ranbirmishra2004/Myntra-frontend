import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const TryBeforeYouBuy = () => {
  return (
    <View style={styles.tryBeforeBuyBanner}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} // Placeholder image
        style={styles.tryBeforeBuyImage}
      />
      <View style={styles.tryBeforeBuyOverlay} />
      <Text style={styles.tryBeforeBuyTitle}>TRY BEFORE YOU BUY</Text>
      <Text style={styles.tryBeforeBuySubtitle}>Experience premium service</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tryBeforeBuyBanner: {
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#f0f8ff', // Light pastel background
    justifyContent: 'center',
    alignItems: 'center',
    height: 180,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tryBeforeBuyImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    opacity: 0.6,
  },
  tryBeforeBuyOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  tryBeforeBuyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    zIndex: 1,
  },
  tryBeforeBuySubtitle: {
    fontSize: 16,
    color: '#555',
    zIndex: 1,
    marginTop: 5,
  },
});

export default TryBeforeYouBuy;
