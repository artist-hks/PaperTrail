/**
 * PaperTrail AI — Compliance Calendar Screen
 * 
 * Custom-built month view calendar with color-coded deadline dots,
 * urgency-sorted deadline list, and detail bottom sheet.
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Shadows, Spacing } from '../../constants/colors';
import { BottomSheet } from '../../components/BottomSheet';
import { PrimaryButton, OutlineButton } from '../../components/Buttons';
import { useAppStore } from '../../store/useAppStore';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const urgencyColors = {
  red: Colors.error,
  amber: Colors.warning,
  green: Colors.success,
};

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  deadlines: typeof useAppStore extends () => infer S ? (S extends { deadlines: infer D } ? (D extends (infer E)[] ? E : never) : never) : never;
}

export default function ComplianceScreen() {
  const { deadlines, toggleDeadline } = useAppStore();
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDeadline, setSelectedDeadline] = useState<typeof deadlines[0] | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);

  const today = new Date();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    const days: CalendarDay[] = [];

    // Previous month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        date: daysInPrevMonth - i,
        isCurrentMonth: false,
        isToday: false,
        deadlines: [],
      });
    }

    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayDeadlines = deadlines.filter((dl) => dl.dueDate === dateStr);
      const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

      days.push({
        date: d,
        isCurrentMonth: true,
        isToday,
        deadlines: dayDeadlines as any,
      });
    }

    // Next month padding
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        date: i,
        isCurrentMonth: false,
        isToday: false,
        deadlines: [],
      });
    }

    return days;
  }, [currentMonth, currentYear, deadlines]);

  const sortedDeadlines = [...deadlines].sort((a, b) => {
    const urgencyOrder = { red: 0, amber: 1, green: 2 };
    return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
  });

  const navigateMonth = (direction: number) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;
    if (newMonth < 0) { newMonth = 11; newYear--; }
    if (newMonth > 11) { newMonth = 0; newYear++; }
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const openDeadlineDetail = (deadline: typeof deadlines[0]) => {
    setSelectedDeadline(deadline);
    setSheetVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Compliance</Text>
          <Text style={styles.headerSubtitle}>
            {deadlines.filter((d) => !d.completed).length} upcoming deadlines
          </Text>
        </View>

        {/* Calendar */}
        <View style={styles.calendarCard}>
          {/* Month navigation */}
          <View style={styles.monthNav}>
            <TouchableOpacity onPress={() => navigateMonth(-1)} style={styles.navButton}>
              <Ionicons name="chevron-back" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {MONTHS[currentMonth]} {currentYear}
            </Text>
            <TouchableOpacity onPress={() => navigateMonth(1)} style={styles.navButton}>
              <Ionicons name="chevron-forward" size={20} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          {/* Day headers */}
          <View style={styles.dayHeaders}>
            {DAYS.map((day) => (
              <Text key={day} style={styles.dayHeader}>{day}</Text>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayCell,
                  day.isToday && styles.todayCell,
                ]}
                activeOpacity={0.7}
                onPress={() => {
                  const dayDeadlines = day.deadlines as any[];
                  if (dayDeadlines && dayDeadlines.length > 0) {
                    openDeadlineDetail(dayDeadlines[0]);
                  }
                }}
              >
                <Text
                  style={[
                    styles.dayText,
                    !day.isCurrentMonth && styles.dayTextMuted,
                    day.isToday && styles.dayTextToday,
                  ]}
                >
                  {day.date}
                </Text>
                {/* Deadline dots */}
                <View style={styles.dotsRow}>
                  {(day.deadlines as any[])?.slice(0, 3).map((dl: any, i: number) => (
                    <View
                      key={i}
                      style={[
                        styles.deadlineDot,
                        { backgroundColor: urgencyColors[dl.urgency as keyof typeof urgencyColors] },
                      ]}
                    />
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Deadlines list */}
        <View style={styles.deadlinesSection}>
          <Text style={styles.deadlinesSectionTitle}>This Month</Text>
          {sortedDeadlines.map((deadline) => (
            <TouchableOpacity
              key={deadline.id}
              style={styles.deadlineRow}
              onPress={() => openDeadlineDetail(deadline)}
              activeOpacity={0.7}
            >
              <View style={[styles.deadlineIcon, { backgroundColor: urgencyColors[deadline.urgency] + '15' }]}>
                <Ionicons
                  name={
                    deadline.category === 'GST' ? 'receipt-outline' :
                    deadline.category === 'TDS' ? 'card-outline' :
                    deadline.category === 'MCA' ? 'business-outline' :
                    'people-outline'
                  }
                  size={18}
                  color={urgencyColors[deadline.urgency]}
                />
              </View>
              <View style={styles.deadlineContent}>
                <Text style={[styles.deadlineName, deadline.completed && styles.deadlineNameDone]}>
                  {deadline.title}
                </Text>
                <Text style={styles.deadlineDate}>
                  Due {deadline.dueDate} &middot; {deadline.daysRemaining}d left
                </Text>
              </View>
              <Switch
                value={deadline.completed}
                onValueChange={() => toggleDeadline(deadline.id)}
                trackColor={{ false: Colors.backgroundTertiary, true: Colors.success + '40' }}
                thumbColor={deadline.completed ? Colors.success : Colors.background}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Deadline Detail Bottom Sheet */}
      <BottomSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        title={selectedDeadline?.title || 'Deadline Details'}
      >
        {selectedDeadline && (
          <View style={styles.sheetContent}>
            <View style={[styles.sheetBadge, { backgroundColor: urgencyColors[selectedDeadline.urgency] + '15' }]}>
              <View style={[styles.sheetBadgeDot, { backgroundColor: urgencyColors[selectedDeadline.urgency] }]} />
              <Text style={[styles.sheetBadgeText, { color: urgencyColors[selectedDeadline.urgency] }]}>
                {selectedDeadline.urgency === 'red' ? 'Overdue / Urgent' :
                 selectedDeadline.urgency === 'amber' ? 'Due Soon' : 'Upcoming'}
              </Text>
            </View>

            <View style={styles.sheetField}>
              <Text style={styles.sheetFieldLabel}>Category</Text>
              <Text style={styles.sheetFieldValue}>{selectedDeadline.category}</Text>
            </View>

            <View style={styles.sheetField}>
              <Text style={styles.sheetFieldLabel}>Due Date</Text>
              <Text style={styles.sheetFieldValue}>{selectedDeadline.dueDate}</Text>
            </View>

            <View style={styles.sheetField}>
              <Text style={styles.sheetFieldLabel}>Description</Text>
              <Text style={styles.sheetFieldDesc}>{selectedDeadline.description}</Text>
            </View>

            <View style={[styles.sheetField, styles.penaltyField]}>
              <View style={styles.penaltyHeader}>
                <Ionicons name="warning" size={16} color={Colors.error} />
                <Text style={styles.penaltyTitle}>Penalty if Missed</Text>
              </View>
              <Text style={styles.penaltyText}>{selectedDeadline.penalty}</Text>
            </View>

            <View style={styles.sheetActions}>
              <PrimaryButton label="Set Reminder" onPress={() => setSheetVisible(false)} fullWidth />
              <OutlineButton label="View Document" onPress={() => setSheetVisible(false)} fullWidth />
            </View>
          </View>
        )}
      </BottomSheet>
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
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  calendarCard: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  navButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  dayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  todayCell: {
    backgroundColor: Colors.accentMuted,
    borderRadius: 12,
  },
  dayText: {
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '400',
  },
  dayTextMuted: {
    color: Colors.textTertiary,
    opacity: 0.5,
  },
  dayTextToday: {
    color: Colors.accent,
    fontWeight: '700',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 2,
    height: 6,
    marginTop: 2,
  },
  deadlineDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  deadlinesSection: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  deadlinesSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm + 4,
  },
  deadlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.sm,
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  deadlineIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 4,
  },
  deadlineContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  deadlineName: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  deadlineNameDone: {
    textDecorationLine: 'line-through',
    color: Colors.textTertiary,
  },
  deadlineDate: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  sheetContent: {
    gap: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  sheetBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    gap: 6,
  },
  sheetBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sheetBadgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sheetField: {
    gap: 4,
  },
  sheetFieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sheetFieldValue: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  sheetFieldDesc: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  penaltyField: {
    backgroundColor: Colors.errorLight,
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  penaltyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  penaltyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.error,
  },
  penaltyText: {
    fontSize: 14,
    color: '#991B1B',
    lineHeight: 20,
  },
  sheetActions: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
});
