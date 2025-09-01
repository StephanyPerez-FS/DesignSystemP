import React from 'react';
import { Platform, Pressable, Text, ViewStyle, StyleSheet } from 'react-native';
import { designTokens } from '../../theme/designTokens';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  children: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  variant?: Variant;
  style?: ViewStyle | ViewStyle[];
};

const Button: React.FC<Props> = ({ children, onPress, disabled, variant = 'primary', style }) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed, hovered }) => [
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'ghost' && styles.ghost,
        Platform.OS === 'web' && hovered && styles.hover,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style as any,
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === 'primary' && styles.primaryLabel,
          (variant === 'secondary' || variant === 'ghost') && styles.secondaryLabel,
          disabled && styles.disabledLabel,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingHorizontal: designTokens.spacing.lg,
    paddingVertical: designTokens.spacing.sm,
    borderRadius: designTokens.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: designTokens.colors.primary[500],
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: designTokens.colors.primary[500],
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  hover: {
    ...(designTokens.shadows.sm as any),
    transform: [{ translateY: -1 }],
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    backgroundColor: designTokens.colors.neutral[200],
    borderColor: designTokens.colors.neutral[200],
  },
  label: {
    fontSize: designTokens.typography.fontSize.base,
    fontWeight: '600',
  },
  primaryLabel: {
    color: 'white',
  },
  secondaryLabel: {
    color: designTokens.colors.primary[500],
  },
  disabledLabel: {
    color: designTokens.colors.neutral[500],
  },
});

export default Button;
