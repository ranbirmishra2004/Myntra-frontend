import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import MyntraLogo from './MyntraLogo';
import { useTheme } from '../src/hooks/useTheme';
import LocationBottomSheet from './LocationBottomSheet';

const Header = ({ onSearchPress, navigation, logoSource }) => {
  const { theme, isDarkMode } = useTheme();

  const [isSheetVisible, setSheetVisible] = useState(false);
  const [location, setLocation] = useState('RQFH+4GX – Patheriya Ja…');

  const handleSelectAddress = (address) => {
    setLocation(`${address.name} - ${address.pincode}`);
    setSheetVisible(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? (theme?.secondary ?? '#1E1E1E') : '#fff1e6' }]}>
      <View style={styles.topRow}>
        <Pressable style={styles.locationContainer} onPress={() => setSheetVisible(true)}>
          <Feather name="map-pin" size={16} color={theme?.text ?? '#000000'} />
          <Text style={[styles.locationText, { color: theme?.text ?? '#000000' }]}>Deliver to {location}</Text>
          <Feather name="chevron-down" size={16} color={theme?.text ?? '#000000'} />
        </Pressable>
        <View style={styles.iconsContainerTopRow}>
          <Pressable style={styles.iconWrapperTopRow}>
            <Feather name="user" size={22} color={theme?.text ?? '#000000'} />
          </Pressable>
        </View>
      </View>
      <View style={styles.bottomRow}>
        {logoSource ? (
          <Image
            source={typeof logoSource === 'string' ? { uri: logoSource } : logoSource}
            style={styles.headerLogo}
          />
        ) : (
          <MyntraLogo style={styles.headerLogo} />
        )}
        <Pressable onPress={onSearchPress} style={styles.searchBarContainer}>
          <View style={[styles.searchBar, { backgroundColor: theme?.primary ?? '#FFFFFF', shadowColor: isDarkMode ? '#fff' : '#000' }]}>
            <View style={styles.logoContainer}>
              <MyntraLogo style={{ width: 30, height: 30 }} />
            </View>
            <Text style={[styles.searchInputPlaceholder, { color: isDarkMode ? theme.text : '#A9A9A9' }]}>Search "Shoes"</Text>
            <Feather name="search" size={2} color={isDarkMode ? theme.text : '#A9A9A9'} style={styles.searchIcon} />
          </View>
        </Pressable>
        <View style={styles.iconsContainerBottomRow}>
          <Pressable style={styles.iconWrapperBottomRow} onPress={() => navigation.navigate('NotificationsScreen')}>
            <Feather name="bell" size={22} color={theme?.text ?? '#000000'} />
            <View style={[styles.notificationBadge, { backgroundColor: theme?.accent ?? '#FF3F6C', borderColor: isDarkMode ? (theme?.secondary ?? '#1E1E1E') : '#fff1e6' }]}>
              <Text style={styles.notificationText}>3</Text>
            </View>
          </Pressable>
          <Pressable style={styles.iconWrapperBottomRow} onPress={() => navigation.navigate('WishlistScreen')}>
            <Feather name="heart" size={22} color={theme?.text ?? '#000000'} />
          </Pressable>
        </View>
      </View>
      <LocationBottomSheet
        visible={isSheetVisible}
        onClose={() => setSheetVisible(false)}
        onSelectAddress={handleSelectAddress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    paddingBottom: 10,
    paddingHorizontal: 15,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontWeight: '700',
    marginHorizontal: 8,
    fontSize: 14,
  },
  iconsContainerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapperTopRow: {
    marginLeft: 22,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBarContainer: {
    flex: 1,
    marginRight: 10,
  },
  iconsContainerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapperBottomRow: {
    marginLeft: 15,
    position: 'relative',
  },
  notificationBadge: {
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -5,
    right: -10,
    borderWidth: 2,
  },
  notificationText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 50,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4,
  },
  searchInputPlaceholder: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  searchIcon: {
    marginLeft: 'auto',
  },
  logoContainer: {
    marginRight: 8,
  },
  headerLogo: {
    width: 30,
    height: 40,
    resizeMode: 'contain',
    marginRight: 10, // Spacing between logo and search bar
  },
});

export default Header;