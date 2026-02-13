import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../src/hooks/useTheme';

const BottomNavigationBar = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();

  const tabs = [
    { name: 'Home', icon: 'home', screen: 'Home' },
    { name: 'Categories', icon: 'apps', screen: 'Categories' },
    { name: 'Studio', icon: 'videocam', screen: 'Studio' },
    { name: 'Explore', icon: 'search', screen: 'Explore' },
    { name: 'Profile', icon: 'person', screen: 'Profile' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.primary, borderTopColor: theme.secondary }]}>
      {tabs.map((tab) => {
        const isFocused = route.name === tab.screen;
        return (
          <Pressable
            key={tab.name}
            onPress={() => navigation.navigate(tab.screen)}
            style={styles.tabButton}
          >
            <Ionicons
              name={isFocused ? tab.icon : `${tab.icon}-outline`}
              size={24}
              color={isFocused ? theme.accent : theme.text}
            />
            <Text style={[styles.tabLabel, { color: theme.text }, isFocused && { color: theme.accent, fontWeight: 'bold' }]}>
              {tab.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 5,
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 2,
  },
});

export default BottomNavigationBar;