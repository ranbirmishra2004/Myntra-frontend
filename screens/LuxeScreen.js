import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../src/hooks/useTheme';
import ImageAssets from '../utils/imageAssets';
import Header from '../components/Header';

const LuxeScreen = ({ navigation }) => {
  const { theme } = useTheme();

  const luxeData = [
    { id: '1', image: ImageAssets.WomensWear.womens1_3, title: 'Elegant Dresses' },
    { id: '2', image: ImageAssets.MensWear.mens13_3, title: 'Sharp Suits' },
    { id: '3', image: ImageAssets.WomensWear.womens6_1, title: 'Designer Bags' },
    { id: '4', image: ImageAssets.MensWear.mens18_1, title: 'Luxury Watches' },
    { id: '5', image: ImageAssets.WomensWear.womens7_1, title: 'Fine Jewelry' },
    { id: '6', image: ImageAssets.MensWear.mens19_1, title: 'Leather Shoes' },
    { id: '7', image: ImageAssets.WomensWear.womens10_1, title: 'High Fashion Gowns' },
    { id: '8', image: ImageAssets.MensWear.mens20_1, title: 'Premium Casuals' },
    { id: '9', image: ImageAssets.WomensWear.womens11_1, title: 'Trendy Accessories' },
    { id: '10', image: ImageAssets.MensWear.mens21_1, title: 'Smart Ethnic Wear' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <Header navigation={navigation} logoSource={ImageAssets.appLogos.luxery} />
      <ScrollView>
        <View style={styles.headerContainer}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Experience Luxury</Text>
          <Text style={[styles.headerSubtitle, { color: theme.text }]}>Curated collection of high-end fashion</Text>
        </View>
        <View style={styles.grid}>
          {luxeData.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <Image source={item.image} style={styles.image} />
              <View style={styles.overlay}>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
  card: {
    width: '45%',
    marginBottom: 20,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 250,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 10,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LuxeScreen;