import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FwdLogo = ({ focused, color, size }) => {
  return (
    <View style={[styles.container, { width: size || 50, height: size || 30 }]}>
      <Text style={[styles.fwdText, { color }]}>Fwd</Text>
      <Text style={[styles.subtitle, { color }]}>Under ₹999</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fwdText: {
    fontSize: 16, // Adjust size as needed
    fontWeight: 'bold',
    fontFamily: 'serif', // Or a custom font if available
  },
  subtitle: {
    fontSize: 10,
    marginTop: -2, // Adjust spacing
  },
});

export default FwdLogo;
