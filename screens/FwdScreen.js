import React from 'react';
import { View, StyleSheet } from 'react-native';
import FwdTabs from '../navigation/FwdTabs';
import Header from '../components/Header'; // Import Header component

import ImageAssets from '../utils/imageAssets';

const FwdLogo = ImageAssets.appLogos.fwd;

const FwdScreen = () => {
  return (
    <View style={styles.container}>
      <Header logoSource={FwdLogo} /> 
      <FwdTabs />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});

export default FwdScreen;
