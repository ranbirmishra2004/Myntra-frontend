import React from 'react';
import { View, ActivityIndicator, StyleSheet, Image } from 'react-native'; // Import Image
import ImageAssets from '../utils/imageAssets'; // Import ImageAssets

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Image source={ImageAssets.appLogos.myntraLogo} style={styles.logo} /> {/* Add Myntra Logo */}
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: { // New style for the logo
    width: 200, // Adjust size as needed
    height: 100, // Adjust size as needed
    resizeMode: 'contain',
    marginBottom: 20,
  },
});

export default SplashScreen;