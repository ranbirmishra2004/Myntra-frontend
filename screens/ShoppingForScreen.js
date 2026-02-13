import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
    marginBottom: 10,
  },
  sectionContent: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.background,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: theme.border,
  },
  profileAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  profileAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.buttonText,
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
  },
  profileRole: {
    fontSize: 12,
    color: theme.textSecondary,
  },
  addProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.accent,
    paddingVertical: 12,
    borderRadius: 25,
    marginVertical: 10,
  },
  addProfileButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

const ShoppingForScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const currentProfile = { name: 'Ranbir Mishra', role: 'Admin', initial: 'R' };
  const otherProfiles = [
    { name: 'Priya Sharma', role: 'Family Member', initial: 'P' },
    { name: 'Amit Kumar', role: 'Friend', initial: 'A' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping For</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Manage Shopping Profiles</Text>
          <Text style={styles.sectionContent}>
            Create and manage different shopping profiles for yourself, family, or friends. This helps in tailoring recommendations and tracking orders separately.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Profile</Text>
          <View style={styles.profileCard}>
            <View style={styles.profileAvatar}>
              <Text style={styles.profileAvatarText}>{currentProfile.initial}</Text>
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>{currentProfile.name}</Text>
              <Text style={styles.profileRole}>{currentProfile.role}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color="green" />
          </View>
        </View>

        {otherProfiles.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Other Profiles</Text>
            {otherProfiles.map((profile, index) => (
              <TouchableOpacity key={index} style={styles.profileCard} onPress={() => alert(`Switching to ${profile.name}'s profile`)}>
                <View style={styles.profileAvatar}>
                  <Text style={styles.profileAvatarText}>{profile.initial}</Text>
                </View>
                <View style={styles.profileDetails}>
                  <Text style={styles.profileName}>{profile.name}</Text>
                  <Text style={styles.profileRole}>{profile.role}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={[styles.section, { paddingVertical: 5 }]}>
          <TouchableOpacity style={styles.addProfileButton} onPress={() => alert('Add New Profile feature coming soon!')}>
            <Ionicons name="person-add-outline" size={24} color={theme.buttonText} />
            <Text style={styles.addProfileButtonText}>Add New Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ShoppingForScreen;
