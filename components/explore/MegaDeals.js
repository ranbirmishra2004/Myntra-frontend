import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const MegaDeals = ({ deals, navigation }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="MEGA DEALS" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {deals.map((deal, index) => (
          <Pressable key={index} style={styles.dealCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: deal.title, searchTerm: deal.title })}>
            <Image source={deal.image} style={styles.dealImage} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{deal.title}</Text>
              <Text style={styles.discount}>{deal.discount}</Text>
            </View>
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
  dealCard: {
    width: 280,
    height: 180,
    marginRight: 15,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  dealImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 15,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  discount: {
    color: '#ff3f6c',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default MegaDeals;
