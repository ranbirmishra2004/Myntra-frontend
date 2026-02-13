import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

const TheCollective = () => {
  return (
    <View style={styles.collectiveSection}>
      <Text style={styles.collectiveTitle}>THE COLLECTIVE</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {[
          { name: 'Brand A', logo: 'A' },
          { name: 'Brand B', logo: 'B' },
          { name: 'Brand C', logo: 'C' },
          { name: 'Brand D', logo: 'D' },
          { name: 'Brand E', logo: 'E' },
        ].map((brand, index) => (
          <Pressable key={index} style={styles.collectiveBrandTile}>
            <Text style={styles.collectiveBrandLogo}>{brand.logo}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  collectiveSection: {
    paddingVertical: 20,
    backgroundColor: '#f8f8f8',
  },
  collectiveTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  collectiveBrandTile: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  collectiveBrandLogo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default TheCollective;