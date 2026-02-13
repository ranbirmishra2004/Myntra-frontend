import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';

const SectionHeader = ({ title, onViewAll }) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Pressable onPress={onViewAll} style={[styles.viewAllButton, { backgroundColor: theme.accent }]}>
        <Text style={[styles.viewAllText, { color: theme.primary }]}>View All</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  title: {
    fontSize: 24, // Increased for prominence
    fontWeight: '800',
  },
  viewAllButton: {
    paddingHorizontal: 12, // Increased padding
    paddingVertical: 6,    // Increased padding
    borderRadius: 5,
  },
  viewAllText: {
    fontSize: 14, // Increased from 12
    fontWeight: '700',
  },
});

export default SectionHeader;