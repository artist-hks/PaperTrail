/**
 * PaperTrail AI — Collaboration Workspace Screen
 * 
 * CA ↔ Client split view with document threads,
 * iMessage-style comment bubbles, and action chips.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Shadows, Spacing } from '../constants/colors';
import { useAppStore, CollaborationThread, ThreadMessage } from '../store/useAppStore';

type Tab = 'sent' | 'received';

const statusLabels: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: 'Pending', color: Colors.warning, bg: Colors.warningLight },
  approved: { label: 'Approved', color: Colors.success, bg: Colors.successLight },
  changes_requested: { label: 'Changes Requested', color: Colors.error, bg: Colors.errorLight },
  signed_off: { label: 'Signed Off', color: Colors.accentBlue, bg: 'rgba(10,132,255,0.08)' },
};

const ThreadRow: React.FC<{
  thread: CollaborationThread;
  onPress: () => void;
}> = ({ thread, onPress }) => {
  const status = statusLabels[thread.status];

  return (
    <TouchableOpacity style={styles.threadRow} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.threadIcon}>
        <Ionicons name="document-text" size={20} color={Colors.accent} />
      </View>
      <View style={styles.threadContent}>
        <View style={styles.threadHeader}>
          <Text style={[styles.threadName, thread.unread && styles.threadNameUnread]}>
            {thread.documentName}
          </Text>
          {thread.unread && <View style={styles.unreadDot} />}
        </View>
        <View style={styles.threadMeta}>
          <Text style={styles.threadTime}>{thread.lastActivity}</Text>
          <View style={styles.metaDot} />
          <View style={[styles.threadBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.threadBadgeText, { color: status.color }]}>{status.label}</Text>
          </View>
        </View>
      </View>
      <View style={styles.messageCount}>
        <Text style={styles.messageCountText}>{thread.messageCount}</Text>
      </View>
    </TouchableOpacity>
  );
};

const MessageBubble: React.FC<{ message: ThreadMessage }> = ({ message }) => {
  const isClient = message.sender === 'client';

  return (
    <View
      style={[
        styles.bubbleContainer,
        isClient ? styles.bubbleRight : styles.bubbleLeft,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isClient ? styles.bubbleClient : styles.bubbleCA,
        ]}
      >
        <Text style={[styles.bubbleText, isClient && styles.bubbleTextClient]}>
          {message.text}
        </Text>
      </View>
      <Text style={[styles.bubbleTime, isClient && styles.bubbleTimeRight]}>
        {message.timestamp}
      </Text>
    </View>
  );
};

export default function CollaborationScreen() {
  const router = useRouter();
  const { threads, addThreadMessage, updateThreadStatus } = useAppStore();
  const [activeTab, setActiveTab] = useState<Tab>('sent');
  const [selectedThread, setSelectedThread] = useState<CollaborationThread | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const filteredThreads = threads.filter((t) =>
    activeTab === 'sent' ? t.direction === 'sent' : t.direction === 'received'
  );

  useEffect(() => {
    if (selectedThread) {
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [selectedThread]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedThread) return;

    const message: ThreadMessage = {
      id: Date.now().toString(),
      sender: 'client',
      text: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    addThreadMessage(selectedThread.id, message);
    setNewMessage('');

    // Update local state
    const updatedThread = threads.find((t) => t.id === selectedThread.id);
    if (updatedThread) setSelectedThread({ ...updatedThread, messages: [...updatedThread.messages, message] });

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  // Thread detail view
  if (selectedThread) {
    const status = statusLabels[selectedThread.status];

    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

        {/* Thread header */}
        <View style={styles.threadDetailHeader}>
          <TouchableOpacity onPress={() => setSelectedThread(null)} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <View style={styles.threadDetailInfo}>
            <Text style={styles.threadDetailName}>{selectedThread.documentName}</Text>
            <View style={[styles.threadBadge, { backgroundColor: status.bg }]}>
              <Text style={[styles.threadBadgeText, { color: status.color }]}>{status.label}</Text>
            </View>
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Document preview */}
        <View style={styles.docPreview}>
          <Ionicons name="document-text-outline" size={24} color={Colors.accent} />
          <Text style={styles.docPreviewText}>{selectedThread.documentName}</Text>
          <TouchableOpacity>
            <Text style={styles.docPreviewAction}>View</Text>
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {selectedThread.messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
        </ScrollView>

        {/* Action chips */}
        <View style={styles.actionChips}>
          <TouchableOpacity
            style={[styles.chip, styles.chipApprove]}
            onPress={() => updateThreadStatus(selectedThread.id, 'approved')}
          >
            <Ionicons name="checkmark" size={14} color={Colors.success} />
            <Text style={[styles.chipText, { color: Colors.success }]}>Approve</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.chip, styles.chipChanges]}
            onPress={() => updateThreadStatus(selectedThread.id, 'changes_requested')}
          >
            <Ionicons name="pencil" size={14} color={Colors.warning} />
            <Text style={[styles.chipText, { color: Colors.warning }]}>Request Changes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.chip, styles.chipSignOff]}
            onPress={() => updateThreadStatus(selectedThread.id, 'signed_off')}
          >
            <Ionicons name="ribbon" size={14} color={Colors.accentBlue} />
            <Text style={[styles.chipText, { color: Colors.accentBlue }]}>Sign Off</Text>
          </TouchableOpacity>
        </View>

        {/* Message input */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.messageInput}
            value={newMessage}
            onChangeText={setNewMessage}
            placeholder="Add Comment..."
            placeholderTextColor={Colors.textTertiary}
            multiline
            selectionColor={Colors.accent}
          />
          <TouchableOpacity
            style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
            onPress={handleSendMessage}
            disabled={!newMessage.trim()}
          >
            <Ionicons
              name="send"
              size={18}
              color={newMessage.trim() ? Colors.textInverse : Colors.textTertiary}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  // Thread list view
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      <View style={styles.navHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>CA Workspace</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tab switcher */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'sent' && styles.tabButtonActive]}
          onPress={() => setActiveTab('sent')}
        >
          <Text style={[styles.tabText, activeTab === 'sent' && styles.tabTextActive]}>
            My Documents
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'received' && styles.tabButtonActive]}
          onPress={() => setActiveTab('received')}
        >
          <Text style={[styles.tabText, activeTab === 'received' && styles.tabTextActive]}>
            From CA
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.threadList}>
          {filteredThreads.length > 0 ? (
            filteredThreads.map((thread) => (
              <ThreadRow
                key={thread.id}
                thread={thread}
                onPress={() => setSelectedThread(thread)}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="chatbubbles-outline" size={48} color={Colors.textTertiary} />
              <Text style={styles.emptyTitle}>No threads yet</Text>
              <Text style={styles.emptySubtitle}>
                {activeTab === 'sent'
                  ? 'Share a document with your CA to start collaborating'
                  : 'Your CA hasn\'t shared any documents yet'}
              </Text>
            </View>
          )}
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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radius.sm,
  },
  tabButtonActive: {
    backgroundColor: Colors.accentMuted,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.accent,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  threadList: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    backgroundColor: Colors.cardBackground,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: Colors.border,
    ...Shadows.small,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  threadIcon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 4,
  },
  threadContent: {
    flex: 1,
  },
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  threadName: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  threadNameUnread: {
    fontWeight: '700',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accentBlue,
  },
  threadMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  threadTime: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textTertiary,
  },
  threadBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.pill,
  },
  threadBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  messageCount: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageCountText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.xxl,
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  threadDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  threadDetailInfo: {
    alignItems: 'center',
    gap: 4,
  },
  threadDetailName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  docPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
    backgroundColor: Colors.backgroundSecondary,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  docPreviewText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  docPreviewAction: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.accentBlue,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  bubbleContainer: {
    marginBottom: Spacing.md,
    maxWidth: '80%',
  },
  bubbleRight: {
    alignSelf: 'flex-end',
  },
  bubbleLeft: {
    alignSelf: 'flex-start',
  },
  bubble: {
    padding: Spacing.sm + 4,
    borderRadius: 18,
  },
  bubbleClient: {
    backgroundColor: Colors.accent,
    borderBottomRightRadius: 4,
  },
  bubbleCA: {
    backgroundColor: Colors.backgroundSecondary,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 21,
  },
  bubbleTextClient: {
    color: Colors.textInverse,
  },
  bubbleTime: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 4,
  },
  bubbleTimeRight: {
    textAlign: 'right',
  },
  actionChips: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: 8,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  chipApprove: {
    borderColor: Colors.success + '30',
    backgroundColor: Colors.successLight,
  },
  chipChanges: {
    borderColor: Colors.warning + '30',
    backgroundColor: Colors.warningLight,
  },
  chipSignOff: {
    borderColor: Colors.accentBlue + '30',
    backgroundColor: 'rgba(10,132,255,0.06)',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 4,
    paddingBottom: 34,
    backgroundColor: Colors.background,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
    gap: Spacing.sm,
  },
  messageInput: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: Colors.textPrimary,
    maxHeight: 100,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.backgroundTertiary,
  },
});
