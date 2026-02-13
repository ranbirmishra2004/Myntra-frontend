import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../src/hooks/useTheme';
import axios from 'axios';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';



const TransactionsScreen = ({ navigation }) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('dateDesc'); // 'dateAsc', 'dateDesc', 'amountAsc', 'amountDesc'
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, [filterType, sortBy, selectedDate]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Login Required', 'Please log in to view your transactions.');
        setTransactions([]);
        return;
      }
      console.log('Token being sent for transactions fetch:', token); // Debugging line
      const response = await axios.get(`${API_URL}/payments/transactions`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { filterType, sortBy, selectedDate: selectedDate?.toISOString() },
      });
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      Alert.alert('Error', 'Failed to fetch transactions.');
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = async (transactionId) => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/payments/transactions/${transactionId}/receipt`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'arraybuffer', // Important for file downloads
      });

      const fileUri = FileSystem.cacheDirectory + `receipt_${transactionId}.pdf`;
      await FileSystem.writeAsStringAsync(fileUri, response.data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      await Sharing.shareAsync(fileUri, {
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
      });
      Alert.alert('Success', 'Receipt downloaded and ready to share!');
    } catch (error) {
      console.error('Error downloading receipt:', error);
      Alert.alert('Error', 'Failed to download receipt.');
    }
  };

  const handleExportHistory = async (format) => {
    Alert.alert('Export History', `Exporting transaction history as ${format}`);
    try {
      // Replace with your actual backend endpoint and authentication
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/payments/transactions/export?format=${format}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Accept': format === 'pdf' ? 'application/pdf' : 'text/csv'
        },
        responseType: 'arraybuffer', // Crucial for binary data like PDF/CSV
      });

      const fileName = `transactions.${format}`;
      const fileUri = FileSystem.cacheDirectory + fileName;

      await FileSystem.writeAsStringAsync(fileUri, response.data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      await Sharing.shareAsync(fileUri, {
        mimeType: format === 'pdf' ? 'application/pdf' : 'text/csv',
        UTI: format === 'pdf' ? 'com.adobe.pdf' : 'public.comma-separated-values',
      });

    } catch (error) {
      console.error('Error exporting history:', error);
      Alert.alert('Error', 'Failed to export transaction history.');
    }
  };

  const onDateChange = (event, selectedDateValue) => {
    const currentDate = selectedDateValue || selectedDate;
    setShowDatePicker(Platform.OS === 'ios');
    setSelectedDate(currentDate);
  };

  const renderTransactionItem = ({ item }) => (
    <View style={[styles.transactionCard, { backgroundColor: theme.secondary }]}>
      <View style={styles.transactionHeader}>
        <Text style={[styles.transactionAmount, { color: theme.text }]}>₹{item.amount.toFixed(2)}</Text>
        <Text style={[styles.transactionStatus, { color: item.status === 'Completed' || item.status === 'Refunded' ? 'green' : theme.text }]}>
          {item.status}
        </Text>
      </View>
      <Text style={[styles.transactionDetail, { color: theme.text }]}>Mode: {item.paymentMode}</Text>
      <Text style={[styles.transactionDetail, { color: theme.text }]}>Type: {item.type}</Text>
      <Text style={[styles.transactionDetail, { color: theme.text }]}>Date: {new Date(item.date).toLocaleString()}</Text>
      <TouchableOpacity style={styles.downloadButton} onPress={() => handleDownloadReceipt(item._id)}>
        <Ionicons name="download" size={16} color={theme.accent} />
        <Text style={[styles.downloadButtonText, { color: theme.accent }]}> Download Receipt</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <View style={[styles.header, { borderBottomColor: theme.secondary }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>My Transactions</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.controls}>
        <Picker
          selectedValue={filterType}
          style={[styles.picker, { color: theme.text, backgroundColor: theme.secondary }]}
          onValueChange={(itemValue) => setFilterType(itemValue)}
          dropdownIconColor={theme.text}
        >
          <Picker.Item label="All Types" value="All" />
          <Picker.Item label="Online Payments" value="Online" />
          <Picker.Item label="Cash on Delivery" value="COD" />
          <Picker.Item label="Refunds" value="Refund" />
        </Picker>

        <Picker
          selectedValue={sortBy}
          style={[styles.picker, { color: theme.text, backgroundColor: theme.secondary }]}
          onValueChange={(itemValue) => setSortBy(itemValue)}
          dropdownIconColor={theme.text}
        >
          <Picker.Item label="Date (Newest First)" value="dateDesc" />
          <Picker.Item label="Date (Oldest First)" value="dateAsc" />
          <Picker.Item label="Amount (Low to High)" value="amountAsc" />
          <Picker.Item label="Amount (High to Low)" value="amountDesc" />
        </Picker>

        <TouchableOpacity style={[styles.datePickerButton, { backgroundColor: theme.secondary }]} onPress={() => setShowDatePicker(true)}>
          <Ionicons name="calendar-outline" size={20} color={theme.text} />
          <Text style={[styles.datePickerButtonText, { color: theme.text }]}>
            {selectedDate ? selectedDate.toLocaleDateString() : 'Select Date'}
          </Text>
        </TouchableOpacity>
        {selectedDate && (
          <TouchableOpacity onPress={() => setSelectedDate(null)} style={styles.clearDateButton}>
            <Ionicons name="close-circle" size={20} color={theme.text} />
          </TouchableOpacity>
        )}

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate || new Date()}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}
      </View>

      <View style={styles.exportButtons}>
        <TouchableOpacity style={[styles.exportButton, { backgroundColor: theme.accent }]} onPress={() => handleExportHistory('pdf')}>
          <Text style={[styles.exportButtonText, { color: theme.primary }]}>Export PDF</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.exportButton, { backgroundColor: theme.accent }]} onPress={() => handleExportHistory('csv')}>
          <Text style={[styles.exportButtonText, { color: theme.primary }]}>Export CSV</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={theme.accent} style={styles.loadingIndicator} />
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item._id}
          renderItem={renderTransactionItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={<Text style={[styles.emptyListText, { color: theme.text }]}>No transactions found.</Text>}
        />
      )}
    </View>
  );
};

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.secondary,
  },
  picker: {
    width: '45%',
    height: 40,
    marginBottom: 10,
    borderRadius: 8,
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    width: '45%',
    justifyContent: 'center',
  },
  datePickerButtonText: {
    marginLeft: 5,
    fontSize: 14,
  },
  clearDateButton: {
    marginBottom: 10,
    padding: 5,
  },
  exportButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: theme.secondary,
  },
  exportButton: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    width: '45%',
  },
  exportButtonText: {
    fontWeight: 'bold',
  },
  listContent: {
    padding: 10,
  },
  transactionCard: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  transactionStatus: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionDetail: {
    fontSize: 14,
    marginBottom: 3,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  downloadButtonText: {
    marginLeft: 5,
    fontWeight: 'bold',
  },
  loadingIndicator: {
    marginTop: 20,
  },
  emptyListText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
  },
});

export default TransactionsScreen;
