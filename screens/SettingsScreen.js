import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../src/hooks/useTheme';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: theme.primary,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.text,
    marginLeft: 16,
  },
  sectionContainer: {
    marginTop: 24,
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.textMuted,
    marginHorizontal: 16,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  settingItemFirst: {
    borderTopWidth: 1,
    borderTopColor: theme.border,
  },
  settingIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingText: {
    fontSize: 17,
    color: theme.text,
  },
  settingDescription: {
    fontSize: 13,
    color: theme.textSecondary,
    marginTop: 2,
  },
  settingAccessory: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accessoryText: {
    fontSize: 17,
    color: theme.textSecondary,
    marginRight: 6,
  },
  logoutButton: {
    marginTop: 32,
    marginBottom: 48,
    backgroundColor: theme.card,
    paddingVertical: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.border,
  },
  logoutText: {
    fontSize: 17,
    color: '#FF453A', // Apple's destructive red
    fontWeight: '600',
  },
  debugButton: {
    backgroundColor: '#5856D6',
    padding: 10,
    borderRadius: 5,
    marginVertical: 5,
    marginHorizontal: 15,
    alignItems: 'center',
  },
});

const Section = ({ title, children }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionHeader}>{title}</Text>
      <View>
        {React.Children.map(children, (child, index) => 
          React.cloneElement(child, { isFirst: index === 0 })
        )}
      </View>
    </View>
  );
};

const SettingItem = ({ icon, color, text, description, accessory, onPress, isFirst = false }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper style={[styles.settingItem, isFirst && styles.settingItemFirst]} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.settingIconContainer, { backgroundColor: color }]}>
        <MaterialCommunityIcons name={icon} size={20} color="white" />
      </View>
      <View style={styles.settingTextContainer}>
        <Text style={styles.settingText}>{text}</Text>
        {description && <Text style={styles.settingDescription}>{description}</Text>}
      </View>
      <View style={styles.settingAccessory}>
        {accessory}
      </View>
    </Wrapper>
  );
};


