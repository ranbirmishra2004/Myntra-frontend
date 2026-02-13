import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Video } from 'expo-av'; // Use expo-av for video playback

const { width } = Dimensions.get('window');

const VideoBanner = ({ videoUri }) => {
  return (
    <View style={styles.container}>
      <Video
        source={{ uri: videoUri }}
        style={styles.video}
        shouldPlay
        isLooping
        isMuted
        resizeMode="cover"
        useNativeControls={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: width * 0.6, // Adjust aspect ratio as needed
    backgroundColor: 'black', // Placeholder background
  },
  video: {
    width: '100%',
    height: '100%',
  },
});

export default VideoBanner;