import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import { PlatformCard } from '../../components/platform-specific/PlatformCard';
import Button from '../../components/design-system/Button';

const HomeScreen: React.FC = () => {
  return (
    <ResponsiveLayout
      headerContent={<Text style={{ fontSize: 24, fontWeight: '700' }}>Desktop Home</Text>}
      sidebarContent={<Text style={{ padding: 16 }}>Sidebar</Text>}
    >
      <PlatformCard title="Welcome (Desktop)" content="Horizontal card layout with more space." actions={<Button variant="ghost">Learn more</Button>} />
    </ResponsiveLayout>
  );
};

export default HomeScreen;
