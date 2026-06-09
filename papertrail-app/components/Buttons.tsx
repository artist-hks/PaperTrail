/**
 * PaperTrail AI — Button Components
 * 
 * PrimaryButton: Solid ink blue, full-width option, pill shape.
 * OutlineButton: Transparent with hairline border, secondary actions.
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Radius, Spacing } from '../constants/colors';

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.primaryButton,
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={Colors.textInverse} size="small" />
      ) : (
        <>
          {icon && icon}
          <Text style={[styles.primaryText, textStyle]}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export const OutlineButton: React.FC<ButtonProps> = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  style,
  textStyle,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.outlineButton,
        fullWidth && styles.fullWidth,
        disabled && styles.outlineDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={Colors.accent} size="small" />
      ) : (
        <>
          {icon && icon}
          <Text style={[styles.outlineText, textStyle]}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.accent,
    paddingVertical: 16,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.pill,
    minHeight: 52,
  },
  primaryText: {
    color: Colors.textInverse,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.hairline,
    minHeight: 52,
  },
  outlineText: {
    color: Colors.accent,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    backgroundColor: Colors.backgroundTertiary,
    opacity: 0.6,
  },
  outlineDisabled: {
    borderColor: Colors.backgroundTertiary,
    opacity: 0.6,
  },
});
