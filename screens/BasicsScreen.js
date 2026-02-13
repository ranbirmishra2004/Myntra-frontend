import React, { useState } from 'react';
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
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: theme.border,
  },
  radioButtonSelected: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  radioText: {
    marginLeft: 8,
    color: theme.text,
  },
  radioTextSelected: {
    color: theme.buttonText,
  },
});

const BasicsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [name, setName] = useState('Ranbir Mishra');
  const [gender, setGender] = useState('Male');
  const [dob, setDob] = useState('01/01/1990');
  const [location, setLocation] = useState('Bangalore, India');

  const handleSave = () => {
    alert('Basic information saved!');
    // In a real app, you would send this data to your backend
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Basics</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Basic Information</Text>
          <Text style={styles.sectionContent}>
            Keep your basic details updated to help us provide you with personalized recommendations and services.
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.textInput}
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.radioGroup}>
              <TouchableOpacity
                style={[styles.radioButton, gender === 'Male' && styles.radioButtonSelected]}
                onPress={() => setGender('Male')}
              >
                <Ionicons name={gender === 'Male' ? 'radio-button-on' : 'radio-button-off'} size={20} color={gender === 'Male' ? theme.buttonText : theme.text} />
                <Text style={[styles.radioText, gender === 'Male' && styles.radioTextSelected]}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioButton, gender === 'Female' && styles.radioButtonSelected]}
                onPress={() => setGender('Female')}
              >
                <Ionicons name={gender === 'Female' ? 'radio-button-on' : 'radio-button-off'} size={20} color={gender === 'Female' ? theme.buttonText : theme.text} />
                <Text style={[styles.radioText, gender === 'Female' && styles.radioTextSelected]}>Female</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioButton, gender === 'Other' && styles.radioButtonSelected]}
                onPress={() => setGender('Other')}
              >
                <Ionicons name={gender === 'Other' ? 'radio-button-on' : 'radio-button-off'} size={20} color={gender === 'Other' ? theme.buttonText : theme.text} />
                <Text style={[styles.radioText, gender === 'Other' && styles.radioTextSelected]}>Other</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Date of Birth</Text>
            <TextInput
              style={styles.textInput}
              value={dob}
              onChangeText={setDob}
              placeholder="DD/MM/YYYY"
              keyboardType="numbers-and-punctuation"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={styles.textInput}
              value={location}
              onChangeText={setLocation}
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default BasicsScreen;
