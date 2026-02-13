import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { BlurView } from 'expo-blur';
import { Feather } from '@expo/vector-icons';

const LuxuryHeader = ({ navigation, logoSource }) => {
  return (
    <BlurView intensity={95} style={luxuryStyles.headerContainer}>
      <View style={luxuryStyles.headerContent}>
        <View style={luxuryStyles.logoContainer}>
          {logoSource ? (
            <Image source={logoSource} style={{ width: 80, height: 30, resizeMode: 'contain' }} />
          ) : (
            <>
              <Text style={luxuryStyles.luxeText}>LUXE</Text>
              <View style={luxuryStyles.goldUnderline} />
            </>
          )}
        </View>
        <Pressable style={luxuryStyles.searchIconContainer} onPress={() => navigation.navigate('Search')}>
          <Feather name="search" size={20} color="gold" />
        </Pressable>
      </View>
      <Text style={luxuryStyles.headerSubtitle}>
        Curated luxury from the world’s finest brands
      </Text>
    </BlurView>
  );
};

const luxuryStyles = StyleSheet.create({
  headerContainer: {
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  luxeText: {
    fontSize: 28,
    fontWeight: 'bold',
    fontStyle: 'italic',
    letterSpacing: 1,
    color: 'gold',
  },
  goldUnderline: {
    height: 2,
    width: 60,
    backgroundColor: 'gold',
    marginLeft: 5,
    marginBottom: 5,
  },
  searchIconContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 8,
    overflow: 'hidden',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 10,
    textAlign: 'center',
    fontStyle: 'italic',
    color: 'silver',
  },
});

export default LuxuryHeader;