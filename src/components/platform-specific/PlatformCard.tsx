import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { designTokens } from '../../theme/designTokens';
import { useResponsive } from '../../hooks/useResponsive';

interface PlatformCardProps {
  title: string;
  content: string;
  onPress?: () => void;
  actions?: React.ReactNode;
  image?: React.ReactNode;
}

export const PlatformCard: React.FC<PlatformCardProps> = ({ title, content, onPress, actions, image }) => {
  const { isDesktop } = useResponsive();
  const layout = isDesktop ? 'horizontal' : 'vertical';
  const Wrapper: any = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      onPress={onPress}
      style={[styles.base, layout === 'horizontal' ? styles.row : styles.col]}
      {...(Platform.OS === 'web' && onPress
        ? {
            onMouseEnter: (e: any) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
            },
            onMouseLeave: (e: any) => {
              e.currentTarget.style.transform = 'translateY(0)';
              (e.currentTarget.style as any).boxShadow = (designTokens.shadows.md as any)?.boxShadow ?? '';
            },
          }
        : {})}
    >
      {image && <View style={[styles.image, layout === 'horizontal' ? styles.imageH : styles.imageV]}>{image}</View>}
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{content}</Text>
        {actions && <View style={styles.actions}>{actions}</View>}
      </View>
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: 'white',
    borderRadius: designTokens.borderRadius.lg,
    padding: designTokens.spacing.lg,
    marginVertical: designTokens.spacing.sm,
    ...(designTokens.shadows.md as any),
  },
  row: {
    flexDirection: 'row',
    minHeight: 120,
    maxWidth: 700,
  },
  col: {
    flexDirection: 'column',
  },
  image: {
    borderRadius: designTokens.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: designTokens.colors.neutral[100],
  },
  imageH: {
    width: 120,
    height: 80,
    marginRight: designTokens.spacing.lg,
  },
  imageV: {
    width: '100%',
    height: 200,
    marginBottom: designTokens.spacing.md,
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: designTokens.typography.fontSize.lg,
    fontWeight: '600',
    color: designTokens.colors.neutral[900],
    marginBottom: designTokens.spacing.xs,
  },
  text: {
    fontSize: designTokens.typography.fontSize.base,
    color: designTokens.colors.neutral[700],
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: designTokens.spacing.md,
  },
});
