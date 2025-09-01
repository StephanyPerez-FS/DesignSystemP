import React from 'react';
import { useResponsive } from '../hooks/useResponsive';
import MobileNavigator from './MobileNavigator';
import TabletNavigator from './TabletNavigator';
import DesktopNavigator from './DesktopNavigator';

export const PlatformNavigator: React.FC = () => {
  const { isTablet, isDesktop } = useResponsive();
  if (isDesktop) return <DesktopNavigator />;
  if (isTablet) return <TabletNavigator />;
  return <MobileNavigator />;
};
