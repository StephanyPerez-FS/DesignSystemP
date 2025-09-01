import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/desktop/HomeScreen';
import ProfileScreen from '../screens/desktop/ProfileScreen';
import SettingsScreen from '../screens/desktop/SettingsScreen';

const Tab = createBottomTabNavigator();

const DesktopNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 14 },
        headerTitleAlign: 'left'
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default DesktopNavigator;
