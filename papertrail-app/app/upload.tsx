/**
 * PaperTrail AI — Document Upload & Intelligence Screen
 * 
 * Upload zone with drag-and-drop visual, AI processing animation,
 * staggered field extraction, anomaly detection, and export actions.
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../constants/colors';
import { AnomalyBanner } from '../components/AnomalyBanner';
import { PrimaryButton, OutlineButton } from '../components/Buttons';
import { useAppStore, ExtractedField } from '../store/useAppStore';
import { documentsAPI } from '../utils/api';

type UploadPhase = 'idle' | 'uploading' | 'processing' | 'complete';

const supportedFormats = [
  { label: 'PDF', color: '#EF4444' },
  { label: 'JPG', color: '#8B5CF6' },
  { label: 'PNG', color: '#06B6D4' },
];

const ExtractedFieldRow: React.FC<{
  field: ExtractedField;
  index: number;
  onEdit: (key: string, value: string) => void;
}> = ({ field, index, onEdit }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(field.value);

  useEffect(() => {
    const delay = index * 200;
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 50,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.fieldRow,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <Text style={styles.fieldKey}>{field.key}</Text>
      <View style={styles.fieldValueContainer}>
        {editing ? (
          <TextInput
            style={styles.fieldInput}
            value={editValue}
            onChangeText={setEditValue}
            onBlur={() => {
              setEditing(false);
              onEdit(field.key, editValue);
            }}
            autoFocus
            selectionColor={Colors.accent}
          />
        ) : (
          <TouchableOpacity
            style={styles.fieldValueRow}
            onPress={() => field.editable && setEditing(true)}
            activeOpacity={field.editable ? 0.6 : 1}
          >
            <Text style={styles.fieldValue}>{field.value}</Text>
            {field.editable && (
              <Ionicons name="pencil" size={12} color={Colors.textTertiary} />
            )}
          </TouchableOpacity>
        )}
      </View>
      {/* Confidence indicator */}
      <View style={styles.confidenceBar}>
        <View
          style={[
            styles.confidenceFill,
            {
              width: `${field.confidence * 100}%`,
              backgroundColor:
                field.confidence >= 0.95 ? Colors.success :
                field.confidence >= 0.9 ? Colors.warning : Colors.error,
            },
          ]}
        />
      </View>
    </Animated.View>
  );
};

export default function UploadScreen() {
  const router = useRouter();
  const { setUploadStatus, setExtractedFields } = useAppStore();
  const [phase, setPhase] = useState<UploadPhase>('idle');
  const [fields, setFields] = useState<ExtractedField[]>([]);
  const [anomalies, setAnomalies] = useState<string[]>([]);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (phase === 'processing') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [phase]);

  const handleUpload = async () => {
    setPhase('uploading');
    setUploadStatus('uploading');

    // Simulate upload
    await new Promise((r) => setTimeout(r, 1500));
    setPhase('processing');
    setUploadStatus('processing');

    // Simulate AI extraction
    const extractedFields = await documentsAPI.extractFields('mock-doc');
    const anomalyResult = await documentsAPI.checkAnomalies('mock-doc');

    setFields(extractedFields);
    setAnomalies(anomalyResult.anomalies);
    setExtractedFields(extractedFields);
    setPhase('complete');
  };

  const handleFieldEdit = (key: string, value: string) => {
    setFields((prev) =>
      prev.map((f) => (f.key === key ? { ...f, value } : f))
    );
  };

  const handleSave = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Navigation header */}
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Upload Document</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {phase === 'idle' && (
          <>
            {/* Upload zone */}
            <TouchableOpacity
              style={styles.uploadZone}
              onPress={handleUpload}
              activeOpacity={0.8}
            >
              <View style={styles.uploadIcon}>
                <Ionicons name="cloud-upload-outline" size={48} color={Colors.accent} />
              </View>
              <Text style={styles.uploadTitle}>Tap to upload</Text>
              <Text style={styles.uploadSubtitle}>
                or drag and drop your document here
              </Text>
              <View style={styles.formatRow}>
                {supportedFormats.map((fmt) => (
                  <View key={fmt.label} style={[styles.formatBadge, { backgroundColor: fmt.color + '12' }]}>
                    <Text style={[styles.formatText, { color: fmt.color }]}>{fmt.label}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>

            <Text style={styles.hint}>
              Supported: Invoices, PAN cards, GST certificates, bank statements, and any government form.
            </Text>
          </>
        )}

        {phase === 'uploading' && (
          <View style={styles.processingContainer}>
            <Ionicons name="document-outline" size={48} color={Colors.accent} />
            <Text style={styles.processingTitle}>Uploading document...</Text>
            <View style={styles.progressBar}>
              <Animated.View style={[styles.progressFill, { width: '60%' }]} />
            </View>
          </View>
        )}

        {phase === 'processing' && (
          <View style={styles.processingContainer}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <View style={styles.aiIcon}>
                <Ionicons name="eye-outline" size={36} color={Colors.textInverse} />
              </View>
            </Animated.View>
            <Text style={styles.processingTitle}>Reading your document...</Text>
            <Text style={styles.processingSubtitle}>
              AI is extracting fields and validating data
            </Text>
          </View>
        )}

        {phase === 'complete' && (
          <>
            {/* Anomaly banner */}
            {anomalies.map((anomaly, index) => (
              <AnomalyBanner
                key={index}
                message={anomaly}
                severity="warning"
                onAction={() => {}}
                actionLabel="Review"
              />
            ))}

            {/* Success indicator */}
            <View style={styles.successBanner}>
              <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
              <Text style={styles.successText}>
                {fields.length} fields extracted successfully
              </Text>
            </View>

            {/* Extracted fields */}
            <View style={styles.fieldsContainer}>
              <Text style={styles.fieldsTitle}>Extracted Fields</Text>
              {fields.map((field, index) => (
                <ExtractedFieldRow
                  key={field.key}
                  field={field}
                  index={index}
                  onEdit={handleFieldEdit}
                />
              ))}
            </View>

            {/* Action buttons */}
            <View style={styles.actions}>
              <PrimaryButton
                label="Save to Profile"
                onPress={handleSave}
                fullWidth
                icon={<Ionicons name="bookmark-outline" size={18} color={Colors.textInverse} />}
              />
              <OutlineButton
                label="Export to Portal"
                onPress={() => {}}
                fullWidth
                icon={<Ionicons name="open-outline" size={18} color={Colors.accent} />}
              />
            </View>
          </>
        )}
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  uploadZone: {
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Radius.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.accentSoft,
    minHeight: 260,
  },
  uploadIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: Colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  uploadTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  formatRow: {
    flexDirection: 'row',
    gap: 8,
  },
  formatBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  formatText: {
    fontSize: 12,
    fontWeight: '600',
  },
  hint: {
    fontSize: 13,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 18,
  },
  processingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: Spacing.md,
  },
  aiIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  processingTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  processingSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  progressBar: {
    width: '60%',
    height: 4,
    backgroundColor: Colors.backgroundTertiary,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.successLight,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
  },
  successText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#166534',
  },
  fieldsContainer: {
    marginBottom: Spacing.lg,
  },
  fieldsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  fieldRow: {
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  fieldKey: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  fieldValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fieldValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textPrimary,
    flex: 1,
  },
  fieldInput: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.accent,
    flex: 1,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.accent,
    paddingVertical: 4,
  },
  confidenceBar: {
    height: 2,
    backgroundColor: Colors.backgroundTertiary,
    borderRadius: 1,
    marginTop: 8,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 1,
  },
  actions: {
    gap: Spacing.sm,
  },
});
