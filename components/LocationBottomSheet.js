import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { coerceBool } from '../utils/coerceBool';

const LocationBottomSheet = ({ visible, onClose, onSelectAddress, addresses, selectedAddressId }) => {
  const [currentSelectedId, setCurrentSelectedId] = useState(selectedAddressId);
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    setCurrentSelectedId(selectedAddressId);
  }, [selectedAddressId]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={coerceBool(visible)}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Select Delivery Location</Text>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={24} color="#333" />
            </TouchableOpacity>
          </View>
          <ScrollView>
            <View style={styles.pincodeContainer}>
              <TextInput
                style={styles.pincodeInput}
                placeholder="Enter Pincode"
                value={pincode}
                onChangeText={setPincode}
                keyboardType="number-pad"
                maxLength={6}
              />
              <TouchableOpacity
                style={[styles.checkButton, pincode.length !== 6 && styles.disabledButton]}
                disabled={pincode.length !== 6}
              >
                <Text style={styles.checkButtonText}>Check Pincode</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.actionRow}>
                <Ionicons name="locate-outline" size={24} color="#ff3f6c" />
                <Text style={styles.actionText}>Use my current location</Text>
                <Feather name="chevron-right" size={20} color="#888" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionRow}>
                <Ionicons name="search-outline" size={24} color="#ff3f6c" />
                <Text style={styles.actionText}>Search location</Text>
                <Feather name="chevron-right" size={20} color="#888" />
              </TouchableOpacity>
            </View>
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.divider} />
            </View>
            <View style={styles.savedAddressesContainer}>
              <Text style={styles.savedAddressesTitle}>Select Saved Address</Text>
              {addresses && addresses.map((address) => (
                <TouchableOpacity
                  key={address._id}
                  style={[
                    styles.addressCard,
                    currentSelectedId === address._id && styles.selectedCard,
                  ]}
                  onPress={() => {
                    setCurrentSelectedId(address._id);
                    onSelectAddress(address);
                  }}
                >
                  <View style={styles.addressLeft}>
                    <Ionicons name="location-pin" size={24} color="#555" />
                  </View>
                  <View style={styles.addressMiddle}>
                    <View style={styles.addressNameRow}>
                      <Text style={styles.addressName}>{address.name}</Text>
                      <Text style={styles.addressPincode}>{address.zipCode}</Text>
                    </View>
                    {address.addressType && (
                      <View style={styles.addressTypeBadge}>
                        <Text style={styles.addressTypeText}>{address.addressType.toUpperCase()}</Text>
                      </View>
                    )}
                    <Text style={styles.addressText} numberOfLines={2} ellipsizeMode="tail">
                      {`${address.street}, ${address.city}, ${address.state}`}
                    </Text>
                  </View>
                  <View style={styles.addressRight}>
                    {currentSelectedId === address._id ? (
                      <Ionicons name="checkmark-circle" size={24} color="#ff3f6c" />
                    ) : (
                      <Ionicons name="ellipse-outline" size={24} color="#ccc" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.addAddressButton}>
                <Text style={styles.addAddressButtonText}>+ Add New Address</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: 'white',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      padding: 20,
      height: '80%',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingBottom: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#eee',
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#0D2B4F', // Dark navy
    },
    pincodeContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 20,
    },
    pincodeInput: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 8,
      paddingHorizontal: 15,
      paddingVertical: 12,
      fontSize: 16,
    },
    checkButton: {
      marginLeft: 10,
    },
    checkButtonText: {
      color: '#ff3f6c',
      fontWeight: 'bold',
      fontSize: 16,
    },
    disabledButton: {
      opacity: 0.5,
    },
    quickActions: {
      marginBottom: 20,
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
    },
    actionText: {
      flex: 1,
      marginLeft: 15,
      fontSize: 16,
      color: '#333',
    },
    dividerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 10,
    },
    divider: {
      flex: 1,
      height: 1,
      backgroundColor: '#eee',
    },
    dividerText: {
      marginHorizontal: 10,
      color: '#888',
      fontWeight: '500',
    },
    savedAddressesContainer: {
      marginTop: 10,
    },
    savedAddressesTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#333',
      marginBottom: 15,
    },
    addressCard: {
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: '#eee',
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
      backgroundColor: 'white',
    },
    selectedCard: {
      borderColor: '#ff3f6c',
      backgroundColor: 'rgba(255, 63, 108, 0.05)',
    },
    addressLeft: {
      marginRight: 15,
    },
    addressMiddle: {
      flex: 1,
    },
    addressNameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    addressName: {
      fontWeight: 'bold',
      fontSize: 16,
      color: '#333',
      marginRight: 10,
    },
    addressPincode: {
      color: '#555',
    },
    addressTypeBadge: {
      backgroundColor: '#eee',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 5,
      alignSelf: 'flex-start',
      marginBottom: 8,
    },
    addressTypeText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#555',
    },
    addressText: {
      color: '#888',
    },
    addressRight: {
      justifyContent: 'center',
    },
    addAddressButton: {
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ff3f6c',
        borderStyle: 'dashed',
        alignItems: 'center',
        marginTop: 10,
    },
    addAddressButtonText: {
        color: '#ff3f6c',
        fontWeight: 'bold',
    },
  });

export default LocationBottomSheet;