import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, Image, ScrollView, Pressable, StyleSheet,
  Alert, Modal, TextInput, ActivityIndicator, Dimensions, Animated, Share
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons, Feather, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useTheme } from '../src/hooks/useTheme';
import { coerceBool } from '../utils/coerceBool';
import { API_URL } from '@env';
import RecommendationCarousel from '../components/home/RecommendationCarousel';
import LocationBottomSheet from '../components/LocationBottomSheet'; // Import the bottom sheet

const { width: screenWidth } = Dimensions.get('window');

const getStyles = (theme, isLuxury = false) => StyleSheet.create({
    fullContainer: {
        flex: 1,
      },
      scrollViewContent: {
        paddingBottom: 70, // Height of bottom action bar
      },
      loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      loadingText: {
        fontSize: 18,
        marginTop: 10,
      },
      imageGallery: {
        position: 'relative',
        width: screenWidth,
        height: screenWidth * 1.3, // Aspect ratio for images
        backgroundColor: isLuxury ? '#111' : theme.secondary, // Background for images
      },
      carouselImageContainer: {
        width: screenWidth,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      },
      carouselImage: {
        width: '100%',
        height: '100%',
      },
      paginationContainer: {
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        alignSelf: 'center',
        paddingVertical: 8,
      },
      dotStyle: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginHorizontal: 3,
      },
      inactiveDotStyle: {
        width: 6,
        height: 6,
        borderRadius: 3,
      },
      floatingIconLeft: {
        position: 'absolute',
        left: 15,
        zIndex: 10,
      },
      floatingIconBg: {
        backgroundColor: isLuxury ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.7)',
        borderRadius: 20,
        padding: 8,
      },
      floatingIconRight: {
        position: 'absolute',
        right: 15,
        zIndex: 10,
      },
      detailsSection: {
        paddingHorizontal: 15,
        paddingVertical: 20,
      },
      brandTitleSection: {
        marginBottom: 15,
      },
      brandName: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
      },
      productName: {
        fontSize: 20,
        fontWeight: '500',
        marginBottom: 5,
      },
      productSubText: {
        fontSize: 13,
        color: '#666',
        marginBottom: 5,
      },
      verifiedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
        backgroundColor: isLuxury ? '#333' : theme.secondary,
        borderRadius: 5,
        paddingHorizontal: 8,
        paddingVertical: 4,
        alignSelf: 'flex-start',
      },
      verifiedBadgeText: {
        marginLeft: 5,
        fontSize: 12,
        fontWeight: '500',
      },
      ratingsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderTopWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
        marginBottom: 15,
      },
      ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 3,
        marginRight: 10,
      },
      ratingTextValue: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
        marginRight: 4,
      },
      totalRatingsReviews: {
        fontSize: 14,
        flex: 1,
        marginRight: 10,
      },
      priceSection: {
        marginBottom: 20,
      },
      discountedPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
      },
      originalPrice: {
        fontSize: 16,
        color: '#888',
        marginBottom: 5,
      },
      strikethrough: {
        textDecorationLine: 'line-through',
      },
      discountPercentage: {
        fontSize: 16,
        fontWeight: 'bold',
      },
      taxesInfo: {
        fontSize: 12,
        color: '#666',
        marginTop: 5,
      },
      emiInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        paddingVertical: 8,
        paddingHorizontal: 10,
        backgroundColor: isLuxury ? '#333' : theme.secondary,
        borderRadius: 5,
        alignSelf: 'flex-start',
      },
      emiText: {
        fontSize: 13,
        marginRight: 5,
      },
      sizeColorSection: {
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      colorSelection: {
        marginBottom: 20,
      },
      sizeSelection: {
          paddingVertical: 20,
      },
      sectionHeader: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 10,
      },
      colorOption: {
        width: 30,
        height: 30,
        borderRadius: 15,
        borderWidth: 1,
        marginRight: 10,
        borderColor: 'gray', // Default border for color option
      },
      sizeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
      },
      sizeChartText: {
        fontSize: 13,
        fontWeight: 'bold',
      },
      sizeOptionsContainer: {
        flexDirection: 'row',
      },
      sizeButton: {
        borderWidth: 1,
        borderRadius: 50,
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginRight: 10,
        minWidth: 50,
        alignItems: 'center',
        justifyContent: 'center',
      },
      sizeButtonText: {
        fontSize: 14,
        fontWeight: '500',
      },
    deliverySection: {
        paddingVertical: 20,
        borderTopWidth: 1,
    },
    pincodeDisplayContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pincodeText: {
        fontSize: 14,
    },
    pincodeChangeText: {
        fontWeight: 'bold',
    },
    deliveryDetails: {
        marginTop: 10,
    },
    deliveryDetailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    deliveryIcon: {
        marginRight: 10,
    },
    deliveryText: {
        fontSize: 13,
    },
    boldText: {
        fontWeight: 'bold',
    },
    offersSection: {
        paddingVertical: 20,
        borderTopWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      offerItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
      },
      offerText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 13,
      },
      offerTextContainer: {
        flex: 1,
        marginLeft: 10,
      },
      offerTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 4,
      },
      offerDescription: {
        fontSize: 12,
      },
      viewMoreOffersButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
      },
      viewMoreOffersText: {
        fontWeight: 'bold',
        marginRight: 5,
      },
      productDetailsAccordion: {
        borderBottomWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      accordionContainer: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: isLuxury ? '#333' : theme.secondary,
      },
      accordionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 5,
      },
      accordionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
      },
      accordionContent: {
        paddingTop: 10,
        paddingBottom: 5,
      },
      accordionContentText: {
        fontSize: 14,
        lineHeight: 22,
        marginBottom: 5,
      },
      returnPolicySection: {
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      policyItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 10,
      },
      policyText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 13,
      },
      customerReviewsPhotos: {
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      customerImageGrid: {
        height: 100, // Placeholder for image grid
        backgroundColor: isLuxury ? '#333' : theme.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderRadius: 8,
      },
      reviewItem: {
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderColor: isLuxury ? '#333' : theme.secondary,
      },
      reviewStars: {
        flexDirection: 'row',
        marginBottom: 5,
      },
      reviewCommentText: {
        fontSize: 14,
        lineHeight: 20,
      },
      reviewerInfo: {
        fontSize: 12,
        marginTop: 5,
        fontStyle: 'italic',
      },
      noReviewsText: {
        textAlign: 'center',
        fontSize: 14,
        paddingVertical: 10,
      },
      viewAllReviewsButton: {
        marginTop: 10,
        paddingVertical: 10,
        borderWidth: 1,
        borderRadius: 5,
        alignItems: 'center',
      },
      viewAllReviewsText: {
        fontSize: 14,
        fontWeight: 'bold',
      },
      bottomActionBar: {
        flexDirection: 'row',
        borderTopWidth: 1,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70, // Fixed height
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingBottom: 10, // Adjust for safe area
      },
      wishlistButtonBottom: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      },
      bottomButtonText: {
        fontSize: 10,
        marginTop: 4,
      },
      addToBagButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 15,
        marginHorizontal: 10,
        borderRadius: 5,
      },
      addToBagButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
      },
      modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      },
      modalContent: {
        borderRadius: 20,
        padding: 20,
        width: '90%',
        maxHeight: '80%',
      },
      modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
      },
      ratingLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
      },
      ratingInput: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
      },
      commentInput: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        fontSize: 16,
        textAlignVertical: 'top',
        marginBottom: 20,
      },
      modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      cancelButton: {
        padding: 15,
        borderRadius: 10,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
      },
      submitButton: {
        padding: 15,
        borderRadius: 10,
        flex: 1,
        marginLeft: 10,
        alignItems: 'center',
      },
      cancelButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
      },
      submitButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
      },
});

