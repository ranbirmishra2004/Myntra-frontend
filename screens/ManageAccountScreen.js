import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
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
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.background,
  },
  saveButton: {
    backgroundColor: theme.accent,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: theme.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  listItemText: {
    fontSize: 16,
    color: theme.text,
  },
  lastListItem: {
    borderBottomWidth: 0,
  }
});

const ManageAccountScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [name, setName] = React.useState('Ranbir Mishra');
  const [email, setEmail] = React.useState('ranbir.m@example.com');
  const [phone, setPhone] = React.useState('+91 9876543210');

  const handleSave = () => {
    alert('Changes saved!');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manage Account</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.textInput}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Email Preferences</Text>
          <TouchableOpacity style={styles.listItem} onPress={() => alert('Toggle Marketing Emails')}>
            <Text style={styles.listItemText}>Marketing Emails</Text>
            <Ionicons name="toggle-sharp" size={28} color={theme.accent} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem} onPress={() => alert('Toggle Order Updates')}>
            <Text style={styles.listItemText}>Order Updates</Text>
            <Ionicons name="toggle-sharp" size={28} color={theme.accent} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.listItem, styles.lastListItem]} onPress={() => alert('Toggle Wishlist Notifications')}>
            <Text style={styles.listItemText}>Wishlist Notifications</Text>
            <Ionicons name="toggle-sharp" size={28} color={theme.accent} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Password & Security</Text>
          <TouchableOpacity style={styles.listItem} onPress={() => alert('Change Password')}>
            <Text style={styles.listItemText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.listItem, styles.lastListItem]} onPress={() => alert('Two-Factor Authentication')}>
            <Text style={styles.listItemText}>Two-Factor Authentication</Text>
            <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ManageAccountScreen;
