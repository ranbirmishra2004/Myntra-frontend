import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const StoriesInspire = () => {
  return (
    <View style={styles.storiesBanner}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }}
        style={styles.storiesImage}
      />
      <View style={styles.storiesOverlay} />
      <Text style={styles.storiesTitle}>STORIES THAT INSPIRE</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  storiesBanner: {
    marginVertical: 15,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  storiesImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
    opacity: 0.6,
  },
  storiesOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  storiesTitle: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textAlign: 'center',
  },
});

export default StoriesInspire;
