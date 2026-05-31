import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  COMPANION_STARTER_MESSAGE,
  getCompanionResponse,
} from '@/constants/humanos-personality';
import {
  HumanOSColors,
  HumanOSGlass,
  HumanOSSpacing,
  HumanOSTypography,
} from '@/constants/humanos-theme';

type Message = {
  id: string;
  role: 'companion' | 'user';
  text: string;
};

export default function CompanionScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'starter', role: 'companion', text: COMPANION_STARTER_MESSAGE },
  ]);
  const [draft, setDraft] = useState('');
  const [responseIndex, setResponseIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const canSend = draft.trim().length > 0;

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const companionMessage: Message = {
      id: `companion-${Date.now()}`,
      role: 'companion',
      text: getCompanionResponse(responseIndex),
    };

    setMessages((previous) => [...previous, userMessage, companionMessage]);
    setResponseIndex((previous) => previous + 1);
    setDraft('');

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View pointerEvents="none" style={styles.ambientGlowTop} />
      <View pointerEvents="none" style={styles.ambientGlowMid} />
      <View pointerEvents="none" style={styles.ambientGlowBottom} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View style={styles.presencePill}>
            <View style={styles.presenceDot} />
            <Text style={styles.presenceText}>Present mode</Text>
          </View>
          <Text style={styles.kicker}>Companion</Text>
          <Text style={styles.pageTitle}>A thoughtful presence for intentional living.</Text>
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.threadScroll}
          contentContainerStyle={styles.threadContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((message, index) => {
            const isCompanion = message.role === 'companion';
            const showCompanionHeader =
              isCompanion && (index === 0 || messages[index - 1]?.role === 'user');

            return (
              <View
                key={message.id}
                style={[
                  styles.bubble,
                  isCompanion ? styles.companionBubble : styles.userBubble,
                ]}
              >
                {isCompanion && showCompanionHeader && (
                  <View style={styles.bubbleHeader}>
                    <View style={styles.dot} />
                    <Text style={styles.bubbleSpeaker}>HumanOS</Text>
                  </View>
                )}
                {!isCompanion && <Text style={styles.userLabel}>You</Text>}
                <Text style={isCompanion ? styles.companionText : styles.userText}>
                  {message.text}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.inputDock}>
          <Text style={styles.inputLabel}>Take a breath, then write</Text>
          <View style={styles.inputRow}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Share what feels present..."
              placeholderTextColor={HumanOSColors.placeholder}
              style={styles.input}
              multiline
              textAlignVertical="top"
              returnKeyType="default"
            />
            <TouchableOpacity
              activeOpacity={0.88}
              style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!canSend}
            >
              <View style={styles.sendIconDot} />
            </TouchableOpacity>
          </View>
          <Text style={styles.inputHint}>
            Your words stay in a private space for mindful reflection.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: HumanOSColors.background,
  },
  keyboardView: {
    flex: 1,
  },
  ambientGlowTop: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: HumanOSColors.glowMoonlight,
    opacity: 0.2,
    top: -120,
    right: -80,
  },
  ambientGlowMid: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: HumanOSColors.glowTwilight,
    opacity: 0.1,
    top: 200,
    left: -50,
  },
  ambientGlowBottom: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: HumanOSColors.glowIndigo,
    opacity: 0.12,
    bottom: 100,
    right: -60,
  },
  header: {
    paddingHorizontal: HumanOSSpacing.screenHorizontal,
    paddingTop: 28,
    paddingBottom: 24,
  },
  presencePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: HumanOSColors.chipBackground,
    borderColor: HumanOSColors.chipBorder,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 20,
  },
  presenceDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: HumanOSColors.accentSoft,
  },
  presenceText: {
    color: HumanOSColors.chipText,
    fontSize: HumanOSTypography.label,
    letterSpacing: 0.3,
    fontWeight: '500',
  },
  kicker: {
    color: HumanOSColors.textMuted,
    fontSize: HumanOSTypography.kicker,
    letterSpacing: 0.4,
    marginBottom: 12,
  },
  pageTitle: {
    color: HumanOSColors.textPrimary,
    fontSize: HumanOSTypography.pageTitle,
    fontWeight: '700',
    letterSpacing: -1,
    lineHeight: 46,
  },
  threadScroll: {
    flex: 1,
  },
  threadContent: {
    paddingHorizontal: HumanOSSpacing.screenHorizontal,
    paddingTop: 12,
    paddingBottom: 28,
    gap: HumanOSSpacing.bubbleGap,
  },
  bubble: {
    borderRadius: 26,
    paddingHorizontal: 22,
    paddingVertical: 20,
    borderWidth: 1,
    shadowColor: HumanOSColors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 5,
  },
  companionBubble: {
    backgroundColor: HumanOSColors.companionBubble,
    borderColor: HumanOSColors.companionBubbleBorder,
    marginRight: 20,
  },
  userBubble: {
    backgroundColor: HumanOSColors.userBubble,
    borderColor: HumanOSColors.userBubbleBorder,
    marginLeft: 28,
  },
  bubbleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: HumanOSColors.accent,
  },
  bubbleSpeaker: {
    color: HumanOSColors.textMuted,
    fontSize: HumanOSTypography.label,
    letterSpacing: 0.3,
    fontWeight: '500',
  },
  companionText: {
    color: HumanOSColors.textPrimary,
    fontSize: HumanOSTypography.bubble,
    lineHeight: 30,
    letterSpacing: -0.2,
    fontWeight: '500',
  },
  userLabel: {
    color: HumanOSColors.textMuted,
    fontSize: HumanOSTypography.label,
    letterSpacing: 0.25,
    marginBottom: 10,
  },
  userText: {
    color: HumanOSColors.textSecondary,
    fontSize: HumanOSTypography.body,
    lineHeight: 28,
  },
  inputDock: {
    marginHorizontal: HumanOSSpacing.screenHorizontal - 4,
    marginBottom: 108,
    ...HumanOSGlass.dock,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 18,
  },
  inputLabel: {
    color: HumanOSColors.textMuted,
    fontSize: HumanOSTypography.label,
    letterSpacing: 0.3,
    marginBottom: 14,
    marginLeft: 2,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
  },
  input: {
    flex: 1,
    minHeight: 108,
    maxHeight: 160,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: HumanOSColors.inputBorder,
    backgroundColor: HumanOSColors.inputBackground,
    color: HumanOSColors.textPrimary,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: HumanOSTypography.body,
    lineHeight: 26,
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: HumanOSColors.buttonPrimaryBorder,
    backgroundColor: HumanOSColors.buttonPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    shadowColor: HumanOSColors.accentGlow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 3,
  },
  sendButtonDisabled: {
    borderColor: HumanOSColors.glassBorder,
    backgroundColor: HumanOSColors.accentMuted,
    shadowOpacity: 0,
    elevation: 0,
  },
  sendIconDot: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: HumanOSColors.buttonPrimaryText,
  },
  inputHint: {
    marginTop: 14,
    marginLeft: 2,
    color: HumanOSColors.textSoft,
    fontSize: HumanOSTypography.label,
    lineHeight: 20,
  },
});



