import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, Image, Linking } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import { AuthContext } from '../context/AuthContext';
import MyntraLogo from '../components/MyntraLogo';

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  walletContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletBadge: {
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 5,
  },
  walletBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userSection: {
    padding: 16,
  },
  userNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  insiderTag: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 10,
  },
  insiderTagText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userSubtitle: {
    fontSize: 14,
    marginTop: 8,
  },
  knowMoreButton: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    alignSelf: 'flex-start'
  },
  knowMoreButtonText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  divider: {
    height: 8,
  },
  shoppingForSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  profilesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileAvatarContainer: {
    alignItems: 'center',
    marginRight: 24,
  },
  profileAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileAvatarText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  adminTag: {
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 8,
  },
  adminTagText: {
    fontSize: 10,
  },
  addProfileButton: {
    borderStyle: 'dashed',
    borderWidth: 2,
    flexDirection: 'column',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addProfileText: {
    fontSize: 24,
  },
  addProfileLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  quickActionsSection: {
    paddingVertical: 16,
    paddingLeft: 16,
  },
  quickActionButton: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
  },
  quickActionButtonText: {
    fontSize: 14,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  featureCard: {
    width: '50%',
    padding: 8,
    alignItems: 'flex-start',
  },
  featureCardText: {
    marginTop: 8,
    fontSize: 16,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  listItemTitle: {
    fontSize: 16,
  },
  newBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 10,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  listItemSubtitle: {
    fontSize: 12,
    marginLeft: 10,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  footerLink: {
    fontSize: 12,
    marginHorizontal: 8,
  },
  logoutButton: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 4,
    padding: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  logoutButtonText: {
    fontWeight: 'bold',
  },
  appVersion: {
    fontSize: 12,
    marginTop: 20,
  },
});

const Divider = () => <View style={{ height: 8 }} />;

const ProfileScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { signOut } = useContext(AuthContext);
  const styles = getStyles(theme);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: () => signOut(),
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.primary }]}>
      <Header navigation={navigation} />
      <UserSection navigation={navigation} />
      <Divider />
      <ShoppingForSection navigation={navigation} />
      <Divider />
      <QuickActionPills navigation={navigation} />
      <Divider />
      <FeatureGrid navigation={navigation} />
      <Divider />
      <ListSections navigation={navigation} />
      <Footer navigation={navigation} handleLogout={handleLogout} />
    </ScrollView>
  );
};

const Header = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
  <View style={[styles.header, { borderBottomColor: theme.secondary }]}>
    <Pressable onPress={() => navigation.goBack()}>
      <Ionicons name="arrow-back" size={24} color={theme.text} />
    </Pressable>
    <MyntraLogo style={{ width: 80, height: 40 }} />
    <Pressable style={styles.walletContainer} onPress={() => navigation.navigate('Wallet')}>
      <Ionicons name="wallet-outline" size={24} color={theme.text} />
      <View style={[styles.walletBadge, { backgroundColor: theme.accent }]}>
        <Text style={[styles.walletBadgeText, { color: theme.primary }]}>₹0</Text>
      </View>
    </Pressable>
  </View>
)};

const UserSection = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
  <View style={styles.userSection}>
    <View style={styles.userNameContainer}>
      <Text style={[styles.userName, { color: theme.text }]}>Ranbir Mishra!</Text>
      <View style={[styles.insiderTag, { backgroundColor: theme.accent, flexDirection: 'row', alignItems: 'center' }]}>
        <FontAwesome5 name="crown" size={10} color={theme.primary} style={{ marginRight: 5 }} />
        <Text style={[styles.insiderTagText, { color: theme.primary }]}>INSIDER</Text>
      </View>
    </View>
    <Text style={[styles.userSubtitle, { color: theme.text }]}>Unlock exciting rewards & greater discounts!</Text>
    <Pressable style={[styles.knowMoreButton, { backgroundColor: theme.accent }]} onPress={() => navigation.navigate('Insider')}>
      <FontAwesome5 name="crown" size={14} color={theme.primary} style={{ marginRight: 8 }} />
      <Text style={[styles.knowMoreButtonText, { color: theme.primary }]}>Know More</Text>
    </Pressable>
  </View>
)};

