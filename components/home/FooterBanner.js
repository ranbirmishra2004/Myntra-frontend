import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import ImageAssets from '../../utils/imageAssets';

const FooterBanner = () => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      {/* Footer Image */}
      <Image source={ImageAssets.FooterImage.footer1} style={styles.footerImage} />

      {/* Shop on the Go */}
      <View style={styles.section}>
        <Text style={[styles.title, { color: theme.text }]}>Shop on the go</Text>
        <Pressable style={[styles.downloadButton, { backgroundColor: theme.accent }]}>
          <Text style={[styles.downloadButtonText, { color: theme.primary }]}>GET THE MYNTRA APP</Text>
        </Pressable>
      </View>

      {/* Why Shop with Us? */}
      <View style={styles.section}>
        <Text style={[styles.title, { color: theme.text }]}>Why Shop with Us?</Text>
        <View style={styles.benefitsContainer}>
          <View style={styles.benefitItem}>
            <Feather name="truck" size={24} color={theme.accent} />
            <Text style={[styles.benefitText, { color: theme.text }]}>Free Shipping</Text>
          </View>
          <View style={styles.benefitItem}>
            <Feather name="refresh-cw" size={24} color={theme.accent} />
            <Text style={[styles.benefitText, { color: theme.text }]}>Easy Returns</Text>
          </View>
          <View style={styles.benefitItem}>
            <Feather name="award" size={24} color={theme.accent} />
            <Text style={[styles.benefitText, { color: theme.text }]}>100% Original Products</Text>
          </View>
        </View>
      </View>

      {/* Keep in Touch */}
      <View style={styles.section}>
        <Text style={[styles.title, { color: theme.text }]}>Keep in touch</Text>
        <View style={styles.socialIcons}>
          <Pressable style={styles.socialIconWrapper}>
            <Feather name="facebook" size={24} color={theme.text} />
          </Pressable>
          <Pressable style={styles.socialIconWrapper}>
            <Feather name="twitter" size={24} color={theme.text} />
          </Pressable>
          <Pressable style={styles.socialIconWrapper}>
            <Feather name="youtube" size={24} color={theme.text} />
          </Pressable>
          <Pressable style={styles.socialIconWrapper}>
            <Feather name="instagram" size={24} color={theme.text} />
          </Pressable>
        </View>
      </View>

      {/* Customer Service */}
      <View style={styles.section}>
        <Text style={[styles.title, { color: theme.text }]}>Customer Service</Text>
        <Pressable>
          <Text style={[styles.linkText, { color: theme.accent }]}>Contact Us</Text>
        </Pressable>
        <Pressable>
          <Text style={[styles.linkText, { color: theme.accent }]}>FAQs</Text>
        </Pressable>
        <Pressable>
          <Text style={[styles.linkText, { color: theme.accent }]}>Track Order</Text>
        </Pressable>
      </View>

      {/* 100% SECURE PAYMENTS */}
      <View style={styles.section}>
        <Text style={[styles.title, { color: theme.text }]}>100% SECURE PAYMENTS</Text>
        <Text style={[styles.paymentText, { color: theme.textMuted }]}>All major credit & debit cards accepted</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  footerImage: {
    width: '100%',
    height: 150, // Adjust height as needed
    resizeMode: 'contain',
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  downloadButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  downloadButtonText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  benefitsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10,
  },
  benefitItem: {
    alignItems: 'center',
    width: '30%',
  },
  benefitText: {
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center',
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  socialIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  linkText: {
    fontSize: 14,
    marginBottom: 8,
  },
  paymentText: {
    fontSize: 14,
  },
});

export default FooterBanner;