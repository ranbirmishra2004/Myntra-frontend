import React, { useState } from 'react';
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
    marginBottom: 15,
  },
  sectionContent: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    marginRight: 10,
    marginBottom: 10,
  },
  optionButtonSelected: {
    backgroundColor: theme.accent,
    borderColor: theme.accent,
  },
  optionText: {
    color: theme.text,
    fontSize: 14,
  },
  optionTextSelected: {
    color: theme.buttonText,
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
});

const SkinAndHairScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [skinType, setSkinType] = useState('Combination');
  const [skinConcerns, setSkinConcerns] = useState(['Acne', 'Pigmentation']);
  const [hairType, setHairType] = useState('Normal');
  const [hairConcerns, setHairConcerns] = useState(['Hairfall']);

  const toggleSelection = (state, setState, item) => {
    if (Array.isArray(state)) {
      setState(
        state.includes(item) ? state.filter((i) => i !== item) : [...state, item]
      );
    } else {
      setState(item);
    }
  };

  const skinTypes = ['Oily', 'Dry', 'Combination', 'Normal'];
  const availableSkinConcerns = ['Acne', 'Anti-aging', 'Pigmentation', 'Sensitivity', 'Dullness'];
  const hairTypes = ['Oily', 'Dry', 'Normal'];
  const availableHairConcerns = ['Dandruff', 'Hairfall', 'Frizz', 'Split Ends', 'Color Treated'];

  const handleSave = () => {
    alert('Skin and Hair details saved!');
    // In a real app, you would send this data to your backend
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Skin & Hair Profile</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tell Us About Your Skin</Text>
          <Text style={styles.sectionContent}>
            Help us recommend the best skincare products by sharing your skin type and main concerns.
          </Text>

          <Text style={[styles.label, { marginBottom: 5 }]}>Your Skin Type:</Text>
          <View style={styles.optionContainer}>
            {skinTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.optionButton, skinType === type && styles.optionButtonSelected]}
                onPress={() => setSkinType(type)}
              >
                <Text style={[styles.optionText, skinType === type && styles.optionTextSelected]}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { marginBottom: 5 }]}>Your Skin Concerns:</Text>
          <View style={styles.optionContainer}>
            {availableSkinConcerns.map((concern) => (
              <TouchableOpacity
                key={concern}
                style={[styles.optionButton, skinConcerns.includes(concern) && styles.optionButtonSelected]}
                onPress={() => toggleSelection(skinConcerns, setSkinConcerns, concern)}
              >
                <Text style={[styles.optionText, skinConcerns.includes(concern) && styles.optionTextSelected]}>{concern}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tell Us About Your Hair</Text>
          <Text style={styles.sectionContent}>
            Get personalized hair care recommendations by telling us about your hair type and concerns.
          </Text>

          <Text style={[styles.label, { marginBottom: 5 }]}>Your Hair Type:</Text>
          <View style={styles.optionContainer}>
            {hairTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.optionButton, hairType === type && styles.optionButtonSelected]}
                onPress={() => setHairType(type)}
              >
                <Text style={[styles.optionText, hairType === type && styles.optionTextSelected]}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.label, { marginBottom: 5 }]}>Your Hair Concerns:</Text>
          <View style={styles.optionContainer}>
            {availableHairConcerns.map((concern) => (
              <TouchableOpacity
                key={concern}
                style={[styles.optionButton, hairConcerns.includes(concern) && styles.optionButtonSelected]}
                onPress={() => toggleSelection(hairConcerns, setHairConcerns, concern)}
              >
                <Text style={[styles.optionText, hairConcerns.includes(concern) && styles.optionTextSelected]}>{concern}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SkinAndHairScreen;
