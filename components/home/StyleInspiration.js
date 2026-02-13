import React from 'react';
import { View, Text, StyleSheet, FlatList, ImageBackground, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

import ImageAssets from '../../utils/imageAssets';

const looks = [
  { id: '1', image: ImageAssets.Woman.classicOversizedSweatshirt1 },
  { id: '2', image: ImageAssets.Woman.jeans2 },
  { id: '3', image: ImageAssets.Woman.knitDressInGreen },
  { id: '4', image: ImageAssets.Woman.smartLongCoatInSage },
];

const StyleInspiration = ({ navigation }) => {
  const { theme } = useTheme();

  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Style Inspiration' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.lookCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: 'Inspired Look', searchTerm: 'Inspired Look' })}>
      <ImageBackground source={item.image} style={styles.lookImage}>
        <View style={styles.overlay}>
          <Text style={styles.lookText}>Get The Look</Text>
        </View>
      </ImageBackground>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Style Inspiration" onViewAll={handleViewAll} />
      <FlatList
        data={looks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
  },
  listContainer: {
    paddingLeft: 20,
  },
  lookCard: {
    width: 250,
    height: 400,
    marginRight: 15,
    borderRadius: 10,
    overflow: 'hidden',
  },
  lookImage: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 15,
  },
  lookText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default StyleInspiration;
