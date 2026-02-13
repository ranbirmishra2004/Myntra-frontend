import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const athleisureItems = [
  {
    id: '1',
    image: ImageAssets.MensWear.mens16_2,
  },
  {
    id: '2',
    image: ImageAssets.WomensWear.womens17_1,
  },
  {
    id: '3',
    image: ImageAssets.KidsWear.kidsK_9_1,
  },
  {
    id: '4',
    image: ImageAssets.MensWear.mens19_2,
  },
  {
    id: '5',
    image: ImageAssets.WomensWear.womens16_4,
  },
];

const YearOfAthleisure = ({ navigation }) => {
  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'The Year of Athleisure' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="The Year of Athleisure" onViewAll={handleViewAll} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {athleisureItems.map((item) => (
          <Pressable key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.image} />
          </Pressable>
        ))}
      </ScrollView>
      <Pressable style={styles.ctaButton}>
        <Text style={styles.ctaText}>Shop Now</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    marginRight: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  image: {
    width: 150,
    height: 220,
    borderRadius: 10,
  },
  ctaButton: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  ctaText: {
    fontSize: 14,
    color: '#ff3f6c',
    fontWeight: 'bold',
  },
});

export default YearOfAthleisure;