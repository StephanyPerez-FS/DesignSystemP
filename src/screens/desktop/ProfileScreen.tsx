import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';

const ProfileScreen: React.FC = () => {
  return (
    <ResponsiveLayout headerContent={<Text style={{ fontSize: 24, fontWeight: '700' }}>Profile</Text>}>
      <Text>Profile content for desktop.</Text>
    </ResponsiveLayout>
  );
};

export default ProfileScreen;
