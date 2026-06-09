/**
 * PaperTrail AI — Home / Dashboard Screen
 * 
 * Main dashboard with greeting, compliance score ring,
 * upcoming deadline cards, recent documents, and quick actions.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../../constants/colors';
import { ComplianceRing } from '../../components/ComplianceRing';
import { DeadlineCard } from '../../components/DeadlineCard';
import { DocumentRow } from '../../components/DocumentRow';
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { useAppStore } from '../../store/useAppStore';

const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const quickActions = [
  { id: '1', label: 'Upload\nDocument', icon: 'cloud-upload-outline' as const, route: '/upload', color: '#0A2540' },
  { id: '2', label: 'Fill\nForm', icon: 'create-outline' as const, route: '/autofill', color: '#0A84FF' },
  { id: '3', label: 'Check\nCompliance', icon: 'shield-checkmark-outline' as const, route: '/(tabs)/compliance', color: '#22C55E' },
  { id: '4', label: 'Share\nwith CA', icon: 'people-outline' as const, route: '/collaboration', color: '#5E5CE6' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user, complianceScore, deadlines, documents } = useAppStore();

  const activeDeadlines = deadlines.filter((d) => !d.completed);
  const recentDocs = documents.slice(0, 5);
  const attentionCount = deadlines.filter((d) => d.urgency === 'red' || d.urgency === 'amber').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user.name.split(' ')[0]} ☀️</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationCount}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Compliance Score Card */}
        <TouchableOpacity
          style={styles.scoreCard}
          activeOpacity={0.8}
          onPress={() => router.push('/(tabs)/compliance')}
        >
          <View style={styles.scoreCardContent}>
            <ComplianceRing score={complianceScore} size={100} strokeWidth={8} showLabel={false} />
            <View style={styles.scoreInfo}>
              <Text style={styles.scoreTitle}>Compliance Score</Text>
              <Text style={styles.scoreSubtitle}>
                {attentionCount} {attentionCount === 1 ? 'item needs' : 'items need'} attention
              </Text>
              <View style={styles.scoreTags}>
                <View style={[styles.miniTag, { backgroundColor: Colors.successLight }]}>
                  <Text style={[styles.miniTagText, { color: Colors.success }]}>GST ✓</Text>
                </View>
                <View style={[styles.miniTag, { backgroundColor: Colors.warningLight }]}>
                  <Text style={[styles.miniTagText, { color: Colors.warning }]}>TDS !</Text>
                </View>
                <View style={[styles.miniTag, { backgroundColor: Colors.successLight }]}>
                  <Text style={[styles.miniTagText, { color: Colors.success }]}>MCA ✓</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* Upcoming Deadlines */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/compliance')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={activeDeadlines}
            renderItem={({ item }) => (
              <DeadlineCard
                title={item.title}
                dueDate={item.dueDate}
                urgency={item.urgency}
                daysRemaining={item.daysRemaining}
                category={item.category}
                onPress={() => router.push('/(tabs)/compliance')}
              />
            )}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.deadlineList}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionCard}
                onPress={() => router.push(action.route as any)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.quickActionIcon,
                    { backgroundColor: action.color + '0D' },
                  ]}
                >
                  <Ionicons name={action.icon} size={24} color={action.color} />
                </View>
                <Text style={styles.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Documents */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Documents</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/documents')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.documentsCard}>
            {recentDocs.map((doc) => (
              <DocumentRow
                key={doc.id}
                name={doc.name}
                date={doc.uploadDate}
                status={doc.status}
                type={doc.type}
                size={doc.size}
                onPress={() => router.push('/upload')}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton onPress={() => router.push('/upload')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.small,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationCount: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textInverse,
  },
  scoreCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    ...Shadows.medium,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  scoreCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  scoreInfo: {
    flex: 1,
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  scoreSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  scoreTags: {
    flexDirection: 'row',
    gap: 6,
  },
  miniTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  miniTagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm + 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.accentBlue,
    fontWeight: '500',
  },
  deadlineList: {
    paddingHorizontal: Spacing.lg,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm + 4,
  },
  quickActionCard: {
    width: '47%',
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm + 4,
  },
  quickActionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  documentsCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
});
