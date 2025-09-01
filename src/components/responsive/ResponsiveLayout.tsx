import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useResponsive } from '../../hooks/useResponsive';
import { designTokens } from '../../theme/designTokens';

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: boolean;
  scrollable?: boolean;
  sidebarContent?: React.ReactNode;
  headerContent?: React.ReactNode;
}

export const ResponsiveLayout: React.FC<ResponsiveLayoutProps> = ({
  children,
  maxWidth = 'lg',
  padding = true,
  scrollable = true,
  sidebarContent,
  headerContent,
}) => {
  const { isDesktop, isTablet, responsive } = useResponsive();

  const getContentWidth = () => {
    const maxWidths: Record<string, number | string> = {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      full: '100%',
    };
    return maxWidths[maxWidth];
  };

  const contentPadding = padding
    ? responsive({
        xs: designTokens.spacing.md,
        sm: designTokens.spacing.lg,
        lg: designTokens.spacing.xl,
      })
    : 0;

  const Container: any = scrollable ? ScrollView : View;

  if (isDesktop && sidebarContent) {
    return (
      <View style={styles.desktopContainer}>
        <View style={styles.sidebar}>{sidebarContent}</View>
        <View style={styles.mainContent}>
          {headerContent && <View style={styles.header}>{headerContent}</View>}
          <Container style={[styles.contentContainer, { padding: contentPadding as number }]}>
            <View style={[styles.content, { maxWidth: getContentWidth() }]}>{children}</View>
          </Container>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {headerContent && <View style={styles.header}>{headerContent}</View>}
      <Container style={[styles.contentContainer, { padding: contentPadding as number }]}>
        <View style={[styles.content, { maxWidth: getContentWidth() }]}>{children}</View>
      </Container>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: designTokens.colors.neutral[50],
  },
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: designTokens.colors.neutral[50],
  },
  sidebar: {
    width: 280,
    backgroundColor: designTokens.colors.neutral[100],
    borderRightWidth: 1,
    borderRightColor: designTokens.colors.neutral[200],
  },
  mainContent: {
    flex: 1,
  },
  header: {
    backgroundColor: designTokens.colors.neutral[100],
    borderBottomWidth: 1,
    borderBottomColor: designTokens.colors.neutral[200],
    paddingVertical: designTokens.spacing.md,
    paddingHorizontal: designTokens.spacing.lg,
  },
  contentContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
  },
});