const Accordion = ({ title, children, isLuxury = false }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme, isLuxury);
  const [expanded, setExpanded] = useState(false);
  const animationHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animationHeight, {
      toValue: expanded ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  const heightInterpolate = animationHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 500],
  });

  const textColor = isLuxury ? 'silver' : theme.text;
  const borderColor = isLuxury ? '#333' : theme.secondary;

  return (
    <View style={[styles.accordionContainer, { borderBottomColor: borderColor }]}>
      <Pressable onPress={() => setExpanded(!expanded)} style={styles.accordionHeader}>
        <Text style={[styles.accordionTitle, { color: textColor }]}>{title}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={20} color={textColor} />
      </Pressable>
      <Animated.View style={{ maxHeight: heightInterpolate, overflow: 'hidden' }}>
        {children}
      </Animated.View>
    </View>
  );
};

export default function ProductDetailScreenV2({ route, navigation }) {
  const { theme } = useTheme();
  const isLuxuryProduct = route.params?.product?.isLuxury || false;
  const styles = getStyles(theme, isLuxuryProduct);

  const { product: initialProduct, productId } = route.params || {};
  const [product, setProduct] = useState(initialProduct);
  const [selectedSize, setSelectedSize] = useState('');
  const [reviews, setReviews] = useState([]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0); // State for image carousel
  const [selectedColor, setSelectedColor] = useState(null); // State for selected color
  const [displayImages, setDisplayImages] = useState([]); // State for images to show in carousel
  
  // State for Modals
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showSizeChartModal, setShowSizeChartModal] = useState(false);
  const [showOffersModal, setShowOffersModal] = useState(false);
  
  // State for Delivery
  const [showLocationSheet, setShowLocationSheet] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [deliveryInfo, setDeliveryInfo] = useState(null);

  const dummyOffers = [
    { title: '10% Instant Discount on HDFC Bank Credit Cards', description: 'Max discount up to Rs. 1000 on a minimum purchase of Rs. 3000.' },
    { title: 'Use code MYNTRA200 for ₹200 off', description: 'Valid on your first purchase. Minimum order value of Rs. 1500.' },
    { title: 'Flat ₹150 off on Axis Bank Credit Cards', description: 'Valid on orders of Rs. 2000 and above.' },
    { title: 'Get 5% Cashback with Flipkart Axis Bank Card', description: 'Unlimited cashback on all purchases.' },
    { title: 'Buy 2 Get 1 Free on select items', description: 'Add any 3 eligible items to your cart, the lowest priced one will be free.' },
  ];

  // Function to simulate fetching delivery details based on pincode
  const fetchDeliveryDetails = (pincode) => {
    // In a real app, this would be an API call
    console.log(`Fetching delivery details for pincode: ${pincode}`);
    setDeliveryInfo({
      date: isLuxuryProduct ? 'Next-Day Delivery' : 'Mon, 29 Feb',
      cod: !isLuxuryProduct,
      isFree: true, // Simulate free delivery
      returns: isLuxuryProduct ? 'White-Glove Return Service' : '14 days easy returns',
      luxuryPackaging: isLuxuryProduct,
      authenticity: isLuxuryProduct,
    });
  };

  const addRecentlyViewedProduct = async (productToAdd) => {
    try {
      const RECENTLY_VIEWED_KEY = '@recently_viewed';
      let recentlyViewed = await AsyncStorage.getItem(RECENTLY_VIEWED_KEY);
      recentlyViewed = recentlyViewed ? JSON.parse(recentlyViewed) : [];

      // Remove duplicates
      const filtered = recentlyViewed.filter(p => p._id !== productToAdd._id);

      // Add to the beginning
      const newList = [productToAdd, ...filtered];

      // Limit to 10 items
      if (newList.length > 10) {
        newList.length = 10;
      }

      await AsyncStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(newList));
    } catch (e) {
      console.error("Failed to save recently viewed product.", e);
    }
  };

  useEffect(() => {
    console.log("ProductDetailScreenV2 mounted. Route params:", route.params);
    const productIdToFetch = initialProduct?._id || productId;
    const isValidObjectId = /^[a-fA-F0-9]{24}$/.test(productIdToFetch);

    console.log("productIdToFetch:", productIdToFetch);
    console.log("isValidObjectId:", isValidObjectId);

    // If we have a detailed product object from mock data, we can skip the fetch.
    if (initialProduct && initialProduct.price && initialProduct.images && !isValidObjectId) {
        console.log("Using initialProduct from mock data.");
        setProduct(initialProduct);
        addRecentlyViewedProduct(initialProduct); // Add this line
        setLoading(false);
        // Still fetch recommendations, reviews etc. in the background
        const fetchExtraData = async () => {
            const token = await AsyncStorage.getItem('token');
            if (token) {
                try {
                    const recRes = await axios.get(`${API_URL}/products/${productIdToFetch}/recommendations`, { headers: { Authorization: `Bearer ${token}` } });
                    setRecommendedProducts(recRes.data);
                } catch (e) {
                    console.log("Error fetching recommendations for mock product", e);
                    setRecommendedProducts([]);
                }
            }
            fetchReviews(productIdToFetch);
            checkWishlistStatus(productIdToFetch);
        };
        fetchExtraData();
        return;
    }
    
    // If the ID is not a valid ObjectId, and we don't have a complete initialProduct, we can't proceed.
    if (!isValidObjectId) {
        console.log("Invalid ObjectId, navigating back.");
        setLoading(false);
        Alert.alert('Error', 'Invalid product ID.');
        navigation.goBack();
        return;
    }

    console.log("Fetching product details from API.");
    const initializeProductDetail = async () => {
      if (!productIdToFetch) {
        setLoading(false);
        Alert.alert('Error', 'Product information not available.');
        navigation.goBack();
        return;
      }
      setLoading(true);
      try {
        const token = await AsyncStorage.getItem('token');

        // Fetch product, recommendations, and addresses in parallel
        const [productRes, recRes, addressesRes] = await Promise.all([
          axios.get(`${API_URL}/products/${productIdToFetch}`),
          token ? axios.get(`${API_URL}/products/${productIdToFetch}/recommendations`, { headers: { Authorization: `Bearer ${token}` } }) : Promise.resolve({ data: [] }),
          token ? axios.get(`${API_URL}/addresses`, { headers: { Authorization: `Bearer ${token}` } }) : Promise.resolve({ data: [] }),
        ]);

        const fetchedProduct = productRes.data;
        setProduct(fetchedProduct);
        setRecommendedProducts(recRes.data);

        // Store the viewed product
        await addRecentlyViewedProduct(fetchedProduct);

        // Initialize selected color and display images
        if (fetchedProduct.variants && fetchedProduct.variants.length > 0) {
          const defaultColor = fetchedProduct.variants[0].color;
          setSelectedColor(defaultColor);
          const defaultVariantImages = fetchedProduct.variants.find(v => v.color === defaultColor)?.images || [];
          setDisplayImages(defaultVariantImages.length > 0 ? defaultVariantImages : fetchedProduct.images);
        } else if (fetchedProduct.images && fetchedProduct.images.length > 0) {
          setDisplayImages(fetchedProduct.images);
        }

        if (addressesRes.data && addressesRes.data.length > 0) {
          setAddresses(addressesRes.data);
          const defaultAddress = addressesRes.data.find(addr => addr.isDefault) || addressesRes.data[0];
          setSelectedAddress(defaultAddress);
          fetchDeliveryDetails(defaultAddress.zipCode); // Fetch delivery details for default address
        } else {
            // Fallback if no addresses are saved
            fetchDeliveryDetails('560001');
        }

        if (token) {
          await axios.post(`${API_URL}/products/viewed/${fetchedProduct._id}`, {}, { headers: { Authorization: `Bearer ${token}` } });
        }

        fetchReviews(productIdToFetch);
        checkWishlistStatus(productIdToFetch);
      } catch (err) {
        console.error('Error in ProductDetailScreen initialization:', err);
        Alert.alert('Error', 'Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };

    initializeProductDetail();
  }, [initialProduct?._id, productId, isLuxuryProduct]);

  // Effect to update displayImages when selectedColor changes
  useEffect(() => {
    if (selectedColor && product?.variants) {
      const selectedVariant = product.variants.find(v => v.color === selectedColor);
      if (selectedVariant && selectedVariant.images && selectedVariant.images.length > 0) {
        setDisplayImages(selectedVariant.images);
      } else {
        // Fallback to main product images if variant has no images
        setDisplayImages(product.images || []);
      }
      setActiveImageIndex(0); // Reset carousel to first image of new color
    } else if (product?.images && product.images.length > 0) {
        // If no variants, ensure main product images are displayed
        setDisplayImages(product.images);
    }
  }, [selectedColor, product?.variants, product?.images]);

  // Handler for selecting an address from the bottom sheet
  const handleSelectAddress = (address) => {
    setSelectedAddress(address);
    fetchDeliveryDetails(address.zipCode);
    setShowLocationSheet(false);
  };
  
  const fetchReviews = async (productIdToFetch) => {
    if (!productIdToFetch) return;

    try {
      const res = await axios.get(`${API_URL}/reviews/${productIdToFetch}`);
      setReviews(res.data?.reviews || []);
    } catch (err) {
      console.log('Error fetching reviews:', err);
      setReviews([]);
    }
  };

  const checkWishlistStatus = async (productIdToFetch) => {
    if (!productIdToFetch) return;

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) return;

      const res = await axios.get(`${API_URL}/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const isInWishlist = res.data?.some(item => item?.product?._id === productIdToFetch);
      setIsWishlisted(isInWishlist);
    } catch (err) {
      console.log('Error checking wishlist:', err);
      setIsWishlisted(false);
    }
  };

  const addToCart = async () => {
    if (!product?._id) {
      Alert.alert('Error', 'Product information not available');
      return;
    }

    if (!selectedSize) {
      Alert.alert('Select Size', 'Please select a size');
      return;
    }
    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'Please login to add items to cart');
        return;
      }

      await axios.post(`${API_URL}/cart`, { productId: product._id, quantity: 1, size: selectedSize }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      Alert.alert('Success', 'Added to cart');
    } catch (err) {
      console.log('Error adding to cart:', err);
      Alert.alert('Error', 'Failed to add to cart');
    }
  };

  const toggleWishlist = async () => {
    if (!product?._id) {
      Alert.alert('Error', 'Product information not available');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'Please login to manage wishlist');
        return;
      }

      if (isWishlisted) {
        await axios.delete(`${API_URL}/wishlist/${product._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsWishlisted(false);
        Alert.alert('Success', 'Removed from wishlist');
      } else {
        await axios.post(`${API_URL}/wishlist`, { productId: product._id }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsWishlisted(true);
        Alert.alert('Success', 'Added to wishlist');
      }
    } catch (err) {
      console.log('Error updating wishlist:', err);
      Alert.alert('Error', 'Failed to update wishlist');
    }
  };

  const submitReview = async () => {
    if (!product?._id || !reviewComment.trim()) {
      Alert.alert('Error', 'Product information and review comment are required.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        Alert.alert('Error', 'Please login to submit a review');
        return;
      }

      await axios.post(`${API_URL}/reviews/add`,
        { productId: product._id, rating: reviewRating, comment: reviewComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowReviewModal(false);
      setReviewComment('');
      setReviewRating(5);
      fetchReviews();
      Alert.alert('Success', 'Review submitted');
    } catch (err) {
      console.log('Error submitting review:', err);
      Alert.alert('Error', 'Failed to submit review');
    }
  };

  const onShare = async () => {
    try {
      await Share.share({
        message: `Check out this amazing product: ${product.name} on Myntra! myntraapp://product/${product._id}`,
        url: `myntraapp://product/${product._id}` // For iOS
      });
    } catch (error) {
      Alert.alert('Error sharing', error.message);
    }
  };

  if (loading || !product) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.primary }]}>
        <ActivityIndicator size="large" color={theme.accent} />
        <Text style={[styles.loadingText, { color: theme.text }]}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.fullContainer, { backgroundColor: theme.primary }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.imageGallery}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={e => {
              const contentOffsetX = e.nativeEvent.contentOffset.x;
              const currentIndex = Math.round(contentOffsetX / screenWidth);
              setActiveImageIndex(currentIndex);
            }}
            scrollEventThrottle={16}
          >
            {displayImages && displayImages.length > 0 ? (
              displayImages.map((imageUri, index) => (
                <View key={index} style={styles.carouselImageContainer}>
                  <Image
                    source={typeof imageUri === 'string' ? { uri: imageUri } : imageUri}
                    style={styles.carouselImage}
                    resizeMode="cover"
                  />
                </View>
              ))
            ) : (
              <View style={styles.carouselImageContainer}>
                <Image
                  source={require('../assets/icon.png')}
                  style={styles.carouselImage}
                  resizeMode="contain"
                />
              </View>
            )}
          </ScrollView>

          {displayImages && displayImages.length > 1 && (
            <View style={styles.paginationContainer}>
              {displayImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dotStyle,
                    activeImageIndex === index ? { backgroundColor: 'white' } : { backgroundColor: 'gray', ...styles.inactiveDotStyle }
                  ]}
                />
              ))}
            </View>
          )}

          <Pressable style={[styles.floatingIconLeft, { top: 60 }]} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color={isLuxuryProduct ? 'gold' : theme.text} style={styles.floatingIconBg} />
          </Pressable>
          <Pressable style={[styles.floatingIconRight, { top: 60 }]} onPress={onShare}>
            <Ionicons name="share-social-outline" size={24} color={isLuxuryProduct ? 'gold' : theme.text} style={styles.floatingIconBg} />
          </Pressable>
          <Pressable style={[styles.floatingIconRight, { top: 110 }]} onPress={toggleWishlist}>
            <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={24} color={isWishlisted ? 'red' : (isLuxuryProduct ? 'gold' : theme.text)} style={styles.floatingIconBg} />
          </Pressable>
        </View>

        <View style={[styles.detailsSection, { backgroundColor: isLuxuryProduct ? '#000' : theme.primary }]}>
          <View style={styles.brandTitleSection}>
            <Text style={[styles.brandName, { color: isLuxuryProduct ? 'gold' : theme.text }]}>{product.brand?.toUpperCase() || 'BRAND NAME'}</Text>
            <Text style={[styles.productName, { color: isLuxuryProduct ? 'silver' : theme.text }]}>{product.name || 'Product Name'}</Text>
            {product.subText && <Text style={[styles.productSubText, { color: isLuxuryProduct ? 'gray' : theme.text }]}>{product.subText}</Text>}
            {(product.isVerified || isLuxuryProduct) && (
              <View style={styles.verifiedBadge}>
                <MaterialIcons name="verified" size={14} color={isLuxuryProduct ? 'gold' : 'green'} />
                <Text style={[styles.verifiedBadgeText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Verified Brand</Text>
              </View>
            )}
            {isLuxuryProduct && product.authenticityBadge && (
                <View style={[styles.verifiedBadge, { marginTop: 5 }]}>
                    <MaterialIcons name="security" size={14} color="gold" />
                    <Text style={[styles.verifiedBadgeText, { color: 'silver' }]}>Authenticity Guaranteed</Text>
                </View>
            )}
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <Pressable style={styles.ratingsContainer} onPress={() => navigation.navigate('ReviewsScreen', { productId: product._id })}>
              <LinearGradient
                colors={isLuxuryProduct ? ['gold', '#daa520'] : ['#1c8b3d', '#1cb84b']}
                style={styles.ratingBadge}
              >
                <Text style={styles.ratingTextValue}>
                  {typeof product.averageRating === 'number' && product.averageRating > 0 ? product.averageRating.toFixed(1) : '0.0'}
                </Text>
                {typeof product.averageRating === 'number' && product.averageRating > 0 && (
                  <Ionicons name="star" size={12} color="white" />
                )}
              </LinearGradient>
              <Text style={[styles.totalRatingsReviews, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                {typeof product.totalReviews === 'number' && product.totalReviews > 0 ? `${product.totalReviews} Ratings & ${reviews.length} Reviews` : 'No ratings yet'}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={isLuxuryProduct ? 'gold' : theme.text} />
            </Pressable>
            {product.averageRating >= 4 && (
              <View style={[styles.verifiedBadge, { backgroundColor: '#FFD700', marginLeft: 10 }]}>
                <MaterialIcons name="star" size={14} color="black" />
                <Text style={[styles.verifiedBadgeText, { color: 'black' }]}>Top Rated</Text>
              </View>
            )}
            <Pressable
              style={[{ paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5, borderWidth: 1, borderColor: isLuxuryProduct ? 'gold' : theme.accent, marginLeft: 'auto' }]}
              onPress={() => navigation.navigate('ProductsScreen', { category: product.category })}
            >
              <Text style={{ color: isLuxuryProduct ? 'gold' : theme.accent, fontWeight: 'bold' }}>VIEW SIMILAR</Text>
            </Pressable>
          </View>

          <View style={styles.priceSection}>
            <Text style={[styles.discountedPrice, { color: isLuxuryProduct ? 'gold' : theme.text }]}>
              ₹{typeof product.price === 'number' ? (product.price > 0 ? product.price.toFixed(2) : '0.00') : 'N/A'}
            </Text>
            {product.originalPrice && typeof product.originalPrice === 'number' && product.originalPrice > product.price && (
              <Text style={[styles.originalPrice, { color: isLuxuryProduct ? 'gray' : theme.text }]}>
                MRP <Text style={styles.strikethrough}>₹{product.originalPrice.toFixed(2)}</Text>
              </Text>
            )}
            {product.discount > 0 && (
              <Text style={[styles.discountPercentage, { color: isLuxuryProduct ? 'gold' : theme.accent }]}>({product.discount}% OFF)</Text>
            )}
            <Text style={[styles.taxesInfo, { color: isLuxuryProduct ? 'gray' : theme.text }]}>Inclusive of all taxes</Text>
            <Pressable
              style={styles.emiInfo}
              onPress={() => Alert.alert(
                'EMI Options',
                `Explore easy EMI options from leading banks:\n\nHDFC Bank: 3, 6, 9, 12 months @ 0% interest\nICICI Bank: 3, 6, 9 months @ 0% interest, 12 months @ 1.5%\nOther Banks: Available tenures and interest rates may vary.`,
                [{ text: 'OK' }]
              )}
            >
              <Text style={[styles.emiText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>EMI options available</Text>
              <Ionicons name="chevron-forward" size={16} color={isLuxuryProduct ? 'gold' : theme.text} />
            </Pressable>
          </View>

          {product.variants && product.variants.length > 0 && (
            <View style={styles.sizeColorSection}>
              <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text }]}>
                COLOR: <Text style={styles.boldText}>{selectedColor ? selectedColor.toUpperCase() : 'N/A'}</Text>
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {product.variants.map((variant, index) => (
                  <Pressable
                    key={index}
                    style={[
                      styles.colorOption,
                      {
                        backgroundColor: variant.color,
                        borderColor: selectedColor === variant.color ? theme.accent : 'gray',
                        borderWidth: selectedColor === variant.color ? 3 : 1,
                      },
                    ]}
                    onPress={() => setSelectedColor(variant.color)}
                  />
                ))}
              </ScrollView>
            </View>
          )}

          {product.variants && product.variants.length > 0 && product.variants.find(v => v.color === selectedColor)?.sizes && (
            <View style={styles.sizeSelection}>
              <View style={styles.sizeHeader}>
                <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text }]}>SELECT SIZE</Text>
                <Pressable onPress={() => setShowSizeChartModal(true)}>
                  <Text style={[styles.sizeChartText, { color: isLuxuryProduct ? 'gold' : theme.accent }]}>SIZE CHART</Text>
                </Pressable>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sizeOptionsContainer}>
                {(product.variants.find(v => v.color === selectedColor)?.sizes || []).map((sizeOption, index) => {
                  const isOutOfStock = sizeOption.stock <= 0;
                  const size = sizeOption.size;
                  return (
                    <Pressable
                      key={index}
                      style={[
                        styles.sizeButton,
                        { borderColor: isLuxuryProduct ? 'gold' : theme.secondary },
                        selectedSize === size && { backgroundColor: isLuxuryProduct ? 'gold' : theme.accent, borderColor: isLuxuryProduct ? 'gold' : theme.accent },
                        isOutOfStock && { borderColor: 'lightgray', backgroundColor: 'transparent' },
                      ]}
                      onPress={() => !isOutOfStock && setSelectedSize(size)}
                      disabled={isOutOfStock}
                    >
                      <Text style={[
                        styles.sizeButtonText,
                        { color: selectedSize === size ? (isLuxuryProduct ? '#000' : theme.primary) : (isLuxuryProduct ? 'silver' : theme.text) },
                        isOutOfStock && { color: 'lightgray', textDecorationLine: 'line-through' }
                      ]}>{size}</Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              {selectedSize && <Text style={[styles.productSubText, { marginTop: 10, color: isLuxuryProduct ? 'gray' : theme.text }]}>Fits true to size. Happy with the fit? No? Then return it.</Text>}
            </View>
          )}

          <Pressable style={[styles.deliverySection, { borderTopColor: theme.secondary, borderBottomColor: theme.secondary, borderBottomWidth: 1 }]} onPress={() => setShowLocationSheet(true)}>
            <Text style={[styles.sectionHeader, { color: theme.text }]}>DELIVERY OPTIONS</Text>
            {selectedAddress ? (
              <View style={styles.pincodeDisplayContainer}>
                <View>
                  <Text style={[styles.deliveryText, { color: theme.text }]}>
                    Deliver to <Text style={styles.boldText}>{selectedAddress.name}</Text>
                  </Text>
                  <Text style={[styles.pincodeText, { color: theme.text }]}>
                    {selectedAddress.zipCode} - {selectedAddress.city}
                  </Text>
                </View>
                <Text style={[styles.pincodeChangeText, { color: theme.accent }]}>CHANGE</Text>
              </View>
            ) : (
              <Text style={[styles.deliveryText, { color: theme.text }]}>Select delivery address to see options</Text>
            )}
            
            {deliveryInfo && (
              <View style={styles.deliveryDetails}>
                <View style={styles.deliveryDetailRow}>
                  <Ionicons name="calendar-outline" size={18} color={theme.text} style={styles.deliveryIcon} />
                  <Text style={[styles.deliveryText, { color: theme.text }]}>Get it by <Text style={styles.boldText}>{deliveryInfo.date}</Text></Text>
                </View>
                {deliveryInfo.isFree && (
                  <View style={styles.deliveryDetailRow}>
                    <Ionicons name="cube-outline" size={18} color={theme.text} style={styles.deliveryIcon} />
                    <Text style={[styles.deliveryText, { color: theme.text }]}>
                      <Text style={styles.boldText}>Free Delivery</Text>
                    </Text>
                  </View>
                )}
                {deliveryInfo.cod && (
                  <View style={styles.deliveryDetailRow}>
                    <Ionicons name="wallet-outline" size={18} color={theme.text} style={styles.deliveryIcon} />
                    <Text style={[styles.deliveryText, { color: theme.text }]}>
                      <Text style={styles.boldText}>Cash on Delivery</Text> available
                    </Text>
                  </View>
                )}
                <View style={styles.deliveryDetailRow}>
                  <Ionicons name="return-down-back-outline" size={18} color={theme.text} style={styles.deliveryIcon} />
                  <Text style={[styles.deliveryText, { color: theme.text }]}>
                    <Text style={styles.boldText}>{deliveryInfo.returns}</Text>
                  </Text>
                </View>
              </View>
            )}
          </Pressable>

          <View style={[styles.offersSection, { borderTopColor: isLuxuryProduct ? '#333' : theme.secondary }]}>
            <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text }]}>
              BEST OFFERS
            </Text>
            <View style={styles.offerItem}>
              <Ionicons name="card-outline" size={18} color={isLuxuryProduct ? 'gold' : theme.text} />
              <Text style={[styles.offerText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                <Text style={{fontWeight: 'bold'}}>Bank Offer:</Text> 10% Instant Discount on HDFC Bank Credit Cards
              </Text>
            </View>
            <View style={styles.offerItem}>
              <Ionicons name="pricetag-outline" size={18} color={isLuxuryProduct ? 'gold' : theme.text} />
              <Text style={[styles.offerText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                <Text style={{fontWeight: 'bold'}}>Coupon Offer:</Text> Use code MYNTRA200 for ₹200 off on first purchase
              </Text>
            </View>
            <View style={styles.offerItem}>
              <MaterialIcons name="payments" size={18} color={isLuxuryProduct ? 'gold' : theme.text} />
              <Text style={[styles.offerText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                <Text style={{fontWeight: 'bold'}}>EMI Offer:</Text> EMIs starting from ₹{typeof product.price === 'number' ? (product.price / 12).toFixed(2) : 'N/A'}
              </Text>
            </View>
            <Pressable style={styles.viewMoreOffersButton} onPress={() => setShowOffersModal(true)}>
              <Text style={[styles.viewMoreOffersText, { color: isLuxuryProduct ? 'gold' : theme.accent }]}>+ More Offers</Text>
              <Ionicons name="chevron-forward" size={18} color={isLuxuryProduct ? 'gold' : theme.accent} />
            </Pressable>
          </View>

          <Modal visible={coerceBool(showOffersModal)} animationType="slide" transparent>
            <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
              <View style={[styles.modalContent, { backgroundColor: isLuxuryProduct ? '#000' : theme.primary }]}>
                <Text style={[styles.modalTitle, { color: isLuxuryProduct ? 'gold' : theme.text }]}>Available Offers</Text>
                {dummyOffers.map((offer, index) => (
                  <View key={index} style={styles.offerItem}>
                    <Ionicons name="pricetag-outline" size={18} color={isLuxuryProduct ? 'gold' : theme.text} />
                    <View style={styles.offerTextContainer}>
                      <Text style={[styles.offerTitle, { color: isLuxuryProduct ? 'silver' : theme.text }]}>{offer.title}</Text>
                      <Text style={[styles.offerDescription, { color: isLuxuryProduct ? 'gray' : theme.textSecondary }]}>{offer.description}</Text>
                    </View>
                  </View>
                ))}
                <Pressable style={[styles.cancelButton, { backgroundColor: isLuxuryProduct ? '#333' : theme.secondary, marginTop: 20 }]} onPress={() => setShowOffersModal(false)}>
                  <Text style={[styles.cancelButtonText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Close</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          <View style={[styles.productDetailsAccordion, { borderTopColor: isLuxuryProduct ? '#333' : theme.secondary }]}>
            <Accordion title="Product Details" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  • Fabric: {product.fabric || 'Not specified'}
                </Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  • Fit: {product.fit || 'Regular'}
                </Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  • Neck Type: {product.neckType || 'Round Neck'}
                </Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  • Sleeve: {product.sleeve || 'Short Sleeve'}
                </Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  • Occasion: {product.occasion || 'Casual'}
                </Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text, marginTop: 10 }]}>
                  {product.description || 'No detailed description available.'}
                </Text>
              </View>
            </Accordion>
            <Accordion title="Material & Care" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Material: {product.material || 'Not specified'}</Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Care: {product.care || 'Machine wash'}</Text>
              </View>
            </Accordion>
            <Accordion title="Fit & Size" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Fit: {product.fit || 'Regular'}</Text>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Model is wearing size M</Text>
              </View>
            </Accordion>
            <Accordion title="Specifications" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                {product.specifications ? Object.entries(product.specifications).map(([key, value]) => (
                  <Text key={key} style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>{key}: {value}</Text>
                )) : <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>No specifications available.</Text>}
              </View>
            </Accordion>
            <Accordion title="Country of Origin" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>India</Text>
              </View>
            </Accordion>
            <Accordion title="Manufacturer Details" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Manufactured by: Example Apparels Pvt Ltd</Text>
              </View>
            </Accordion>
          </View>

          <View style={[styles.returnPolicySection, { borderTopColor: isLuxuryProduct ? '#333' : theme.secondary }]}>
            <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text }]}>ASSURED QUALITY</Text>
            <View style={styles.policyItem}>
              <Ionicons name="shield-checkmark-outline" size={18} color={isLuxuryProduct ? 'gold' : 'green'} />
              <Text style={[styles.policyText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                <Text style={styles.boldText}>Genuine Product</Text>
              </Text>
            </View>
            <View style={styles.policyItem}>
              <MaterialIcons name="check-circle-outline" size={18} color={isLuxuryProduct ? 'gold' : 'green'} />
              <Text style={[styles.policyText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                <Text style={styles.boldText}>Quality Checked</Text>
              </Text>
            </View>
            <View style={styles.policyItem}>
                <Ionicons name="reload-outline" size={18} color={isLuxuryProduct ? 'gold' : 'green'} />
                <Text style={[styles.policyText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                    <Text style={styles.boldText}>Easy Returns</Text>
                </Text>
            </View>
        </View>

          <View style={[styles.productDetailsAccordion, { borderTopColor: isLuxuryProduct ? '#333' : theme.secondary }]}>
            <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text, marginBottom: 10 }]}>CUSTOMER Q&A</Text>
            <Accordion title="Q: What is the fabric composition?" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  A: It's 100% cotton, soft and breathable.
                </Text>
              </View>
            </Accordion>
            <Accordion title="Q: Is this product true to size?" isLuxury={isLuxuryProduct}>
              <View style={styles.accordionContent}>
                <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>
                  A: Yes, it generally runs true to size. Please refer to the size chart for details.
                </Text>
              </View>
            </Accordion>

            <Pressable style={[styles.viewAllReviewsButton, { borderColor: isLuxuryProduct ? 'gold' : theme.secondary, marginTop: 15 }]}
              onPress={() => Alert.alert('Ask Question', 'Functionality to ask a question will be implemented here.')}
            >
              <Text style={[styles.viewAllReviewsText, { color: isLuxuryProduct ? 'gold' : theme.text }]}>ASK A QUESTION</Text>
            </Pressable>
          </View>

          <View style={[styles.customerReviewsPhotos, { borderTopColor: isLuxuryProduct ? '#333' : theme.secondary }]}>
            <Text style={[styles.sectionHeader, { color: isLuxuryProduct ? 'gold' : theme.text, marginBottom: 15 }]}>RATINGS & REVIEWS</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
              <View style={{ alignItems: 'center', marginRight: 20 }}>
                <Text style={{ fontSize: 40, fontWeight: 'bold', color: theme.text }}>
                  {typeof product.averageRating === 'number' && product.averageRating > 0 ? product.averageRating.toFixed(1) : '0.0'}
                </Text>
                <Text style={{ fontSize: 14, color: theme.text }}>
                  {typeof product.totalReviews === 'number' ? product.totalReviews : '0'} Ratings
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter(r => r.rating === star).length;
                  const percentage = product.totalReviews > 0 ? (count / product.totalReviews) * 100 : 0;
                  return (
                    <View key={star} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                      <Text style={{ fontSize: 12, color: theme.text, width: 20 }}>{star}★</Text>
                      <View style={{ flex: 1, height: 8, backgroundColor: '#e0e0e0', borderRadius: 4, marginHorizontal: 5 }}>
                        <View style={{ width: `${percentage}%`, height: '100%', backgroundColor: '#1c8b3d', borderRadius: 4 }} />
                      </View>
                      <Text style={{ fontSize: 12, color: theme.text, width: 30, textAlign: 'right' }}>{count}</Text>
                    </View>
                  );
                })}
              </View>
            </View>

            <View style={[styles.customerImageGrid, { backgroundColor: isLuxuryProduct ? '#333' : theme.secondary, height: 120 }]}>
              <Text style={{ color: isLuxuryProduct ? 'silver' : theme.text, textAlign: 'center' }}>
                [Placeholder for Customer Images Grid]
              </Text>
            </View>
            <Pressable style={[styles.viewAllReviewsButton, { borderColor: isLuxuryProduct ? 'gold' : theme.secondary, marginBottom: 15 }]}
              onPress={() => Alert.alert('Photos', 'View all photos from customer reviews')}
            >
              <Text style={[styles.viewAllReviewsText, { color: isLuxuryProduct ? 'gold' : theme.text }]}>VIEW PHOTOS ({reviews.filter(r => r.images && r.images.length > 0).length})</Text>
            </Pressable>


            {reviews && reviews.length > 0 ? reviews.slice(0, 2).map((review) => (
              <View key={review._id} style={styles.reviewItem}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <View style={styles.reviewStars}>
                    {[...Array(5)].map((_, i) => (
                      <Ionicons key={i} name={i < review.rating ? 'star' : 'star-outline'} size={14} color={isLuxuryProduct ? 'gold' : "#FFD700"} />
                    ))}
                  </View>
                  {review.isVerifiedPurchase && (
                    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#e0f7fa', paddingHorizontal: 5, borderRadius: 3 }}>
                      <MaterialIcons name="verified" size={12} color="#00bcd4" />
                      <Text style={{ fontSize: 10, color: '#00bcd4', marginLeft: 3 }}>Verified Purchase</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.reviewCommentText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>{review.comment}</Text>
                <Text style={[styles.reviewerInfo, { color: isLuxuryProduct ? 'gray' : theme.text }]}>- {review.user?.name || 'Anonymous'}, {new Date(review.createdAt).toLocaleDateString()}</Text>
              </View>
            )) : <Text style={[styles.noReviewsText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>No reviews yet. Be the first to review!</Text>}

            <Pressable style={[styles.viewAllReviewsButton, { borderColor: isLuxuryProduct ? 'gold' : theme.secondary }]} onPress={() => navigation.navigate('ReviewsScreen', { productId: product._id })}>
              <Text style={[styles.viewAllReviewsText, { color: isLuxuryProduct ? 'gold' : theme.text }]}>VIEW ALL REVIEWS</Text>
            </Pressable>
          </View>
          
          {recommendedProducts && recommendedProducts.length > 0 && (
            <>
              <RecommendationCarousel
                title="SIMILAR PRODUCTS"
                products={recommendedProducts}
                navigation={navigation}
              />
              <RecommendationCarousel
                title="YOU MAY ALSO LIKE"
                products={recommendedProducts}
                navigation={navigation}
              />
            </>
          )}
        </View>
      </ScrollView>

      <View style={[styles.bottomActionBar, { backgroundColor: isLuxuryProduct ? '#000' : theme.primary, borderTopColor: isLuxuryProduct ? 'gold' : theme.secondary }]}>
        <Pressable style={styles.wishlistButtonBottom} onPress={toggleWishlist}>
          <Ionicons name={isWishlisted ? 'heart' : 'heart-outline'} size={28} color={isWishlisted ? 'red' : (isLuxuryProduct ? 'gold' : theme.text)} />
          <Text style={[styles.bottomButtonText, { color: isLuxuryProduct ? 'gold' : theme.text }]}>Wishlist</Text>
        </Pressable>
        <Pressable
          style={[styles.addToBagButton, { backgroundColor: '#FF3F6C' }]}
          onPress={addToCart}
        >
          <Ionicons name="briefcase-outline" size={20} color="white" />
          <Text style={[styles.addToBagButtonText, { color: 'white' }]}>ADD TO BAG</Text>
        </Pressable>
      </View>

      <LocationBottomSheet
        visible={showLocationSheet}
        onClose={() => setShowLocationSheet(false)}
        addresses={addresses}
        selectedAddressId={selectedAddress?._id}
        onSelectAddress={handleSelectAddress}
      />
      
      <Modal visible={coerceBool(showSizeChartModal)} animationType="slide" transparent>
        <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.modalContent, { backgroundColor: isLuxuryProduct ? '#000' : theme.primary }]}>
            <Text style={[styles.modalTitle, { color: isLuxuryProduct ? 'gold' : theme.text }]}>Size Chart</Text>
            <Text style={[styles.accordionContentText, { color: isLuxuryProduct ? 'silver' : theme.text, textAlign: 'center' }]}>
              This is a placeholder for the size chart. In a real application, this would be an image or a detailed table.
            </Text>
            <Pressable style={[styles.cancelButton, { backgroundColor: isLuxuryProduct ? '#333' : theme.secondary, alignSelf: 'center', marginTop: 20 }]} onPress={() => setShowSizeChartModal(false)}>
              <Text style={[styles.cancelButtonText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={coerceBool(showReviewModal)} animationType="slide" transparent>
        <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.modalContent, { backgroundColor: isLuxuryProduct ? '#000' : theme.primary }]}>
            <Text style={[styles.modalTitle, { color: isLuxuryProduct ? 'gold' : theme.text }]}>Write a Review</Text>

            <Text style={[styles.ratingLabel, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Your Rating:</Text>
            <View style={styles.ratingInput}>
              {[...Array(5)].map((_, i) => (
                <Pressable key={i} onPress={() => setReviewRating(i + 1)}>
                  <Ionicons
                    name={i < reviewRating ? 'star' : 'star-outline'}
                    size={30}
                    color={isLuxuryProduct ? 'gold' : "#FFD700"}
                  />
                </Pressable>
              ))}
            </View>

            <TextInput
              style={[styles.commentInput, { borderColor: isLuxuryProduct ? 'gold' : theme.secondary, color: isLuxuryProduct ? 'silver' : theme.text }]}
              placeholder="Tell us what you think..."
              placeholderTextColor={isLuxuryProduct ? 'gray' : theme.text}
              value={reviewComment}
              onChangeText={setReviewComment}
              multiline
              numberOfLines={4}
            />

            <View style={styles.modalButtons}>
              <Pressable style={[styles.cancelButton, { backgroundColor: isLuxuryProduct ? '#333' : theme.secondary }]} onPress={() => setShowReviewModal(false)}>
                <Text style={[styles.cancelButtonText, { color: isLuxuryProduct ? 'silver' : theme.text }]}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.submitButton, { backgroundColor: isLuxuryProduct ? 'gold' : theme.accent }]} onPress={submitReview}>
                <Text style={[styles.submitButtonText, { color: isLuxuryProduct ? '#000' : theme.primary }]}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}