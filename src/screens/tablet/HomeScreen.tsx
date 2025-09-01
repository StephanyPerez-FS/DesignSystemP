import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import { PlatformCard } from '../../components/platform-specific/PlatformCard';
import Button from '../../components/design-system/Button';

const HomeScreen: React.FC = () => {
  return (
    <ResponsiveLayout
      headerContent={<Text style={{ fontSize: 22, fontWeight: '700' }}>Tablet Home</Text>}
      sidebarContent={<Text style={{ padding: 16 }}>Sidebar content</Text>}
    >
      <PlatformCard title="Welcome (Tablet)" content="This layout shows a sidebar on desktop, and content here." actions={<Button>Go</Button>} />
    </ResponsiveLayout>
  );
};

export default HomeScreen;
