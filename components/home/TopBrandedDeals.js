import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import SectionHeader from './SectionHeader';
import ImageAssets from '../../utils/imageAssets';

const TopBrandedDeals = ({ navigation }) => {
  const handleViewAll = () => {
    navigation.navigate('ViewAllProductsScreen', { title: 'Top Branded Deals' });
  };

  return (
    <View style={styles.container}>
      <SectionHeader title="Top Branded Deals" onViewAll={handleViewAll} />
      <View style={styles.card}>
        <Image
          source={ImageAssets.MensWear.mensB_13}
          style={styles.image}
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Up to 60% Off</Text>
        </View>
        <Text style={styles.brand}>Roadster</Text>
      </View>
      <View style={styles.card}>
        <Image
          source={ImageAssets.WomensWear.womensB_14}
          style={styles.image}
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Min. 40% Off</Text>
        </View>
        <Text style={styles.brand}>HRX by Hrithik Roshan</Text>
      </View>
      <View style={styles.card}>
        <Image
          source={ImageAssets.KidsWear.kidsB_15}
          style={styles.image}
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Flat 50% Off</Text>
        </View>
        <Text style={styles.brand}>Puma Kids</Text>
      </View>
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
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255, 63, 108, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  brand: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 10,
  },
});

export default TopBrandedDeals;
