import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { ThemeProvider } from './theme/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { registerForPushNotificationsAsync, sendPushTokenToBackend, handleNotifications } from './utils/notificationService';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync().then(token => {
      if (token) {
        sendPushTokenToBackend(token);
      }
    });

    const unsubscribeNotifications = handleNotifications();

    return () => {
      unsubscribeNotifications();
    };
  }, []);

  return (
    <AuthProvider>
      <ThemeProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}