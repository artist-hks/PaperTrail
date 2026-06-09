/**
 * PaperTrail AI — DeadlineCard Component
 * 
 * Horizontal scroll card for upcoming deadlines.
 * Shows urgency dot, title, due date, and days remaining countdown.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Shadows, Spacing } from '../constants/colors';

interface DeadlineCardProps {
  title: string;
  dueDate: string;
  urgency: 'red' | 'amber' | 'green';
  daysRemaining: number;
  category: string;
  onPress?: () => void;
}

const urgencyColors = {
  red: Colors.error,
  amber: Colors.warning,
  green: Colors.success,
};

const urgencyBg = {
  red: Colors.errorLight,
  amber: Colors.warningLight,
  green: Colors.successLight,
};

const categoryIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  GST: 'receipt-outline',
  TDS: 'card-outline',
  MCA: 'business-outline',
  EPFO: 'people-outline',
  default: 'document-outline',
};

export const DeadlineCard: React.FC<DeadlineCardProps> = ({
  title,
  dueDate,
  urgency,
  daysRemaining,
  category,
  onPress,
}) => {
  const color = urgencyColors[urgency];
  const bg = urgencyBg[urgency];
  const icon = categoryIcons[category] || categoryIcons.default;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.topRow}>
        <View style={[styles.categoryBadge, { backgroundColor: bg }]}>
          <Ionicons name={icon} size={12} color={color} />
          <Text style={[styles.categoryText, { color }]}>{category}</Text>
        </View>
        <View style={[styles.urgencyDot, { backgroundColor: color }]} />
      </View>

      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      <Text style={styles.dueDate}>{dueDate}</Text>

      <View style={styles.countdownRow}>
        <Ionicons name="time-outline" size={14} color={color} />
        <Text style={[styles.countdown, { color }]}>
          {daysRemaining === 0 ? 'Due today' :
           daysRemaining === 1 ? '1 day left' :
           `${daysRemaining} days left`}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 180,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginRight: Spacing.sm,
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.medium,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
  },
  urgencyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
    lineHeight: 20,
  },
  dueDate: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  countdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  countdown: {
    fontSize: 13,
    fontWeight: '600',
  },
});
