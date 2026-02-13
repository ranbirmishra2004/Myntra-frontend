import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Linking } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginLeft: 10,
  },
  searchBarContainer: {
    padding: 15,
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  searchTextInput: {
    backgroundColor: theme.card,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: theme.text,
    borderWidth: 1,
    borderColor: theme.border,
  },
  section: {
    backgroundColor: theme.card,
    margin: 15,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 15,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  listItemText: {
    fontSize: 16,
    color: theme.text,
    flex: 1,
  },
  lastListItem: {
    borderBottomWidth: 0,
  },
  contactOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  contactButton: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.border,
  },
  contactButtonText: {
    fontSize: 12,
    color: theme.text,
    marginTop: 5,
  },
});

const HelpCenterScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [searchText, setSearchText] = useState('');

  const helpCategories = [
    { name: 'My Orders & Delivery', icon: 'shopping-bag' },
    { name: 'Payments & Refunds', icon: 'payment' },
    { name: 'Returns & Exchanges', icon: 'assignment-return' },
    { name: 'Account & Profile', icon: 'person' },
    { name: 'Myntra Insider', icon: 'star' },
    { name: 'Technical Support', icon: 'build' },
  ];

  const quickLinks = [
    { title: 'FAQs', action: () => navigation.navigate('InfoScreen', { title: 'FAQs', content: 'Explore our frequently asked questions for quick answers to common queries about Myntra, orders, payments, and more.' }) },
    { title: 'Privacy Policy', action: () => navigation.navigate('InfoScreen', { title: 'PRIVACY POLICY', content: 'Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.' }) },
    { title: 'Terms of Use', action: () => navigation.navigate('InfoScreen', { title: 'TERMS OF USE', content: 'Please read these terms and conditions carefully before using Our Service. Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions.' }) },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
      </View>
      <View style={styles.searchBarContainer}>
        <TextInput
          style={styles.searchTextInput}
          placeholder="Search for help topics..."
          placeholderTextColor={theme.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help Categories</Text>
          {helpCategories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.listItem, index === helpCategories.length - 1 && styles.lastListItem]}
              onPress={() => alert(`Navigating to ${category.name} section`)}
            >
              <MaterialIcons name={category.icon} size={20} color={theme.text} />
              <Text style={styles.listItemText}>{category.name}</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          {quickLinks.map((link, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.listItem, index === quickLinks.length - 1 && styles.lastListItem]}
              onPress={link.action}
            >
              <Text style={styles.listItemText}>{link.title}</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          <View style={styles.contactOptionsContainer}>
            <TouchableOpacity style={styles.contactButton} onPress={() => alert('Opening live chat')}>
              <Ionicons name="chatbox-ellipses-outline" size={30} color={theme.accent} />
              <Text style={styles.contactButtonText}>Live Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactButton} onPress={() => Linking.openURL('tel:+918061561999')}>
              <Ionicons name="call-outline" size={30} color={theme.accent} />
              <Text style={styles.contactButtonText}>Call Us</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactButton} onPress={() => Linking.openURL('mailto:support@myntra.com')}>
              <Ionicons name="mail-outline" size={30} color={theme.accent} />
              <Text style={styles.contactButtonText}>Email Us</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HelpCenterScreen;