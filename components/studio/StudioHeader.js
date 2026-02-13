import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../src/hooks/useTheme';
import MyntraLogo from '../MyntraLogo';

const StudioHeader = ({ logoSource }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.primary, borderBottomColor: theme.secondary }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {logoSource ? (
          <Image source={logoSource} style={{ width: 80, height: 40, marginRight: 10, resizeMode: 'contain' }} />
        ) : (
          <>
            <MyntraLogo style={{ width: 80, height: 40, marginRight: 10 }} />
            <View>
              <Text style={[styles.title, { color: theme.text }]}>Studio</Text>
              <Text style={[styles.subtitle, { color: theme.text }]}>Your daily fashion inspiration</Text>
            </View>
          </>
        )}
      </View>
      <View style={styles.icons}>
        <Pressable>
          <Feather name="search" size={24} color={theme.text} style={styles.icon} />
        </Pressable>
        <Pressable>
          <Feather name="bell" size={24} color={theme.text} style={styles.icon} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
  },
  icons: {
    flexDirection: 'row',
  },
  icon: {
    marginLeft: 20,
  },
});

export default StudioHeader;