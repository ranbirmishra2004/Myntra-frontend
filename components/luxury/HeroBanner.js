import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HeroBanner = () => {
  return (
    <View style={styles.heroBanner}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
        style={styles.heroImage}
      />
      <View style={styles.heroOverlay} />
      <View style={styles.heroIcons}>
        <Pressable style={styles.heroIcon}>
          <Ionicons name="heart-outline" size={24} color="white" />
        </Pressable>
        <Pressable style={styles.heroIcon}>
          <Ionicons name="cart-outline" size={24} color="white" />
        </Pressable>
      </View>
      <Text style={styles.heroTitle}>Exclusive Timepieces</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  heroBanner: {
    width: '100%',
    height: 250,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    opacity: 0.7,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  heroIcons: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
  },
  heroIcon: {
    marginLeft: 15,
  },
  heroTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'serif',
    letterSpacing: 1.5,
  },
});

export default HeroBanner;