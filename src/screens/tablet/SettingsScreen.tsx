import React from 'react';
import { Text } from 'react-native';
import { ResponsiveLayout } from '../../components/responsive/ResponsiveLayout';
import Button from '../../components/design-system/Button';
import { useThemeDsp } from '../../hooks/useTheme';

const SettingsScreen: React.FC = () => {
  const { theme, toggle } = useThemeDsp();
  return (
    <ResponsiveLayout headerContent={<Text style={{ fontSize: 22, fontWeight: '700' }}>Tablet Settings</Text>}>
      <Text style={{ marginBottom: 12 }}>Theme: {theme}</Text>
      <Button onPress={toggle} variant="secondary">Toggle Theme</Button>
    </ResponsiveLayout>
  );
};

export default SettingsScreen;
