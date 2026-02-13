import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, FlatList, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import { coerceBool } from '../../utils/coerceBool';

const recentSearches = ['Shoes', 'Kurtas', 'Watches', 'Jeans'];
const trendingKeywords = ['T-shirts', 'Dresses', 'Handbags', 'Sneakers'];

const SearchOverlay = ({ visible, onClose }) => {
  const { theme } = useTheme();
  const [searchText, setSearchText] = useState('');

  return (
    <Modal visible={coerceBool(visible)} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: theme.primary }]}>
        <View style={[styles.header, { borderBottomColor: theme.secondary }]}>
          <Pressable onPress={onClose}>
            <Feather name="arrow-left" size={24} color={theme.text} />
          </Pressable>
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search for brands & products"
            placeholderTextColor={theme.text}
            value={searchText}
            onChangeText={setSearchText}
            autoFocus
          />
        </View>
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Searches</Text>
            <FlatList
              data={recentSearches}
              renderItem={({ item }) => (
                <Pressable style={[styles.item, { borderBottomColor: theme.secondary }]}>
                  <Text style={[styles.itemText, { color: theme.text }]}>{item}</Text>
                </Pressable>
              )}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Trending Keywords</Text>
            <FlatList
              data={trendingKeywords}
              renderItem={({ item }) => (
                <Pressable style={[styles.item, { borderBottomColor: theme.secondary }]}>
                  <Text style={[styles.itemText, { color: theme.text }]}>{item}</Text>
                </Pressable>
              )}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 18,
  },
  content: {
    padding: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
  },
});

export default SearchOverlay;