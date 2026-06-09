/**
 * PaperTrail AI — AnomalyBanner Component
 * 
 * Amber warning banner displayed when AI detects inconsistencies
 * between document data. Dismissible with a close button.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing } from '../constants/colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface AnomalyBannerProps {
  message: string;
  severity?: 'warning' | 'error' | 'info';
  onDismiss?: () => void;
  onAction?: () => void;
  actionLabel?: string;
}

const severityConfig = {
  warning: {
    bg: 'rgba(245, 158, 11, 0.08)',
    border: 'rgba(245, 158, 11, 0.2)',
    icon: 'warning' as const,
    iconColor: Colors.warning,
    textColor: '#92400E',
  },
  error: {
    bg: 'rgba(239, 68, 68, 0.08)',
    border: 'rgba(239, 68, 68, 0.2)',
    icon: 'alert-circle' as const,
    iconColor: Colors.error,
    textColor: '#991B1B',
  },
  info: {
    bg: 'rgba(10, 132, 255, 0.08)',
    border: 'rgba(10, 132, 255, 0.2)',
    icon: 'information-circle' as const,
    iconColor: Colors.accentBlue,
    textColor: '#1E3A5F',
  },
};

export const AnomalyBanner: React.FC<AnomalyBannerProps> = ({
  message,
  severity = 'warning',
  onDismiss,
  onAction,
  actionLabel = 'Review',
}) => {
  const [visible, setVisible] = useState(true);
  const config = severityConfig[severity];

  const handleDismiss = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setVisible(false);
    onDismiss?.();
  };

  if (!visible) return null;

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: config.bg,
          borderColor: config.border,
        },
      ]}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={config.icon} size={20} color={config.iconColor} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.message, { color: config.textColor }]}>
          {message}
        </Text>
        {onAction && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={onAction}
            activeOpacity={0.7}
          >
            <Text style={[styles.actionText, { color: config.iconColor }]}>
              {actionLabel}
            </Text>
            <Ionicons name="arrow-forward" size={14} color={config.iconColor} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        style={styles.closeButton}
        onPress={handleDismiss}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="close" size={18} color={config.textColor} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  iconContainer: {
    marginRight: Spacing.sm + 2,
    marginTop: 1,
  },
  content: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  closeButton: {
    padding: 2,
  },
});
