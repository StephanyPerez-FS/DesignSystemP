import React from 'react';
import { View, Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import Button from '../../components/design-system/Button';
import { PlatformCard } from '../../components/platform-specific/PlatformCard';

const HomeScreen: React.FC = () => {
  return (
    <ResponsiveLayout headerContent={<Text style={{ fontSize: 20, fontWeight: '700' }}>Mobile Home</Text>}>
      <PlatformCard
        title="Welcome"
        content="This is the mobile-optimized home screen."
        actions={<Button variant="secondary">Action</Button>}
      />
    </ResponsiveLayout>
  );
};

export default HomeScreen;
