import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import { PlatformCard } from '../../components/platform-specific/PlatformCard';

const TasksScreen: React.FC = () => {
  return (
    <ResponsiveLayout headerContent={<Text style={{ fontSize: 22, fontWeight: '700' }}>Tablet Tasks</Text>}>
      <PlatformCard title="Tasks (Tablet)" content="More room for content here." />
    </ResponsiveLayout>
  );
};

export default TasksScreen;
