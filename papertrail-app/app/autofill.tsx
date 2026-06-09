/**
 * PaperTrail AI — Smart Form Autofill Screen
 * 
 * Government form list with fill status, pre-populated fields
 * with blue underlines, amber highlights for manual input,
 * progress bar, and GSTN export.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../constants/colors';
import { PrimaryButton, OutlineButton } from '../components/Buttons';
import { useAppStore, GovernmentForm, FormField } from '../store/useAppStore';

const statusConfig = {
  complete: { label: 'Complete', color: Colors.success, bg: Colors.successLight },
  partial: { label: 'Partial', color: Colors.warning, bg: Colors.warningLight },
  not_started: { label: 'Not Started', color: Colors.textTertiary, bg: Colors.backgroundSecondary },
};

const FormListItem: React.FC<{
  form: GovernmentForm;
  onPress: () => void;
}> = ({ form, onPress }) => {
  const config = statusConfig[form.status];

  return (
    <TouchableOpacity style={styles.formItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.formItemLeft}>
        <View style={[styles.formIcon, { backgroundColor: Colors.accentMuted }]}>
          <Ionicons name="document-text" size={20} color={Colors.accent} />
        </View>
        <View style={styles.formInfo}>
          <Text style={styles.formName}>{form.name}</Text>
          <Text style={styles.formDate}>Last filled: {form.lastFilled}</Text>
        </View>
      </View>
      <View style={styles.formItemRight}>
        <View style={[styles.statusIndicator, { backgroundColor: config.bg }]}>
          <View style={[styles.statusDot, { backgroundColor: config.color }]} />
          <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
      </View>
    </TouchableOpacity>
  );
};

const FormFieldRow: React.FC<{
  field: FormField;
  onEdit: (value: string) => void;
}> = ({ field, onEdit }) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(field.value);
  const isEmpty = field.source === 'empty';
  const isAI = field.source === 'ai';

  return (
    <View style={[styles.fieldRow, isEmpty && styles.fieldRowEmpty]}>
      <View style={styles.fieldLabelRow}>
        <Text style={styles.fieldLabel}>{field.label}</Text>
        {field.required && <Text style={styles.requiredStar}>*</Text>}
        {isAI && (
          <View style={styles.aiTag}>
            <Ionicons name="sparkles" size={10} color={Colors.accentBlue} />
            <Text style={styles.aiTagText}>AI</Text>
          </View>
        )}
      </View>

      {editing ? (
        <TextInput
          style={styles.fieldInput}
          value={editValue}
          onChangeText={setEditValue}
          onBlur={() => {
            setEditing(false);
            onEdit(editValue);
          }}
          autoFocus
          selectionColor={Colors.accent}
        />
      ) : (
        <TouchableOpacity
          style={styles.fieldValueContainer}
          onPress={() => setEditing(true)}
          activeOpacity={0.7}
        >
          {field.value ? (
            <Text style={[
              styles.fieldValue,
              isAI && styles.fieldValueAI,
            ]}>
              {field.value}
            </Text>
          ) : (
            <Text style={styles.fieldPlaceholder}>Enter value...</Text>
          )}
          <Ionicons name="pencil-outline" size={14} color={Colors.textTertiary} />
        </TouchableOpacity>
      )}

      {isAI && <View style={styles.aiUnderline} />}
    </View>
  );
};

export default function AutofillScreen() {
  const router = useRouter();
  const { governmentForms, updateFormField } = useAppStore();
  const [selectedForm, setSelectedForm] = useState<GovernmentForm | null>(null);

  const handleFieldEdit = (formId: string, fieldKey: string, value: string) => {
    updateFormField(formId, fieldKey, value);
  };

  if (selectedForm) {
    const filledCount = selectedForm.fields.filter((f) => f.value).length;
    const totalCount = selectedForm.fields.length;
    const progress = Math.round((filledCount / totalCount) * 100);

    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

        {/* Nav header */}
        <View style={styles.navHeader}>
          <TouchableOpacity onPress={() => setSelectedForm(null)} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>{selectedForm.name}</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressLabel}>Form {progress}% complete</Text>
            <Text style={styles.progressCount}>{filledCount}/{totalCount} fields</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.formContent}
          showsVerticalScrollIndicator={false}
        >
          {selectedForm.fields.map((field) => (
            <FormFieldRow
              key={field.key}
              field={field}
              onEdit={(value) => handleFieldEdit(selectedForm.id, field.key, value)}
            />
          ))}

          <View style={styles.formActions}>
            <PrimaryButton
              label="Export to GSTN"
              onPress={() => setSelectedForm(null)}
              fullWidth
              icon={<Ionicons name="open-outline" size={18} color={Colors.textInverse} />}
            />
            <OutlineButton
              label="Save Draft"
              onPress={() => setSelectedForm(null)}
              fullWidth
            />
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Nav header */}
      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Smart Autofill</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info banner */}
        <View style={styles.infoBanner}>
          <Ionicons name="sparkles" size={18} color={Colors.accentBlue} />
          <Text style={styles.infoBannerText}>
            Fields are pre-filled from your uploaded documents using AI. Verify and edit before submitting.
          </Text>
        </View>

        {/* Form list */}
        <View style={styles.formListCard}>
          {governmentForms.map((form) => (
            <FormListItem
              key={form.id}
              form={form}
              onPress={() => setSelectedForm(form)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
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
  formContent: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    backgroundColor: 'rgba(10, 132, 255, 0.06)',
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(10, 132, 255, 0.12)',
  },
  infoBannerText: {
    flex: 1,
    fontSize: 14,
    color: '#1E3A5F',
    lineHeight: 20,
  },
  formListCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  formItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  formItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  formIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 4,
  },
  formInfo: {
    flex: 1,
  },
  formName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  formDate: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  formItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  progressSection: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  progressCount: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.backgroundTertiary,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },
  fieldRow: {
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  fieldRowEmpty: {
    backgroundColor: Colors.warningBg,
    marginHorizontal: -Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  requiredStar: {
    fontSize: 12,
    color: Colors.error,
    fontWeight: '600',
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: 'rgba(10, 132, 255, 0.08)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 4,
  },
  aiTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.accentBlue,
  },
  fieldValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fieldValue: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textPrimary,
    flex: 1,
  },
  fieldValueAI: {
    color: Colors.accent,
  },
  fieldPlaceholder: {
    fontSize: 16,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    flex: 1,
  },
  fieldInput: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.accent,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.accent,
    paddingVertical: 4,
  },
  aiUnderline: {
    height: 1.5,
    backgroundColor: Colors.accentBlue,
    opacity: 0.3,
    marginTop: 6,
    borderRadius: 1,
  },
  formActions: {
    gap: Spacing.sm,
    marginTop: Spacing.xl,
  },
});
