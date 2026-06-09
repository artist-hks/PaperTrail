/**
 * PaperTrail AI — Profile & Settings Screen
 * 
 * User avatar, GST/PAN details, connected portals with toggles,
 * subscription badge with shimmer, and settings.
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../../constants/colors';
import { useAppStore } from '../../store/useAppStore';

const ShimmerBadge: React.FC<{ label: string }> = ({ label }) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: false,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  const shimmerLeft = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-100%', '200%'],
  });

  return (
    <View style={styles.shimmerBadge}>
      <Animated.View
        style={[
          styles.shimmerOverlay,
          { left: shimmerLeft },
        ]}
      />
      <Ionicons name="diamond" size={14} color="#F59E0B" />
      <Text style={styles.shimmerText}>{label}</Text>
    </View>
  );
};

interface SettingsRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  destructive?: boolean;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  value,
  onPress,
  rightElement,
  destructive = false,
}) => (
  <TouchableOpacity
    style={styles.settingsRow}
    onPress={onPress}
    activeOpacity={0.6}
    disabled={!onPress && !rightElement}
  >
    <View style={[styles.settingsIcon, destructive && { backgroundColor: Colors.errorLight }]}>
      <Ionicons name={icon} size={18} color={destructive ? Colors.error : Colors.accent} />
    </View>
    <View style={styles.settingsContent}>
      <Text style={[styles.settingsLabel, destructive && { color: Colors.error }]}>{label}</Text>
      {value && <Text style={styles.settingsValue}>{value}</Text>}
    </View>
    {rightElement || (
      <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
    )}
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const router = useRouter();
  const { user, togglePortal, logout } = useAppStore();

  const maskPAN = (pan: string) => {
    if (pan.length < 4) return pan;
    return pan.slice(0, 4) + '****' + pan.slice(-2);
  };

  const handleLogout = () => {
    logout();
    router.replace('/auth');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user.avatarInitials}</Text>
            </View>
            {user.planActive && <ShimmerBadge label="Pro Plan — Active" />}
          </View>

          <Text style={styles.profileName}>{user.name}</Text>
          <Text style={styles.profileEmail}>{user.email}</Text>

          <View style={styles.profileDetails}>
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>GST Number</Text>
              <Text style={styles.detailValue}>{user.gstNumber}</Text>
            </View>
            <View style={styles.detailDivider} />
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>PAN Number</Text>
              <Text style={styles.detailValue}>{maskPAN(user.panNumber)}</Text>
            </View>
          </View>

          <View style={styles.docCountRow}>
            <Ionicons name="document-text-outline" size={18} color={Colors.textSecondary} />
            <Text style={styles.docCountText}>{user.documentCount} Documents</Text>
          </View>
        </View>

        {/* Connected Portals */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Connected Portals</Text>
          <View style={styles.sectionCard}>
            <SettingsRow
              icon="receipt-outline"
              label="GSTN Portal"
              rightElement={
                <Switch
                  value={user.connectedPortals.gstn}
                  onValueChange={() => togglePortal('gstn')}
                  trackColor={{ false: Colors.backgroundTertiary, true: Colors.success + '40' }}
                  thumbColor={user.connectedPortals.gstn ? Colors.success : Colors.background}
                />
              }
            />
            <SettingsRow
              icon="business-outline"
              label="MCA21"
              rightElement={
                <Switch
                  value={user.connectedPortals.mca21}
                  onValueChange={() => togglePortal('mca21')}
                  trackColor={{ false: Colors.backgroundTertiary, true: Colors.success + '40' }}
                  thumbColor={user.connectedPortals.mca21 ? Colors.success : Colors.background}
                />
              }
            />
            <SettingsRow
              icon="people-outline"
              label="EPFO"
              rightElement={
                <Switch
                  value={user.connectedPortals.epfo}
                  onValueChange={() => togglePortal('epfo')}
                  trackColor={{ false: Colors.backgroundTertiary, true: Colors.success + '40' }}
                  thumbColor={user.connectedPortals.epfo ? Colors.success : Colors.background}
                />
              }
            />
          </View>
        </View>

        {/* Settings */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.sectionCard}>
            <SettingsRow
              icon="notifications-outline"
              label="Notifications"
              value={user.notificationsEnabled ? 'Enabled' : 'Disabled'}
              onPress={() => {}}
            />
            <SettingsRow
              icon="lock-closed-outline"
              label="Privacy & Security"
              onPress={() => {}}
            />
            <SettingsRow
              icon="help-circle-outline"
              label="Help & Support"
              onPress={() => {}}
            />
            <SettingsRow
              icon="information-circle-outline"
              label="About PaperTrail"
              value="v1.0.0"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Subscription */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <View style={styles.sectionCard}>
            <SettingsRow
              icon="card-outline"
              label="Manage Subscription"
              value="Pro Plan — ₹2,499/mo"
              onPress={() => {}}
            />
            <SettingsRow
              icon="receipt-outline"
              label="Billing History"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Danger zone */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionCard}>
            <SettingsRow
              icon="log-out-outline"
              label="Log Out"
              onPress={handleLogout}
              destructive
            />
          </View>
        </View>

        <Text style={styles.versionText}>PaperTrail AI v1.0.0 &middot; Built for Bharat</Text>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  profileCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.medium,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textInverse,
    letterSpacing: -0.5,
  },
  shimmerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(245, 158, 11, 0.08)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    overflow: 'hidden',
    position: 'relative',
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    width: '40%',
    height: '100%',
    backgroundColor: 'rgba(245, 158, 11, 0.06)',
  },
  shimmerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#92400E',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  profileEmail: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.md,
  },
  profileDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  detailDivider: {
    width: 0.5,
    height: 32,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.md,
  },
  docCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  docCountText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sectionContainer: {
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  settingsIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 4,
  },
  settingsContent: {
    flex: 1,
  },
  settingsLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  settingsValue: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  versionText: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
});
