/**
 * PaperTrail AI — Audit Trail Screen
 * 
 * Vertical timeline of document changes with hash fingerprints,
 * blockchain anchoring verification, and tamper detection.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Modal,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../constants/colors';
import { PrimaryButton } from '../components/Buttons';
import { useAppStore, AuditEntry } from '../store/useAppStore';
import { auditAPI } from '../utils/api';

const actionConfig: Record<string, { icon: keyof typeof Ionicons.glyphMap; color: string; label: string }> = {
  uploaded: { icon: 'cloud-upload', color: Colors.accentBlue, label: 'Uploaded' },
  edited: { icon: 'create', color: Colors.warning, label: 'Edited' },
  exported: { icon: 'open', color: Colors.success, label: 'Exported' },
  verified: { icon: 'shield-checkmark', color: '#22C55E', label: 'Verified' },
};

const VerifyModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  entry: AuditEntry | null;
}> = ({ visible, onClose, entry }) => {
  const checkAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (visible && entry) {
      Animated.sequence([
        Animated.delay(400),
        Animated.parallel([
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 5,
            tension: 60,
            useNativeDriver: true,
          }),
          Animated.timing(checkAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    } else {
      checkAnim.setValue(0);
      scaleAnim.setValue(0.5);
    }
  }, [visible, entry]);

  if (!entry) return null;

  const isVerified = entry.blockchainAnchored && !entry.tampered;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Checkmark / Warning animation */}
          <Animated.View
            style={[
              styles.verifyIconContainer,
              {
                backgroundColor: isVerified ? Colors.successLight : Colors.errorLight,
                transform: [{ scale: scaleAnim }],
                opacity: checkAnim,
              },
            ]}
          >
            <Ionicons
              name={isVerified ? 'checkmark-circle' : 'warning'}
              size={56}
              color={isVerified ? Colors.success : Colors.error}
            />
          </Animated.View>

          <Text style={styles.modalTitle}>
            {isVerified ? 'Integrity Verified' : 'Integrity Compromised'}
          </Text>

          <Text style={styles.modalSubtitle}>
            {isVerified
              ? 'This document has not been tampered with since anchoring.'
              : 'Warning: This document was modified after blockchain anchoring.'}
          </Text>

          {/* Hash */}
          <View style={styles.hashContainer}>
            <Text style={styles.hashLabel}>Document Hash</Text>
            <Text style={styles.hashValue}>{entry.hash}</Text>
          </View>

          {/* Blockchain info */}
          {entry.blockchainAnchored && (
            <View style={styles.blockchainInfo}>
              <View style={styles.blockchainRow}>
                <Text style={styles.blockchainLabel}>Network</Text>
                <Text style={styles.blockchainValue}>Ethereum</Text>
              </View>
              <View style={styles.blockchainRow}>
                <Text style={styles.blockchainLabel}>Block</Text>
                <Text style={styles.blockchainValue}>#{entry.blockNumber}</Text>
              </View>
              <View style={styles.blockchainRow}>
                <Text style={styles.blockchainLabel}>Status</Text>
                <View style={styles.blockchainStatus}>
                  <View
                    style={[
                      styles.statusDotLg,
                      { backgroundColor: isVerified ? Colors.success : Colors.error },
                    ]}
                  />
                  <Text
                    style={[
                      styles.blockchainValue,
                      { color: isVerified ? Colors.success : Colors.error },
                    ]}
                  >
                    {isVerified ? 'Anchored & Verified' : 'Tampered'}
                  </Text>
                </View>
              </View>
            </View>
          )}

          <PrimaryButton label="Close" onPress={onClose} fullWidth />
        </View>
      </View>
    </Modal>
  );
};

