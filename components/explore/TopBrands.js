import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const TopBrands = ({ brands, navigation }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="TOP BRANDS" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {brands.map((brand, index) => (
          <Pressable key={index} style={[styles.brandCard, { backgroundColor: theme.secondary }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: brand.name, searchTerm: brand.name })}>
            <Image source={brand.logo} style={styles.brandImage} />
            <Text style={[styles.brandName, { color: theme.text }]}>{brand.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  listContainer: {
    paddingLeft: 20,
    paddingTop: 10,
  },
  brandCard: {
    width: 120,
    height: 120,
    marginRight: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  brandImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  brandName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default TopBrands;
