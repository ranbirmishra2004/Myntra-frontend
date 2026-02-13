import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function SizeGuideScreen({ navigation }) {
  const sizeCharts = {
    'Men Casual': {
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      measurements: {
        chest: ['34-36', '36-38', '38-40', '40-42', '42-44', '44-46'],
        waist: ['28-30', '30-32', '32-34', '34-36', '36-38', '38-40'],
        length: ['27', '28', '29', '30', '31', '32']
      }
    },
    'Women Western': {
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      measurements: {
        bust: ['32', '34', '36', '38', '40'],
        waist: ['24', '26', '28', '30', '32'],
        hips: ['34', '36', '38', '40', '42']
      }
    },
    'Kids Girls': {
      sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
      measurements: {
        chest: ['21', '23', '25', '27', '29'],
        waist: ['20', '22', '24', '25', '26'],
        length: ['24', '27', '30', '33', '36']
      }
    }
  };

  const renderSizeChart = (category, chart) => (
    <View key={category} style={styles.chartContainer}>
      <Text style={styles.categoryTitle}>{category}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCell, styles.headerCell]}>Size</Text>
            {Object.keys(chart.measurements).map(measurement => (
              <Text key={measurement} style={[styles.tableCell, styles.headerCell]}>
                {measurement.charAt(0).toUpperCase() + measurement.slice(1)} (inches)
              </Text>
            ))}
          </View>
          {chart.sizes.map((size, index) => (
            <View key={size} style={styles.tableRow}>
              <Text style={[styles.tableCell, styles.sizeCell]}>{size}</Text>
              {Object.values(chart.measurements).map((measurementArray, i) => (
                <Text key={i} style={styles.tableCell}>{measurementArray[index]}</Text>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Size Guide</Text>
      <Text style={styles.description}>
        Find your perfect fit with our detailed size charts. Measurements are in inches.
      </Text>

      {Object.entries(sizeCharts).map(([category, chart]) => renderSizeChart(category, chart))}

      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>Measuring Tips:</Text>
        <Text style={styles.tip}>• Use a flexible measuring tape</Text>
        <Text style={styles.tip}>• Measure over undergarments</Text>
        <Text style={styles.tip}>• Keep the tape snug but not tight</Text>
        <Text style={styles.tip}>• Compare with your best-fitting garment</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Back to Product</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10, color: '#333' },
  description: { fontSize: 16, textAlign: 'center', marginBottom: 30, color: '#666', lineHeight: 24 },
  chartContainer: { marginBottom: 30, backgroundColor: '#fff', borderRadius: 10, padding: 15 },
  categoryTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  table: { minWidth: 300 },
  tableHeader: { flexDirection: 'row', borderBottomWidth: 2, borderBottomColor: '#ddd', paddingBottom: 10 },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 10 },
  tableCell: { flex: 1, textAlign: 'center', fontSize: 14, color: '#333' },
  headerCell: { fontWeight: 'bold', color: '#000' },
  sizeCell: { fontWeight: 'bold', color: 'tomato' },
  tipsContainer: { backgroundColor: '#fff', borderRadius: 10, padding: 20, marginBottom: 20 },
  tipsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  tip: { fontSize: 14, marginBottom: 8, color: '#666', lineHeight: 20 },
  backButton: { backgroundColor: 'tomato', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  backButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});