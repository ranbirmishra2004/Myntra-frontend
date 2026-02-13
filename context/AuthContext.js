import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for token on app start
    const bootstrapAsync = async () => {
      let token;
      try {
        token = await AsyncStorage.getItem('token');
      } catch (e) {
        console.error('Failed to load token from AsyncStorage', e);
      }
      setUserToken(token);
      setIsLoading(false);
    };

    bootstrapAsync();
  }, []);

  const authContext = {
    signIn: async (token) => {
      try {
        await AsyncStorage.setItem('token', token);
        setUserToken(token);
      } catch (e) {
        console.error('Failed to save token to AsyncStorage', e);
      }
    },
    signOut: async () => {
      try {
        await AsyncStorage.removeItem('token');
        setUserToken(null);
      } catch (e) {
        console.error('Failed to remove token from AsyncStorage', e);
      }
    },
    userToken,
    isLoading,
  };

  return (
    <AuthContext.Provider value={authContext}>
      {children}
    </AuthContext.Provider>
  );
};
