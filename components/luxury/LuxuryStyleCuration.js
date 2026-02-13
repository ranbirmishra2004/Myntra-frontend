import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Alert, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');

import ImageAssets from '../../utils/imageAssets';

const styleCurationLooks = [
    { id: 'sc1', title: 'The CEO Look', image: ImageAssets.Woman.smartLongCoatInSage },
    { id: 'sc2', title: 'Evening Glam', image: ImageAssets.Bags.bag10 },
    { id: 'sc3', title: 'Weekend Escape', image: ImageAssets.Man.shorts3 },
  ];

const LuxuryStyleCuration = ({ navigation }) => (
  <View style={luxuryStyles.sectionWrapper}>
    <Text style={luxuryStyles.sectionTitle}>STYLE IT LIKE A LUXURY ICON</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={luxuryStyles.styleCurationRow}>
      {styleCurationLooks.map(look => (
        <Pressable key={look.id} style={luxuryStyles.styleCurationCard} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: look.title, searchTerm: look.title })}>
          <Image source={look.image} style={luxuryStyles.styleCurationImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={luxuryStyles.styleCurationGradient}
          >
            <Text style={luxuryStyles.styleCurationTitle}>{look.title}</Text>
          </LinearGradient>
        </Pressable>
      ))}
    </ScrollView>
  </View>
);

const luxuryStyles = StyleSheet.create({
  sectionWrapper: {
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    letterSpacing: 1,
    color: 'gold',
  },
  styleCurationRow: {
    paddingVertical: 10,
  },
  styleCurationCard: {
    width: screenWidth * 0.7,
    height: screenWidth * 0.5,
    marginRight: 15,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: 'gold',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  styleCurationImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  styleCurationGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 15,
  },
  styleCurationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default LuxuryStyleCuration;
