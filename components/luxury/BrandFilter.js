import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';

const BrandFilter = () => {
  return (
    <View style={styles.brandFilterContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {['SEIKO', 'EMPORIO ARMANI', 'VERSACE', 'DIESEL', 'GUCCI', 'PRADA'].map((brand, index) => (
          <Pressable key={index} style={styles.brandChip}>
            <Text style={styles.brandChipText}>{brand}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  brandFilterContainer: {
    paddingVertical: 15,
    backgroundColor: '#f8f8f8',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  brandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  brandChipText: {
    marginLeft: 5,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default BrandFilter;