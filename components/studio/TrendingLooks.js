import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const TrendingLooks = ({ looks, navigation }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="Trending Looks" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {looks.map((look) => (
          <Pressable key={look.id} style={styles.card} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: look.title, searchTerm: look.title })}>
            <Image source={look.image} style={styles.image} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{look.title}</Text>
              <Pressable style={[styles.cta, { backgroundColor: theme.accent }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: look.title, searchTerm: look.title })}>
                <Text style={[styles.ctaText, { color: theme.primary }]}>Shop the Look</Text>
              </Pressable>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
  },
  listContainer: {
    paddingLeft: 20,
    paddingTop: 10,
  },
  card: {
    width: 280,
    height: 380,
    marginRight: 15,
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 15,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  cta: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  ctaText: {
    fontWeight: 'bold',
  },
});

export default TrendingLooks;
