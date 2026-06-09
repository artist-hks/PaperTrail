/**
 * PaperTrail AI — StatusBadge Component
 * 
 * Minimal pill badge showing document processing status.
 * Three states: processed (green), pending (amber), flagged (red).
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius } from '../constants/colors';

interface StatusBadgeProps {
  status: 'processed' | 'pending' | 'flagged';
  compact?: boolean;
}

const statusConfig = {
  processed: {
    label: 'Processed',
    color: Colors.success,
    bg: Colors.successLight,
    icon: 'checkmark-circle' as const,
  },
  pending: {
    label: 'Pending',
    color: Colors.warning,
    bg: Colors.warningLight,
    icon: 'time' as const,
  },
  flagged: {
    label: 'Flagged',
    color: Colors.error,
    bg: Colors.errorLight,
    icon: 'warning' as const,
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, compact = false }) => {
  const config = statusConfig[status];

  if (compact) {
    return (
      <View style={[styles.dot, { backgroundColor: config.color }]} />
    );
  }

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Ionicons name={config.icon} size={12} color={config.color} />
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
