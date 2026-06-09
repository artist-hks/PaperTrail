/**
 * PaperTrail AI — Auth Screen (Login / Signup)
 * 
 * Clean centered layout with animated floating labels,
 * toggle tab switcher, Google OAuth, and forgot password.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Shadows } from '../constants/colors';
import { PrimaryButton, OutlineButton } from '../components/Buttons';
import { useAppStore } from '../store/useAppStore';
import { authAPI } from '../utils/api';

interface FloatingInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  label,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(labelAnim, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelTop = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [18, 6],
  });

  const labelSize = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [16, 12],
  });

  const labelColor = labelAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.textTertiary, Colors.textSecondary],
  });

  return (
    <View
      style={[
        styles.inputContainer,
        isFocused && styles.inputContainerFocused,
      ]}
    >
      <Animated.Text
        style={[
          styles.floatingLabel,
          {
            top: labelTop,
            fontSize: labelSize,
            color: labelColor,
          },
        ]}
      >
        {label}
      </Animated.Text>
      <TextInput
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        selectionColor={Colors.accent}
      />
    </View>
  );
};

export default function AuthScreen() {
  const router = useRouter();
  const { authMode, setAuthMode, setAuthenticated } = useAppStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const tabIndicatorLeft = useRef(new Animated.Value(authMode === 'login' ? 0 : 1)).current;

  const switchMode = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    Animated.spring(tabIndicatorLeft, {
      toValue: mode === 'login' ? 0 : 1,
      friction: 8,
      tension: 60,
      useNativeDriver: false,
    }).start();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (authMode === 'login') {
        await authAPI.login(email, password);
      } else {
        await authAPI.signup(name, email, password);
      }
      setAuthenticated(true);
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    try {
      await authAPI.loginWithGoogle();
      setAuthenticated(true);
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Google auth error:', error);
    } finally {
      setLoading(false);
    }
  };

  const indicatorLeft = tabIndicatorLeft.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '50%'],
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logoIcon}>
            <Ionicons name="document-text" size={28} color={Colors.accent} />
          </View>
          <Text style={styles.logoText}>PaperTrail</Text>
          <Text style={styles.tagline}>Your compliance. On autopilot.</Text>
        </View>

        {/* Tab switcher */}
        <View style={styles.tabContainer}>
          <Animated.View
            style={[
              styles.tabIndicator,
              { left: indicatorLeft },
            ]}
          />
          <TouchableOpacity
            style={styles.tab}
            onPress={() => switchMode('login')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                authMode === 'login' && styles.tabTextActive,
              ]}
            >
              Log In
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => switchMode('signup')}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                authMode === 'signup' && styles.tabTextActive,
              ]}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {authMode === 'signup' && (
            <FloatingInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              autoCapitalize="sentences"
            />
          )}
          <FloatingInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <FloatingInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {authMode === 'login' && (
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          )}

          <PrimaryButton
            label={authMode === 'login' ? 'Log In' : 'Create Account'}
            onPress={handleSubmit}
            loading={loading}
            fullWidth
          />

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Auth */}
          <OutlineButton
            label="Continue with Google"
            onPress={handleGoogleAuth}
            fullWidth
            icon={
              <Ionicons name="logo-google" size={18} color={Colors.textPrimary} />
            }
          />
        </View>

        {/* Terms */}
        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
          <Text style={styles.termsLink}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: 80,
    paddingBottom: 40,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoIcon: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: Colors.accentMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    padding: 4,
    marginBottom: Spacing.xl,
    position: 'relative',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    zIndex: 1,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    top: 4,
    width: '50%',
    height: '100%',
    backgroundColor: Colors.background,
    borderRadius: Radius.sm + 2,
    ...Shadows.small,
  },
  form: {
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  inputContainer: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radius.md,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    height: 60,
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  inputContainerFocused: {
    borderColor: Colors.accent,
    backgroundColor: Colors.background,
  },
  floatingLabel: {
    position: 'absolute',
    left: 16,
    fontWeight: '400',
  },
  textInput: {
    fontSize: 16,
    color: Colors.textPrimary,
    paddingTop: 14,
    height: 44,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 4,
  },
  forgotText: {
    fontSize: 14,
    color: Colors.accentBlue,
    fontWeight: '500',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: Colors.border,
  },
  dividerText: {
    fontSize: 13,
    color: Colors.textTertiary,
    marginHorizontal: Spacing.md,
  },
  terms: {
    fontSize: 13,
    color: Colors.textTertiary,
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: {
    color: Colors.accentBlue,
    fontWeight: '500',
  },
});