const TimelineNode: React.FC<{
  entry: AuditEntry;
  isLast: boolean;
  onVerify: () => void;
}> = ({ entry, isLast, onVerify }) => {
  const config = actionConfig[entry.action];
  const isTampered = entry.tampered;

  return (
    <View style={styles.timelineItem}>
      {/* Timeline line & dot */}
      <View style={styles.timelineLine}>
        <View
          style={[
            styles.timelineDot,
            {
              backgroundColor: isTampered ? Colors.error : config.color,
              borderColor: isTampered ? Colors.errorLight : config.color + '30',
            },
          ]}
        >
          <Ionicons
            name={isTampered ? 'warning' : config.icon}
            size={14}
            color={Colors.textInverse}
          />
        </View>
        {!isLast && <View style={styles.timelineConnector} />}
      </View>

      {/* Content */}
      <View style={[styles.timelineContent, isTampered && styles.timelineContentTampered]}>
        <View style={styles.timelineHeader}>
          <Text style={[styles.actionLabel, isTampered && { color: Colors.error }]}>
            {isTampered ? '⚠ Modified after anchoring' : config.label}
          </Text>
          <Text style={styles.timestamp}>{entry.timestamp}</Text>
        </View>

        <Text style={styles.docName}>{entry.documentName}</Text>
        <Text style={styles.userName}>by {entry.user}</Text>

        {/* Hash fingerprint */}
        <View style={styles.hashRow}>
          <Ionicons name="finger-print" size={14} color={Colors.textTertiary} />
          <Text style={styles.hashSmall}>
            {entry.hash.substring(0, 16)}...
          </Text>
        </View>

        {/* Blockchain anchor badge */}
        {entry.blockchainAnchored && (
          <TouchableOpacity style={styles.anchorBadge} onPress={onVerify} activeOpacity={0.7}>
            <Ionicons
              name={isTampered ? 'warning' : 'link'}
              size={12}
              color={isTampered ? Colors.error : Colors.success}
            />
            <Text style={[styles.anchorText, isTampered && { color: Colors.error }]}>
              {isTampered
                ? 'Integrity compromised — Verify'
                : `Block #${entry.blockNumber}`}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default function AuditScreen() {
  const router = useRouter();
  const { auditEntries } = useAppStore();
  const [verifyModalVisible, setVerifyModalVisible] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);

  const handleVerify = (entry: AuditEntry) => {
    setSelectedEntry(entry);
    setVerifyModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Nav header */}
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Audit Trail</Text>
        <TouchableOpacity style={styles.verifyAllButton}>
          <Ionicons name="shield-checkmark-outline" size={20} color={Colors.accent} />
        </TouchableOpacity>
      </View>

      {/* Info banner */}
      <View style={styles.infoBanner}>
        <Ionicons name="lock-closed" size={16} color={Colors.accentBlue} />
        <Text style={styles.infoBannerText}>
          Every document change is cryptographically hashed and anchored on Ethereum for tamper-proof verification.
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {auditEntries.map((entry, index) => (
          <TimelineNode
            key={entry.id}
            entry={entry}
            isLast={index === auditEntries.length - 1}
            onVerify={() => handleVerify(entry)}
          />
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Verify Integrity Modal */}
      <VerifyModal
        visible={verifyModalVisible}
        onClose={() => setVerifyModalVisible(false)}
        entry={selectedEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  navHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  verifyAllButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.accentMuted,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    padding: Spacing.md,
    backgroundColor: 'rgba(10, 132, 255, 0.06)',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: 'rgba(10, 132, 255, 0.12)',
  },
  infoBannerText: {
    flex: 1,
    fontSize: 13,
    color: '#1E3A5F',
    lineHeight: 18,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  timelineLine: {
    width: 40,
    alignItems: 'center',
  },
  timelineDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    zIndex: 1,
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.backgroundTertiary,
    marginTop: -2,
  },
  timelineContent: {
    flex: 1,
    marginLeft: Spacing.sm,
    paddingBottom: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  timelineContentTampered: {
    backgroundColor: Colors.errorLight,
    padding: Spacing.sm + 4,
    borderRadius: Radius.md,
    marginTop: -4,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  timestamp: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  docName: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  userName: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  hashRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  hashSmall: {
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: Colors.textTertiary,
  },
  anchorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    backgroundColor: Colors.successLight,
  },
  anchorText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.success,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    ...Shadows.large,
  },
  verifyIconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  hashContainer: {
    width: '100%',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  hashLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  hashValue: {
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  blockchainInfo: {
    width: '100%',
    marginBottom: Spacing.lg,
    gap: 8,
  },
  blockchainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  blockchainLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  blockchainValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  blockchainStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDotLg: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

// Import Platform for font
import { Platform } from 'react-native';
