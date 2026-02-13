import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '@env';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log(token);
  } else {
    alert('Must use physical device for Push Notifications');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}

export async function sendPushTokenToBackend(expoPushToken) {
  try {
    const userToken = await AsyncStorage.getItem('token');
    if (!userToken) {
      console.log('User not logged in, cannot send push token to backend.');
      return;
    }

    await axios.post(`${API_URL}/notifications/register-token`, { expoPushToken }, {
      headers: {
        Authorization: `Bearer ${userToken}`,
      },
    });
    console.log('Expo Push Token sent to backend successfully!');
  } catch (error) {
    console.error('Error sending Expo Push Token to backend:', error);
  }
}

export function handleNotifications() {
  // Handle notifications received while the app is foregrounded
  const notificationListener = Notifications.addNotificationReceivedListener(notification => {
    console.log('Notification received in foreground:', notification);
    // You can customize how to handle the notification here, e.g., show a local alert
  });

  // Handle notifications tapped on or opened
  const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
    console.log('Notification tapped/opened:', response);
    // You can navigate to a specific screen based on the notification data
    // For example:
    // const { screen } = response.notification.request.content.data;
    // if (screen) {
    //   navigation.navigate(screen);
    // }
  });

  return () => {
    notificationListener.remove();
    responseListener.remove();
  };
}
