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
  sizeCategory: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
    marginTop: 10,
    marginBottom: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 8,
    backgroundColor: theme.background,
    marginBottom: 15,
  },
  picker: {
    height: 50,
    width: '100%',
    color: theme.text,
  },
});

const SizeDetailsScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [clothingSize, setClothingSize] = useState('M');
  const [shoeSize, setShoeSize] = useState('UK 9');
  const [waistSize, setWaistSize] = useState('32');
  const [chestSize, setChestSize] = useState('40');

  const handleSave = () => {
    alert('Size details saved!');
    // In a real app, you would send this data to your backend
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Size Details</Text>
      </View>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Size Profile</Text>
          <Text style={styles.sectionContent}>
            Providing your size details helps us recommend products that fit you best and reduce returns.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sizeCategory}>Clothing Sizes</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>T-Shirt/Shirt Size</Text>
            <TextInput
              style={styles.textInput}
              value={clothingSize}
              onChangeText={setClothingSize}
              placeholder="e.g., S, M, L, XL"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Waist Size (inches)</Text>
            <TextInput
              style={styles.textInput}
              value={waistSize}
              onChangeText={setWaistSize}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Chest Size (inches)</Text>
            <TextInput
              style={styles.textInput}
              value={chestSize}
              onChangeText={setChestSize}
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.sizeCategory}>Footwear Sizes</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Shoe Size</Text>
            <TextInput
              style={styles.textInput}
              value={shoeSize}
              onChangeText={setShoeSize}
              placeholder="e.g., UK 9, US 10, EU 43"
            />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Sizes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SizeDetailsScreen;
