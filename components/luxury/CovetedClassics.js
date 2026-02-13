import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const CovetedClassics = () => {
  return (
    <View style={styles.sectionCard}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} // Placeholder image
        style={styles.sectionCardImage}
      />
      <Text style={styles.sectionCardTitle}>COVETED CLASSICS</Text>
      <Text style={styles.sectionCardSubtitle}>An invitation to indulge</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionCard: {
    margin: 15,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionCardImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  sectionCardTitle: {
    fontSize: 22,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    color: '#333',
  },
  sectionCardSubtitle: {
    fontSize: 16,
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 15,
    color: '#666',
  },
});

export default CovetedClassics;