const SettingsScreen = ({ navigation }) => {
  const { signOut } = React.useContext(AuthContext);
  const { theme, toggleTheme, isDarkMode } = useTheme();
  const styles = getStyles(theme);

  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
  });
  const [dataSaver, setDataSaver] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Log Out", onPress: () => signOut() }
      ]
    );
  };
  
  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action is permanent and cannot be undone. All your data will be erased.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: 'destructive', onPress: () => console.log("Account deleted") }
      ]
    );
  };

  const sendTestNotification = async (type) => {
    try {
      const token = await AsyncStorage.getItem('token');
      const user = await axios.get(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      const userId = user.data._id;
      let endpoint = '';
      let data = {};
      let method = 'post';

      switch (type) {
        case 'offer':
          endpoint = '/api/notifications/offer';
          data = {
            userId: userId,
            title: '🎉 Special Offer Just For You!',
            body: 'Get 50% off on your next purchase. Use code: GEMINI50',
            data: { screen: 'Offers' },
          };
          break;
        case 'order_status':
          // For testing, we need a valid order ID. Let's assume we have one.
          // In a real app, you would get this from the user's orders.
          const orders = await axios.get(`${API_URL}/orders/transactions`, { headers: { Authorization: `Bearer ${token}` } });
          if(orders.data.length === 0){
            Alert.alert("No orders found to update status");
            return;
          }
          const orderId = orders.data[0]._id; // Get the latest order
          endpoint = `/api/orders/${orderId}/status`;
          method = 'put';
          data = {
            status: 'Shipped',
          };
          break;
        case 'cart_abandonment':
          endpoint = '/api/notifications/cart-abandonment';
          data = {};
          break;
        default:
          return;
      }

      await axios[method](`${API_URL}${endpoint}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });

      Alert.alert('Success', `Test ${type} notification sent!`);
    } catch (error) {
      console.error(`Error sending test ${type} notification:`, error);
      Alert.alert('Error', `Failed to send test ${type} notification.`);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>
      <ScrollView>

        <Section title="General">
          <SettingItem
            icon="theme-light-dark"
            color="#007AFF"
            text="Dark Mode"
            accessory={<Switch value={isDarkMode} onValueChange={toggleTheme} />}
          />
          <SettingItem
            icon="web"
            color="#34C759"
            text="Language"
            accessory={
              <View style={styles.settingAccessory}>
                <Text style={styles.accessoryText}>English</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </View>
            }
            onPress={() => alert('Language selection coming soon!')}
          />
          <SettingItem
            icon="map-marker-outline"
            color="#FF9500"
            text="Country"
            accessory={
              <View style={styles.settingAccessory}>
                <Text style={styles.accessoryText}>India</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </View>
            }
            onPress={() => alert('Country selection coming soon!')}
          />
        </Section>

        <Section title="Content & Data">
          <SettingItem
            icon="signal-variant"
            color="#FF2D55"
            text="Data Saver"
            description="Loads lower quality images to save data"
            accessory={<Switch value={dataSaver} onValueChange={setDataSaver} />}
          />
           <SettingItem
            icon="play-box-multiple-outline"
            color="#AF52DE"
            text="Autoplay Videos"
            accessory={
              <View style={styles.settingAccessory}>
                <Text style={styles.accessoryText}>On Wi-Fi Only</Text>
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </View>
            }
            onPress={() => alert('Autoplay settings coming soon!')}
          />
          <SettingItem
            icon="broom"
            color="#5856D6"
            text="Clear Cache"
            onPress={() => Alert.alert("Cache Cleared", "Application cache has been cleared successfully.")}
          />
        </Section>
        
        <Section title="Notifications">
            <SettingItem
              icon="bell-outline"
              color="#FF9500"
              text="Push Notifications"
              accessory={<Switch value={notifications.push} onValueChange={(v) => setNotifications(p => ({...p, push: v}))} />}
            />
            <SettingItem
              icon="email-outline"
              color="#007AFF"
              text="Email Notifications"
              accessory={<Switch value={notifications.email} onValueChange={(v) => setNotifications(p => ({...p, email: v}))} />}
            />
             <SettingItem
              icon="message-text-outline"
              color="#34C759"
              text="SMS Notifications"
              accessory={<Switch value={notifications.sms} onValueChange={(v) => setNotifications(p => ({...p, sms: v}))} />}
            />
        </Section>

        <Section title="Legal">
          <SettingItem
            icon="shield-lock-outline"
            color="#8E8E93"
            text="Privacy Policy"
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
            onPress={() => navigation.navigate('InfoScreen', { title: 'Privacy Policy' })}
          />
          <SettingItem
            icon="file-document-outline"
            color="#8E8E93"
            text="Terms of Service"
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
            onPress={() => navigation.navigate('InfoScreen', { title: 'Terms of Use' })}
          />
          <SettingItem
            icon="information-outline"
            color="#8E8E93"
            text="About Us"
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
            onPress={() => navigation.navigate('InfoScreen', { title: 'About Us' })}
          />
        </Section>

        <Section title="Account">
          <SettingItem
            icon="account-edit-outline"
            color="#007AFF"
            text="Manage Account"
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
            onPress={() => navigation.navigate('ManageAccount')}
          />
          <SettingItem
            icon="lock-outline"
            color="#007AFF"
            text="Change Password"
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
            onPress={() => navigation.navigate('ManageAccount')}
          />
          <SettingItem
            icon="delete-outline"
            color="#FF3B30"
            text="Delete Account"
            onPress={handleDeleteAccount}
            accessory={<Ionicons name="chevron-forward" size={20} color={theme.textMuted} />}
          />
        </Section>

        <Section title="Debug">
          <TouchableOpacity style={styles.debugButton} onPress={() => sendTestNotification('offer')}>
            <Text style={{color: 'white'}}>Send Test Offer Notification</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.debugButton} onPress={() => sendTestNotification('order_status')}>
            <Text style={{color: 'white'}}>Send Test Order Status Notification</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.debugButton} onPress={() => sendTestNotification('cart_abandonment')}>
            <Text style={{color: 'white'}}>Send Test Cart Abandonment Notification</Text>
          </TouchableOpacity>
        </Section>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
