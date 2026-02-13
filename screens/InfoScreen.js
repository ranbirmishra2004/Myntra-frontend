import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme'; // Assuming useTheme hook is available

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
  contentContainer: {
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
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
  },
  linksContainer: {
    marginTop: 5,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  linkIcon: {
    marginRight: 10,
  },
  linkText: {
    fontSize: 15,
    color: theme.accent,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200, // Ensure it's visible even with little content
  },
  emptyStateText: {
    fontSize: 18,
    color: theme.textSecondary,
    textAlign: 'center',
    marginTop: 10,
  },
});

const InfoScreen = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const { title, content } = route.params || {};

  // Define default sections if no specific title/content is passed via route params
  const defaultSections = [
    {
      title: 'About Us',
      content: 'Myntra is India\\\'s largest e-commerce store for fashion and lifestyle products. We aim to provide a hassle-free and enjoyable shopping experience to shoppers across the country with the widest range of brands and products on our portal.',
    },
    {
      title: 'Contact Us',
      links: [
        { icon: 'mail-outline', text: 'support@myntra.com', action: () => Linking.openURL('mailto:support@myntra.com') },
        { icon: 'call-outline', text: '+91 80 6156 1999', action: () => Linking.openURL('tel:+918061561999') },
        { icon: 'chatbox-outline', text: 'Live Chat', action: () => alert('Opening live chat...') },
      ],
    },
    {
      title: 'Legal Information',
      links: [
        { icon: 'document-outline', text: 'Terms & Conditions', action: () => alert('Navigating to Terms & Conditions') },
        { icon: 'shield-checkmark-outline', text: 'Privacy Policy', action: () => alert('Navigating to Privacy Policy') },
        { icon: 'reader-outline', text: 'Cookie Policy', action: () => alert('Navigating to Cookie Policy') },
      ],
    },
    {
      title: 'Follow Us',
      links: [
        { icon: 'logo-facebook', text: 'Facebook', action: () => Linking.openURL('https://www.facebook.com/myntra') },
        { icon: 'logo-instagram', text: 'Instagram', action: () => Linking.openURL('https://www.instagram.com/myntra') },
        { icon: 'logo-twitter', text: 'Twitter', action: () => Linking.openURL('https://twitter.com/myntra') },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title || 'More Information'}</Text>
      </View>
      <ScrollView>
        {title && content ? ( // If specific title and content are passed, display them
          <View style={styles.contentContainer}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <Text style={styles.sectionContent}>{content}</Text>
          </View>
        ) : ( // Otherwise, display the default sections
          defaultSections.length > 0 ? (
            defaultSections.map((section, index) => (
              <View key={index} style={styles.contentContainer}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                {section.content && <Text style={styles.sectionContent}>{section.content}</Text>}
                {section.links && (
                  <View style={styles.linksContainer}>
                    {section.links.map((link, linkIndex) => (
                      <TouchableOpacity key={linkIndex} style={styles.linkItem} onPress={link.action}>
                        <Ionicons name={link.icon} size={20} color={theme.textSecondary} style={styles.linkIcon} />
                        <Text style={styles.linkText}>{link.text}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            ))
          ) : (
            <View style={styles.emptyStateContainer}>
              <Ionicons name="information-circle-outline" size={80} color={theme.textSecondary} />
              <Text style={styles.emptyStateText}>No information available.</Text>
            </View>
          )
        )}
      </ScrollView>
    </View>
  );
};

export default InfoScreen;
