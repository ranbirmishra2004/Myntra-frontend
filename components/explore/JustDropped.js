import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import SectionHeader from '../home/SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';

const JustDropped = ({ items, navigation }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="JUST DROPPED" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listContainer}>
        {items.map((item, index) => (
          <Pressable key={index} style={styles.itemCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title, searchTerm: item.title })}>
            <Image source={item.image} style={styles.itemImage} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{item.title}</Text>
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
  itemCard: {
    width: 280,
    height: 380,
    marginRight: 15,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  itemImage: {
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
});

export default JustDropped;
