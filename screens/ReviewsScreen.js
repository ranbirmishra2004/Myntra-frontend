import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, ActivityIndicator, Pressable, Alert } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../src/hooks/useTheme';
import axios from 'axios';
import { API_URL } from '@env'; // Assuming API_URL is available through @env

const ReviewsScreen = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { productId } = route.params;

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [ratingDistribution, setRatingDistribution] = useState({});

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.primary,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: theme.secondary,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
      marginLeft: 10,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    loadingText: {
      color: theme.text,
      marginTop: 10,
    },
    contentContainer: {
      paddingBottom: 20,
    },
    summarySection: {
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: theme.secondary,
      flexDirection: 'row',
      alignItems: 'center',
    },
    overallRating: {
      alignItems: 'center',
      marginRight: 20,
    },
    overallRatingText: {
      fontSize: 48,
      fontWeight: 'bold',
      color: theme.text,
    },
    totalReviewsText: {
      fontSize: 14,
      color: theme.text,
    },
    distributionBars: {
      flex: 1,
    },
    distributionBarRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    starCount: {
      fontSize: 12,
      color: theme.text,
      width: 25,
    },
    progressBarBackground: {
      flex: 1,
      height: 8,
      backgroundColor: '#e0e0e0',
      borderRadius: 4,
      marginHorizontal: 5,
    },
    progressBarFill: {
      height: '100%',
      backgroundColor: '#1c8b3d',
      borderRadius: 4,
    },
    reviewCount: {
      fontSize: 12,
      color: theme.text,
      width: 40,
      textAlign: 'right',
    },
    reviewItem: {
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: theme.secondary,
    },
    reviewHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 5,
    },
    reviewStars: {
      flexDirection: 'row',
    },
    verifiedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#e0f7fa',
      paddingHorizontal: 5,
      borderRadius: 3,
    },
    verifiedBadgeText: {
      fontSize: 10,
      color: '#00bcd4',
      marginLeft: 3,
    },
    reviewComment: {
      fontSize: 14,
      color: theme.text,
      marginBottom: 5,
    },
    reviewerInfo: {
      fontSize: 12,
      color: theme.text,
      fontStyle: 'italic',
    },
    writeReviewButton: {
      backgroundColor: theme.accent,
      paddingVertical: 15,
      margin: 15,
      borderRadius: 5,
      alignItems: 'center',
    },
    writeReviewButtonText: {
      color: theme.primary,
      fontSize: 16,
      fontWeight: 'bold',
    },
    noReviewsContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    noReviewsText: {
      color: theme.text,
      fontSize: 16,
      textAlign: 'center',
    },
  });

  useEffect(() => {
    const fetchReviews = async () => {
      if (!productId) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API_URL}/reviews/${productId}`);
        const fetchedReviews = res.data?.reviews || [];
        setReviews(fetchedReviews);
        
        let sumRatings = 0;
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        fetchedReviews.forEach(review => {
          sumRatings += review.rating;
          distribution[review.rating]++;
        });

        const avg = fetchedReviews.length > 0 ? sumRatings / fetchedReviews.length : 0;
        setAverageRating(parseFloat(avg.toFixed(1)));
        setTotalReviews(fetchedReviews.length);
        setRatingDistribution(distribution);

      } catch (err) {
        console.error('Error fetching reviews:', err);
        Alert.alert('Error', 'Failed to load reviews.');
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.accent} />
        <Text style={styles.loadingText}>Loading reviews...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Customer Reviews ({totalReviews})</Text>
      </View>

      <FlatList
        data={reviews}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={() => (
          totalReviews > 0 ? (
            <View style={styles.summarySection}>
              <View style={styles.overallRating}>
                <Text style={styles.overallRatingText}>{averageRating.toFixed(1)}</Text>
                <Text style={styles.totalReviewsText}>({totalReviews} Ratings)</Text>
              </View>
              <View style={styles.distributionBars}>
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = ratingDistribution[star] || 0;
                  const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                  return (
                    <View key={star} style={styles.distributionBarRow}>
                      <Text style={styles.starCount}>{star}★</Text>
                      <View style={styles.progressBarBackground}>
                        <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
                      </View>
                      <Text style={styles.reviewCount}>{count}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ) : (
            <View style={styles.noReviewsContainer}>
                <Text style={styles.noReviewsText}>No reviews yet for this product.</Text>
                <Text style={styles.noReviewsText}>Be the first to share your experience!</Text>
            </View>
          )
        )}
        renderItem={({ item: review }) => (
          <View style={styles.reviewItem}>
            <View style={styles.reviewHeader}>
              <View style={styles.reviewStars}>
                {[...Array(5)].map((_, i) => (
                  <Ionicons key={i} name={i < review.rating ? 'star' : 'star-outline'} size={16} color="#FFD700" />
                ))}
              </View>
              {review.isVerifiedPurchase && (
                <View style={styles.verifiedBadge}>
                  <MaterialIcons name="verified" size={12} color="#00bcd4" />
                  <Text style={styles.verifiedBadgeText}>Verified Purchase</Text>
                </View>
              )}
            </View>
            <Text style={styles.reviewComment}>{review.comment}</Text>
            <Text style={styles.reviewerInfo}>
              - {review.user?.name || 'Anonymous'} on {new Date(review.createdAt).toLocaleDateString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={totalReviews === 0 && !loading && (
            <View style={styles.noReviewsContainer}>
                <Text style={styles.noReviewsText}>No reviews yet for this product.</Text>
                <Text style={styles.noReviewsText}>Be the first to share your experience!</Text>
            </View>
        )}
        contentContainerStyle={totalReviews === 0 && !loading ? {} : styles.contentContainer}
      />

      <Pressable style={styles.writeReviewButton} onPress={() => Alert.alert('Write Review', 'Functionality to write a review will be implemented here.')}>
        <Text style={styles.writeReviewButtonText}>WRITE A REVIEW</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default ReviewsScreen;
