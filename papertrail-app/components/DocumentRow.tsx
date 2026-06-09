/**
 * PaperTrail AI — DocumentRow Component
 * 
 * Clean row for document lists. Shows file type icon,
 * document name, upload date, and status badge.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBadge } from './StatusBadge';
import { Colors, Radius, Spacing } from '../constants/colors';

interface DocumentRowProps {
  name: string;
  date: string;
  status: 'processed' | 'pending' | 'flagged';
  type?: 'pdf' | 'jpg' | 'png' | 'invoice' | 'form';
  size?: string;
  onPress?: () => void;
}

const typeConfig: Record<string, { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
  pdf: { icon: 'document-text', color: '#EF4444' },
  jpg: { icon: 'image', color: '#8B5CF6' },
  png: { icon: 'image', color: '#06B6D4' },
  invoice: { icon: 'receipt', color: '#F59E0B' },
  form: { icon: 'clipboard', color: '#0A2540' },
};

export const DocumentRow: React.FC<DocumentRowProps> = ({
  name,
  date,
  status,
  type = 'pdf',
  size,
  onPress,
}) => {
  const config = typeConfig[type] || typeConfig.pdf;

  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <View style={[styles.iconContainer, { backgroundColor: config.color + '12' }]}>
        <Ionicons name={config.icon} size={20} color={config.color} />
      </View>

      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.date}>{date}</Text>
          {size && (
            <>
              <View style={styles.metaDot} />
              <Text style={styles.date}>{size}</Text>
            </>
          )}
        </View>
      </View>

      <View style={styles.rightSection}>
        <StatusBadge status={status} />
        <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.cardBackground,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 4,
  },
  content: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  date: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textTertiary,
    marginHorizontal: 6,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