const ShoppingForSection = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
  <View style={styles.shoppingForSection}>
    <Text style={[styles.sectionTitle, { color: theme.text }]}>Shopping for Ranbir</Text>
    <View style={styles.profilesContainer}>
      <Pressable style={styles.profileAvatarContainer} onPress={() => navigation.navigate('ShoppingFor')}>
        <View style={[styles.profileAvatar, { borderColor: theme.accent }]}>
          <Ionicons name="person" size={40} color={theme.text} />
        </View>
        <View style={[styles.adminTag, { backgroundColor: theme.secondary }]}>
          <Text style={[styles.adminTagText, { color: theme.text }]}>Admin</Text>
        </View>
      </Pressable>
      <Pressable style={[styles.addProfileButton, { borderColor: theme.secondary }]} onPress={() => navigation.navigate('ShoppingFor')}>
        <Text style={[styles.addProfileText, { color: theme.accent }]}>+</Text>
        <Text style={[styles.addProfileLabel, { color: theme.accent }]}>Add Profile</Text>
      </Pressable>
    </View>
  </View>
)};

const QuickActionPills = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
  <View style={styles.quickActionsSection}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <Pressable style={[styles.quickActionButton, { borderColor: theme.secondary }]} onPress={() => navigation.navigate('Basics')}>
        <Text style={[styles.quickActionButtonText, { color: theme.text }]}>Basics</Text>
      </Pressable>
      <Pressable style={[styles.quickActionButton, { borderColor: theme.secondary }]} onPress={() => navigation.navigate('SizeDetails')}>
        <Text style={[styles.quickActionButtonText, { color: theme.text }]}>Size Details</Text>
      </Pressable>
      <Pressable style={[styles.quickActionButton, { borderColor: theme.secondary }]} onPress={() => navigation.navigate('SkinAndHair')}>
        <Text style={[styles.quickActionButtonText, { color: theme.text }]}>Skin & Hair</Text>
      </Pressable>
    </ScrollView>
  </View>
)};

const FeatureGrid = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
  <View style={styles.featureGrid}>
    {renderFeatureCard('list-alt', 'Orders', () => navigation.navigate('Orders'), theme)}
    {renderFeatureCard('crown', 'Insider', () => navigation.navigate('Insider'), theme)}
    {renderFeatureCard('help-outline', 'Help Center', () => navigation.navigate('HelpCenter'), theme)}
    {renderFeatureCard('local-offer', 'Coupons', () => navigation.navigate('Coupons'), theme)}
    {renderFeatureCard('person', 'Manage Account', () => navigation.navigate('ManageAccount'), theme)}
    {renderFeatureCard('settings', 'Settings', () => navigation.navigate('Settings'), theme)}
  </View>
)};

const renderFeatureCard = (iconName, text, onPress, theme) => {
  const styles = getStyles(theme);
  return (
  <Pressable style={styles.featureCard} onPress={onPress}>
    {iconName === 'crown' ? (
      <FontAwesome5 name={iconName} size={24} color={theme.text} />
    ) : (
      <MaterialIcons name={iconName} size={24} color={theme.text} />
    )}
    <Text style={[styles.featureCardText, { color: theme.text }]}>{text}</Text>
  </Pressable>
)};

const ListSections = ({ navigation }) => {
  const { theme } = useTheme();
  return (
  <View>
    {renderListItem('Ultimate Glam Clan', true, 'Be a part of our influencer program', () => navigation.navigate('UltimateGlamClan'), theme)}
    {renderListItem('Flipkart Axis Bank Credit Card', true, null, () => navigation.navigate('FlipkartAxisBankCreditCard'), theme)}
    {renderListItem('Flipkart Credit Card', true, null, () => navigation.navigate('FlipkartCreditCard'), theme)}
    {renderListItem('Personal Loan', true, '₹10,00,000', () => navigation.navigate('PersonalLoan'), theme)}
    {renderListItem('Payments & Currencies', false, null, () => navigation.navigate('PaymentsAndCurrencies'), theme)}
    {renderListItem('Earn & Redeem', false, null, () => navigation.navigate('EarnAndRedeem'), theme)}
    {renderListItem('Manage Account', false, null, () => navigation.navigate('ManageAccount'), theme)}
    {renderListItem('Challenges', false, null, () => navigation.navigate('Challenges'), theme)}
    {renderListItem('Wishlist', false, null, () => navigation.navigate('WishlistScreen'), theme)}
    {renderListItem('Myntra Suggests', false, null, () => navigation.navigate('MyntraSuggests'), theme)}
    {renderListItem('My Transactions', false, null, () => navigation.navigate('Transactions'), theme)}
    {renderListItem('Settings', false, null, () => navigation.navigate('Settings'), theme)}
  </View>
)};

