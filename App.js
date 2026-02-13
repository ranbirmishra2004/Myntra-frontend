import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigation/AppNavigator';
import { ThemeProvider } from './theme/ThemeContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { registerForPushNotificationsAsync, sendPushTokenToBackend, handleNotifications } from './utils/notificationService';
import { AuthProvider } from './context/AuthContext';

const linking = {
  prefixes: ['http://localhost:8081', 'exp://192.168.53.20:8081'], // Adjusted for expo start command
  config: {
    screens: {
      MainApp: {
        path: '/',
        screens: {
          HomeTab: 'home',
          FwdTab: 'fwd',
          LuxuryTab: 'luxury',
          BagTab: 'bag',
          ProfileTab: 'profile',
        },
      },
      Auth: {
        path: 'auth',
        screens: {
          Login: 'login',
          Register: 'register',
        },
      },
    },
  },
};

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
          <NavigationContainer linking={linking}>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}