import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';

const FooterBenefits = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.secondary, borderTopColor: theme.secondary }]}>
      <View style={styles.benefitItem}>
        <Feather name="shield" size={28} color={theme.text} />
        <Text style={[styles.benefitTitle, { color: theme.text }]}>100% ORIGINAL</Text>
        <Text style={[styles.benefitSubtitle, { color: theme.text }]}>guarantee for all products</Text>
      </View>
      <View style={styles.benefitItem}>
        <Feather name="refresh-cw" size={28} color={theme.text} />
        <Text style={[styles.benefitTitle, { color: theme.text }]}>Return within 14days</Text>
        <Text style={[styles.benefitSubtitle, { color: theme.text }]}>of receiving your order</Text>
      </View>
      <View style={styles.benefitItem}>
        <Feather name="truck" size={28} color={theme.text} />
        <Text style={[styles.benefitTitle, { color: theme.text }]}>Get free delivery</Text>
        <Text style={[styles.benefitSubtitle, { color: theme.text }]}>for every order</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderTopWidth: 1,
  },
  benefitItem: {
    alignItems: 'center',
    maxWidth: 120,
  },
  benefitTitle: {
    marginTop: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  benefitSubtitle: {
    textAlign: 'center',
    fontSize: 12,
  },
});

export default FooterBenefits;
