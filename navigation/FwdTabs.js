import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import CategoriesScreen from '../screens/CategoriesScreen';
import StudioScreen from '../screens/StudioScreen';
import ExploreScreen from '../screens/ExploreScreen';

const Tab = createMaterialTopTabNavigator();

const FwdTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#ff3f6c',
        tabBarInactiveTintColor: 'gray',
        tabBarIndicatorStyle: {
          backgroundColor: '#ff3f6c',
        },
      }}
    >
      <Tab.Screen name="CategoriesTab" component={CategoriesScreen} />
      <Tab.Screen name="Studio" component={StudioScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
    </Tab.Navigator>
  );
};

export default FwdTabs;
