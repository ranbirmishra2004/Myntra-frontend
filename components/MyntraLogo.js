import React from 'react';
import { Image, StyleSheet } from 'react-native';
import ImageAssets from '../utils/imageAssets';

const MyntraLogo = ({ style }) => {
  return (
    <Image
      source={ImageAssets.appLogos.myntraNewLogo}
      style={[styles.logo, style]}
    />
  );
};

const styles = StyleSheet.create({
  logo: {
    width: 80,
    height: 60,
    resizeMode: 'contain',
  },
});

export default MyntraLogo;
