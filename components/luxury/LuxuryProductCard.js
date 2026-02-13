import React, { useRef } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Animated, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth } = Dimensions.get('window');

const LuxuryProductCard = ({ product, navigation, theme }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={() => navigation.push('ProductDetailScreen', { product: { ...product, isLuxury: true } })} // Pass isLuxury flag
      style={luxuryStyles.luxuryProductCardContainer}
    >
      <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, luxuryStyles.luxuryProductCardContent]}>
        <Image source={{ uri: product.image }} style={luxuryStyles.luxuryProductImage} />
        <View style={luxuryStyles.luxuryProductInfo}>
          <Text style={luxuryStyles.luxuryProductBrand}>{product.brand?.toUpperCase()}</Text>
          <Text style={luxuryStyles.luxuryProductTitle}>{product.name}</Text>
          <View style={luxuryStyles.luxuryProductPriceContainer}>
            <Text style={luxuryStyles.luxuryProductPrice}>₹{product.price?.toFixed(2)}</Text>
            {product.authenticityBadge && (
              <MaterialIcons name="verified" size={16} color="gold" style={luxuryStyles.authenticityBadgeIcon} />
            )}
          </View>
          {product.luxuryPackaging && (
            <Text style={luxuryStyles.luxuryPackagingText}>Free Luxury Packaging</Text>
          )}
        </View>
        {product.badge && (
          <LinearGradient
            colors={['rgba(255,215,0,0.7)', 'rgba(255,215,0,0.3)']}
            style={luxuryStyles.luxuryProductBadge}
          >
            <Text style={luxuryStyles.luxuryProductBadgeText}>{product.badge}</Text>
          </LinearGradient>
        )}
      </Animated.View>
    </Pressable>
  );
};

const luxuryStyles = StyleSheet.create({
  luxuryProductCardContainer: {
    width: screenWidth * 0.45, // About 2 cards per row
    marginRight: 15,
    marginBottom: 15,
  },
  luxuryProductCardContent: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: 'gold',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
    backgroundColor: '#1a1a1a', // Dark background for the card
  },
  luxuryProductImage: {
    width: '100%',
    height: screenWidth * 0.6, // Taller images for luxury
    resizeMode: 'cover',
  },
  luxuryProductInfo: {
    padding: 10,
  },
  luxuryProductBrand: {
    fontSize: 10,
    fontWeight: 'bold',
    color: 'silver',
    marginBottom: 5,
  },
  luxuryProductTitle: {
    fontSize: 14,
    color: 'white',
    marginBottom: 5,
    lineHeight: 18,
  },
  luxuryProductPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  luxuryProductPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'gold',
    marginRight: 5,
  },
  authenticityBadgeIcon: {
    //
  },
  luxuryPackagingText: {
    fontSize: 10,
    color: 'silver',
    marginTop: 5,
  },
  luxuryProductBadge: {
    position: 'absolute',
    top: 10,
    right: 0,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
  },
  luxuryProductBadgeText: {
    color: 'black',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default LuxuryProductCard;
