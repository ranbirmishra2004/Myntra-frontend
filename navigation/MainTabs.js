import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons'; // Assuming these are available from @expo/vector-icons
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import your screens
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import WishlistScreen from '../screens/WishlistScreen'; // Assuming Wishlist can be a tab, or a placeholder for 'Luxury'/'Under 999'
import ProfileScreen from '../screens/ProfileScreen';
import LuxuryScreen from '../screens/LuxuryScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import FwdScreen from '../screens/FwdScreen';
import ProductDetailScreenV2 from '../screens/ProductDetailScreenV2';
import CategoriesScreen from '../screens/CategoriesScreen';
import WalletScreen from '../screens/WalletScreen';
import InsiderScreen from '../screens/InsiderScreen';
import ShoppingForScreen from '../screens/ShoppingForScreen';
import BasicsScreen from '../screens/BasicsScreen';
import SizeDetailsScreen from '../screens/SizeDetailsScreen';
import SkinAndHairScreen from '../screens/SkinAndHairScreen';
import HelpCenterScreen from '../screens/HelpCenterScreen';
import CouponsScreen from '../screens/CouponsScreen';
import UltimateGlamClanScreen from '../screens/UltimateGlamClanScreen';
import FlipkartAxisBankCreditCardScreen from '../screens/FlipkartAxisBankCreditCardScreen';
import FlipkartCreditCardScreen from '../screens/FlipkartCreditCardScreen';
import PersonalLoanScreen from '../screens/PersonalLoanScreen';
import PaymentsAndCurrenciesScreen from '../screens/PaymentsAndCurrenciesScreen';
import EarnAndRedeemScreen from '../screens/EarnAndRedeemScreen';
import ManageAccountScreen from '../screens/ManageAccountScreen';
import ChallengesScreen from '../screens/ChallengesScreen';
import MyntraSuggestsScreen from '../screens/MyntraSuggestsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import TransactionsScreen from '../screens/TransactionsScreen'; // Import TransactionsScreen
import ViewAllFlashDealsScreen from '../screens/ViewAllFlashDealsScreen';
import ViewAllProductsScreen from '../screens/ViewAllProductsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import OrdersScreen from '../screens/OrdersScreen'; // Import OrdersScreen
import InfoScreen from '../screens/InfoScreen'; // Import InfoScreen
import ReviewsScreen from '../screens/ReviewsScreen'; // Import ReviewsScreen

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Placeholder Screen for "Under ₹999" and "Luxury" for now
const PlaceholderScreen = ({ route }) => (
    <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>{route.name} Content</Text>
    </View>
);

// Nested Stack Navigators for each tab where a stack is needed
function HomeStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreenV2} />
            <Stack.Screen name="ViewAllFlashDealsScreen" component={ViewAllFlashDealsScreen} />
            <Stack.Screen name="ViewAllProductsScreen" component={ViewAllProductsScreen} />
            <Stack.Screen name="NotificationsScreen" component={NotificationsScreen} />
            <Stack.Screen name="WishlistScreen" component={WishlistScreen} />
            <Stack.Screen name="CategoriesScreen" component={CategoriesScreen} />
            <Stack.Screen name="ReviewsScreen" component={ReviewsScreen} />
            {/* Add other screens accessible from Home if needed */}
        </Stack.Navigator>
    );
}

function ProfileStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="Wallet" component={WalletScreen} />
            <Stack.Screen name="Insider" component={InsiderScreen} />
            <Stack.Screen name="ShoppingFor" component={ShoppingForScreen} />
            <Stack.Screen name="Basics" component={BasicsScreen} />
            <Stack.Screen name="SizeDetails" component={SizeDetailsScreen} />
            <Stack.Screen name="SkinAndHair" component={SkinAndHairScreen} />
            <Stack.Screen name="HelpCenter" component={HelpCenterScreen} />
            <Stack.Screen name="Coupons" component={CouponsScreen} />
            <Stack.Screen name="UltimateGlamClan" component={UltimateGlamClanScreen} />
            <Stack.Screen name="FlipkartAxisBankCreditCard" component={FlipkartAxisBankCreditCardScreen} />
            <Stack.Screen name="FlipkartCreditCard" component={FlipkartCreditCardScreen} />
            <Stack.Screen name="PersonalLoan" component={PersonalLoanScreen} />
            <Stack.Screen name="PaymentsAndCurrencies" component={PaymentsAndCurrenciesScreen} />
            <Stack.Screen name="EarnAndRedeem" component={EarnAndRedeemScreen} />
            <Stack.Screen name="ManageAccount" component={ManageAccountScreen} />
            <Stack.Screen name="Challenges" component={ChallengesScreen} />
            <Stack.Screen name="MyntraSuggests" component={MyntraSuggestsScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Transactions" component={TransactionsScreen} />
            <Stack.Screen name="Orders" component={OrdersScreen} />
            <Stack.Screen name="InfoScreen" component={InfoScreen} />

        </Stack.Navigator>
    );
}

function BagStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Bag" component={CartScreen} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreenV2} />
            {/* Add other screens accessible from Bag if needed */}
            <Stack.Screen name="ReviewsScreen" component={ReviewsScreen} />
        </Stack.Navigator>
    );
}

function FwdStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Fwd" component={FwdScreen} />
        </Stack.Navigator>
    );
}

function LuxuryStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Luxury" component={LuxuryScreen} />
        </Stack.Navigator>
    );
}

// ...
const MainTabs = () => {
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: true,
                tabBarStyle: {
                    height: 40 + insets.bottom, // Height around 60–65px
                    backgroundColor: '#FFFFFF', // Pure white
                    borderTopColor: '#EAEAEA', // Very thin light grey line
                    borderTopWidth: 1, // Thin line
                    paddingBottom: insets.bottom > 0 ? insets.bottom : 5, // Use safe area inset if available, otherwise default to 5
                    paddingTop: 1,
                    paddingHorizontal: 2, // Add proper margins between tabs
                    elevation: 0, // Disable shadow
                    shadowOpacity: 0, // Disable shadow
                },
                tabBarLabelStyle: {
                    fontSize: 12, // 11-12px, set to 12 for better fit
                    fontWeight: '400', // Regular
                    color: '#3E4152', // Text color
                },
                tabBarActiveTintColor: '#2E3142', // Slightly darker for active tab
                tabBarInactiveTintColor: '#3E4152',
                tabBarItemStyle: {
                    marginHorizontal: 1, // Larger margin between tabs
                },
                tabBarButton: (props) => (
                    <TouchableOpacity
                        {...props}
                        activeOpacity={0.7} // Smooth tap feedback with opacity
                        style={props.style}
                    />
                ),
            })}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeStack}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home-outline" color={color} size={24} /> // M-shaped / home-style outline
                    ),
                }}
            />
                        <Tab.Screen
                name="FwdTab"
                component={FwdStack} 
                options={{
                    tabBarLabel: 'fwd',
                    tabBarIcon: ({ color }) => (
                        <Text style={[styles.customIcon, { color, fontSize: 12, fontWeight: '900' }]}>fwd</Text> // Custom text-style icon “fwd”
                    ),
                }}
            />
            <Tab.Screen
                name="LuxuryTab"
                component={LuxuryStack} // This can be replaced with a dedicated screen later
                options={{
                    tabBarLabel: 'Luxury',
                    tabBarIcon: ({ color }) => (
                        <Text style={[styles.customIcon, { color, fontSize: 8, fontFamily: 'serif', fontWeight: 'bold' }]}>LUXE</Text> // Serif-style “LUXE” text icon
                    ),
                }}
            />
            <Tab.Screen
                name="BagTab"
                component={BagStack}
                options={{
                    tabBarLabel: 'Bag',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="bag-handle-outline" color={color} size={24} /> // Simple shopping bag outline icon
                    ),
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileStack}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person-outline" color={color} size={24} /> // Simple shopping bag outline icon
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    customIcon: {
        textAlign: 'center',
    },
    placeholderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f8f8',
    },
    placeholderText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3E4152',
    },
});

export default MainTabs;
