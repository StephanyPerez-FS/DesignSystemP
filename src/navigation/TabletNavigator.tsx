import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/tablet/HomeScreen';
import TasksScreen from '../screens/tablet/TasksScreen';
import SettingsScreen from '../screens/tablet/SettingsScreen';

const Tab = createBottomTabNavigator();

const TabletNavigator: React.FC = () => {
  return (
    <Tab.Navigator screenOptions={{ tabBarLabelStyle: { fontSize: 14 } }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

export default TabletNavigator;
