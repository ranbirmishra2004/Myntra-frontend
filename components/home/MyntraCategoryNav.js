import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';

const TABS = ['All', 'Men', 'Women', 'Kids'];
const ALL_CATEGORIES = {
  All: [
    { name: 'Fashion', icon: 'figma' },
    { name: 'Beauty', icon: 'droplet' },
    { name: 'Home', icon: 'home' },
    { name: 'Footwear', icon: 'shopping-cart' },
    { name: 'Accessories', icon: 'watch' },
    { name: 'Jewellery', icon: 'shield' },
    { name: 'Gifting', icon: 'gift' },
  ],
  Men: [
    { name: 'Casual', icon: 't-shirt' },
    { name: 'Ethnic', icon: 'flag' },
    { name: 'Footwear', icon: 'shopping-bag' },
    { name: 'Sports', icon: 'zap' },
    { name: 'Essentials', icon: 'box' },
    { name: 'Add-ons', icon: 'plus-circle' },
    { name: 'Grooming', icon: 'scissors' },
    { name: 'Boys', icon: 'user' },
  ],
  Women: [
    { name: 'Western', icon: 'headphones' },
    { name: 'Ethnic', icon: 'gitlab' },
    { name: 'Fusion', icon: 'aperture' },
    { name: 'Footwear', icon: 'shopping-bag' },
    { name: 'Beauty', icon: 'droplet' },
    { name: 'Essentials', icon: 'box' },
    { name: 'Jewellery', icon: 'shield' },
    { name: 'Add-ons', icon: 'plus-circle' },
    { name: 'Home', icon: 'home' },
    { name: 'Sportswear', icon: 'zap' },
    { name: 'Girls', icon: 'user' },
  ],
  Kids: [
    { name: 'Girls', icon: 'smile' },
    { name: 'Boys', icon: 'user' },
    { name: 'Infants', icon: 'gitlab' },
    { name: 'Teens', icon: 'feather' },
    { name: 'Add-ons', icon: 'plus-circle' },
  ],
};

const MyntraCategoryNav = ({ navigation }) => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState('All');

  const displayedCategories = ALL_CATEGORIES[activeTab] || ALL_CATEGORIES.All;

  return (
    <View style={[styles.container, { backgroundColor: theme.primary, borderBottomColor: theme.secondary }]}>
      <View style={styles.tabBar}>
        <View style={styles.tabs}>
          {TABS.map((tab) => (
            <Pressable
              key={tab}
              style={[styles.tab, activeTab === tab && { borderBottomColor: theme.accent }]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, { color: theme.text }, activeTab === tab && { color: theme.accent }]}>
                {tab}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable style={styles.gridIcon} onPress={() => navigation.navigate('HomeTab', { screen: 'CategoriesScreen' })}>
          <Feather name="grid" size={24} color={theme.text} />
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
        {displayedCategories.map((category) => (
          <Pressable key={category.name} style={styles.categoryCard} onPress={() => navigation.navigate('HomeTab', { screen: 'CategoriesScreen', params: { initialCategory: category.name } })}>
            <View style={[styles.iconContainer, { backgroundColor: 'rgba(255, 63, 108, 0.1)' }]}>
              <Feather name={category.icon} size={32} color={theme.accent} />
            </View>
            <Text style={[styles.categoryText, { color: theme.text }]}>{category.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 15,
    borderBottomWidth: 1,
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  tabs: {
    flexDirection: 'row',
  },
  tab: {
    marginRight: 20,
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabText: {
    fontSize: 18,
    fontWeight: '600',
  },
  gridIcon: {
    padding: 5,
  },
  categoryRow: {
    paddingTop: 15,
    paddingLeft: 12,
    paddingRight: 12,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 25,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default MyntraCategoryNav;