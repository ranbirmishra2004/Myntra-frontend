import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ProgressBarAndroid } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    marginLeft: 10,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingVertical: 10,
  },
  tabButton: {
    paddingBottom: 5,
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: theme.accent,
  },
  tabText: {
    fontSize: 16,
    color: theme.textSecondary,
    fontWeight: 'bold',
  },
  tabTextActive: {
    color: theme.text,
  },
  challengeCard: {
    backgroundColor: theme.card,
    marginHorizontal: 15,
    marginBottom: 10,
    marginTop: 5,
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 5,
  },
  challengeDescription: {
    fontSize: 13,
    color: theme.textSecondary,
    marginBottom: 10,
  },
  challengeReward: {
    fontSize: 14,
    color: theme.accent,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressBarText: {
    fontSize: 12,
    color: theme.textSecondary,
    marginRight: 10,
  },
  actionButton: {
    backgroundColor: theme.accent,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  actionButtonText: {
    color: theme.buttonText,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200,
  },
  emptyText: {
    fontSize: 18,
    color: theme.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
});

const ChallengesScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [activeTab, setActiveTab] = useState('Active');

  const activeChallenges = [
    { id: '1', title: 'Weekend Style Hunt', description: 'Buy 3 fashion items this weekend and get an extra 10% off on your next purchase.', progress: 0.6, reward: '₹100 Voucher' },
    { id: '2', title: 'Beauty Refresh', description: 'Spend ₹2000 on beauty products and earn 500 Insider points.', progress: 0.3, reward: '500 Insider Points' },
  ];

  const completedChallenges = [
    { id: '3', title: 'First Purchase Bonus', description: 'Complete your first purchase on Myntra.', progress: 1.0, reward: '₹200 Welcome Discount' },
  ];

  const upcomingChallenges = [
    { id: '4', title: 'Summer Ready Wardrobe', description: 'Get ready for summer with exciting fashion challenges and rewards!', reward: 'Mystery Prize', starts: 'Starts: 1st Mar' },
  ];

  const renderChallenges = (challenges, type) => {
    if (challenges.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="trophy-outline" size={80} color={theme.textSecondary} />
          <Text style={styles.emptyText}>No {type} challenges at the moment.</Text>
          {type === 'Active' && <Text style={styles.emptyText}>Keep shopping to discover new challenges!</Text>}
        </View>
      );
    }
    return challenges.map((challenge) => (
      <View key={challenge.id} style={styles.challengeCard}>
        <Text style={styles.challengeTitle}>{challenge.title}</Text>
        <Text style={styles.challengeDescription}>{challenge.description}</Text>
        <Text style={styles.challengeReward}>Reward: {challenge.reward}</Text>
        {challenge.progress !== undefined && (
          <View style={styles.progressBarContainer}>
            <Text style={styles.progressBarText}>Progress: {(challenge.progress * 100).toFixed(0)}%</Text>
            <ProgressBarAndroid
              styleAttr="Horizontal"
              indeterminate={false}
              progress={challenge.progress}
              color={theme.accent}
              style={{ flex: 1 }}
            />
          </View>
        )}
        {type === 'Active' && (
          <TouchableOpacity style={styles.actionButton} onPress={() => alert(`Viewing progress for ${challenge.title}`)}>
            <Text style={styles.actionButtonText}>VIEW PROGRESS</Text>
          </TouchableOpacity>
        )}
        {type === 'Upcoming' && (
          <TouchableOpacity style={styles.actionButton} onPress={() => alert(`Marking interest for ${challenge.title}`)}>
            <Text style={styles.actionButtonText}>NOTIFY ME</Text>
          </TouchableOpacity>
        )}
        {type === 'Completed' && (
          <TouchableOpacity style={styles.actionButton} onPress={() => alert(`Claiming reward for ${challenge.title}`)}>
            <Text style={styles.actionButtonText}>CLAIM REWARD</Text>
          </TouchableOpacity>
        )}
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Challenges</Text>
      </View>

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Active' && styles.tabButtonActive]}
          onPress={() => setActiveTab('Active')}
        >
          <Text style={[styles.tabText, activeTab === 'Active' && styles.tabTextActive]}>Active</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Completed' && styles.tabButtonActive]}
          onPress={() => setActiveTab('Completed')}
        >
          <Text style={[styles.tabText, activeTab === 'Completed' && styles.tabTextActive]}>Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'Upcoming' && styles.tabButtonActive]}
          onPress={() => setActiveTab('Upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'Upcoming' && styles.tabTextActive]}>Upcoming</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        {activeTab === 'Active' && renderChallenges(activeChallenges, 'Active')}
        {activeTab === 'Completed' && renderChallenges(completedChallenges, 'Completed')}
        {activeTab === 'Upcoming' && renderChallenges(upcomingChallenges, 'Upcoming')}
      </ScrollView>
    </View>
  );
};

export default ChallengesScreen;