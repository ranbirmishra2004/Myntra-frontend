import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const searches = [
  'Cargo Pants',
  'White Sneakers',
  'Kurtas',
  'Oversized T-shirts',
  'Sandals',
  'Watches',
];

const TrendingSearches = ({ navigation }) => {
  const { theme } = useTheme();

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.pill, { backgroundColor: theme.secondary }]}
      onPress={() => navigation.navigate('ViewAllProductsScreen', { title: `Search Results for "${item}"`, searchTerm: item })}
    >
      <Text style={[styles.pillText, { color: theme.text }]}>{item}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Trending Searches" />
      <FlatList
        data={searches}
        renderItem={renderItem}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  listContainer: {
    paddingHorizontal: 0,
    paddingTop: 10,
  },
  pill: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default TrendingSearches;