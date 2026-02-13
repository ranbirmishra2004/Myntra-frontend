import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const EthnicDesigner = () => {
  return (
    <View style={styles.ethnicDesignerCard}>
      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1622305511039-b9e4a3b1f1f1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }} // Placeholder
        style={styles.ethnicDesignerImage}
      />
      <Text style={styles.ethnicDesignerTitle}>The Bridal Collection</Text>
      <Text style={styles.ethnicDesignerSubtitle}>Exquisite designs for your special day</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  ethnicDesignerCard: {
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
  ethnicDesignerImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  ethnicDesignerTitle: {
    fontSize: 22,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    color: '#333',
  },
  ethnicDesignerSubtitle: {
    fontSize: 16,
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 15,
    color: '#666',
  },
});

export default EthnicDesigner;
