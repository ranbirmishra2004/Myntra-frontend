import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const categories = ['Men', 'Women', 'Kids', 'Footwear', 'Beauty', 'Accessories', 'Home'];

const CategoryNavBar = () => {
  const [activeCategory, setActiveCategory] = React.useState('Men');

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((category) => (
          <View
            key={category}
            style={[
              styles.tab,
              activeCategory === category && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeCategory === category && styles.activeTabText,
              ]}
              onPress={() => setActiveCategory(category)}
            >
              {category}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 5,
    backgroundColor: '#f0f0f0',
  },
  activeTab: {
    backgroundColor: '#ff3f6c',
  },
  tabText: {
    color: '#000',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
  },
});

export default CategoryNavBar;
