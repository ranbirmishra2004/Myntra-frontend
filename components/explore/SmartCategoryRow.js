import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../src/hooks/useTheme';

const SmartCategoryRow = ({ categories, navigation }) => {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState('Women');
  const scale = new Animated.Value(1);

  const handlePress = (category) => {
    setActiveCategory(category.name);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate('ViewAllProductsScreen', { title: category.name, searchTerm: category.name });
  };

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.container, { backgroundColor: theme.primary }]}>
      {categories.map((category) => {
        const isActive = activeCategory === category.name;
        return (
          <Pressable
            key={category.name}
            style={styles.categoryItem}
            onPress={() => handlePress(category)}
            onPressIn={() => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start()}
            onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
          >
            <Animated.View style={[styles.iconContainer, isActive && { shadowColor: theme.accent }, { transform: [{ scale: isActive ? 1.1 : 1 }] }]}>
              <LinearGradient
                colors={isActive ? [theme.accent, '#ff9a8b'] : [theme.secondary, theme.secondary]}
                style={styles.gradientBorder}
              >
                <Feather name={category.icon} size={28} color={isActive ? theme.primary : theme.text} />
              </LinearGradient>
            </Animated.View>
            <Text style={[styles.categoryText, { color: theme.text }, isActive && { color: theme.accent }]}>
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingLeft: 20,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  gradientBorder: {
    width: '100%',
    height: '100%',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SmartCategoryRow;
