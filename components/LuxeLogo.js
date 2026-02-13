import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LuxeLogo = ({ focused, color = '#3e4152' }) => {
  const activeColor = '#ff3f6c'; // Pink for active state
  const inactiveColor = '#3e4152'; // Dark gray for inactive state

  return (
    <View style={styles.container}>
      <Text style={[styles.luxeText, { color: focused ? activeColor : inactiveColor }]}>LUXE</Text>
      <Text style={[styles.subtitle, { color: focused ? activeColor : inactiveColor }]}>Luxury</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  luxeText: {
    fontSize: 18, // Bigger size for better visibility
    fontFamily: 'serif', // Minimal serif-style
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 12,
    marginTop: -2, // Adjust spacing
  },
});

export default LuxeLogo;
