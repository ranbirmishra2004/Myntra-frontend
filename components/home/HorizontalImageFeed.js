import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const HorizontalImageFeed = ({ navigation, title, data }) => {
  const { theme } = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title });
  };

  const renderItem = ({ item }) => (
    <Pressable style={[styles.card, { shadowColor: theme.text }]}>
      <Image source={item.image} style={styles.image} />
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title={title} onViewAll={handleViewAll} />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
  },
  list: {
    paddingHorizontal: 12,
  },
  card: {
    marginRight: 15,
    borderRadius: 8,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 150,
    height: 200,
    resizeMode: 'cover',
  },
});

export default HorizontalImageFeed;