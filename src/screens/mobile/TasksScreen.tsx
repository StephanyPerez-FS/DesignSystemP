import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import { PlatformCard } from '../../components/platform-specific/PlatformCard';

const TasksScreen: React.FC = () => {
  return (
    <ResponsiveLayout headerContent={<Text style={{ fontSize: 20, fontWeight: '700' }}>Tasks</Text>}>
      <PlatformCard title="My Tasks" content="List your tasks here." />
    </ResponsiveLayout>
  );
};

export default TasksScreen;