const renderListItem = (title, hasNewBadge = false, subtitle = null, onPress, theme) => {
  const styles = getStyles(theme);
  return (
  <Pressable style={[styles.listItem, { borderBottomColor: theme.secondary }]} onPress={onPress}>
    <View style={styles.listItemContent}>
      <Text style={[styles.listItemTitle, { color: theme.text }]}>{title}</Text>
      {hasNewBadge && (
        <View style={[styles.newBadge, { backgroundColor: theme.accent }]}>
          <Text style={[styles.newBadgeText, { color: theme.primary }]}>NEW</Text>
        </View>
      )}
      {subtitle && <Text style={[styles.listItemSubtitle, { color: theme.text }]}>{subtitle}</Text>}
    </View>
    <Ionicons name={"chevron-forward"} size={20} color={theme.text} />
  </Pressable>
)};

const Footer = ({ navigation, handleLogout }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const handleFSSAIAppPress = () => {
    // Example URL, verify with actual app link
    Linking.openURL('https://play.google.com/store/apps/details?id=com.fssai.foodlicensing');
  };
  return (
  <View style={[styles.footer, { backgroundColor: theme.secondary }]}>
    <View style={styles.footerLinks}>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'FAQs', content: 'Explore our frequently asked questions for quick answers to common queries about Myntra, orders, payments, and more.' })}><Text style={[styles.footerLink, { color: theme.text }]}>FAQs</Text></Pressable>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'ABOUT US', content: 'Myntra is India\'s largest e-commerce store for fashion and lifestyle products. We aim to provide a hassle-free and enjoyable shopping experience to shoppers across the country with the widest range of brands and products on our portal.' })}><Text style={[styles.footerLink, { color: theme.text }]}>ABOUT US</Text></Pressable>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'TERMS OF USE', content: 'Please read these terms and conditions carefully before using Our Service. Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions.' })}><Text style={[styles.footerLink, { color: theme.text }]}>TERMS OF USE</Text></Pressable>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'PRIVACY POLICY', content: 'Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.' })}><Text style={[styles.footerLink, { color: theme.text }]}>PRIVACY POLICY</Text></Pressable>
    </View>
    <View style={styles.footerLinks}>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'GRIEVANCE REDRESSAL', content: 'If you have any grievances, please contact our grievance officer. We are committed to resolving your issues promptly and efficiently.' })}><Text style={[styles.footerLink, { color: theme.text }]}>GRIEVANCE REDRESSAL</Text></Pressable>
      <Pressable onPress={() => navigation.navigate('InfoScreen', { title: 'PRIVACY CENTER', content: 'Manage your privacy settings and preferences. Control what information you share and how it is used.' })}><Text style={[styles.footerLink, { color: theme.text }]}>PRIVACY CENTER</Text></Pressable>
    </View>
    <Pressable onPress={handleFSSAIAppPress}>
        <Text style={[styles.footerLink, { color: theme.text }]}>FSSAI Food Safety Connect App</Text>
    </Pressable>
    <Pressable style={[styles.logoutButton, { borderColor: theme.accent }]} onPress={handleLogout}>
      <Text style={[styles.logoutButtonText, { color: theme.accent }]}>LOG OUT</Text>
    </Pressable>
    <Text style={[styles.appVersion, { color: theme.text }]}>APP VERSION 4.2508.20</Text>
  </View>
  );
};

export default ProfileScreen;
