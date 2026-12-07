import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export const colors = {
  navy: '#14213d',
  ink: '#1c2733',
  muted: '#5d6b7a',
  faint: '#8a97a5',
  blue: '#3454e0',
  blueDark: '#2743b8',
  teal: '#0e9f8a',
  bg: '#eef1f6',
  card: '#ffffff',
  border: '#d7dee8',
  errorBg: '#fdecec',
  error: '#b42318',
  successBg: '#e6f6f1',
};

export function BrandMark({ size = 56 }) {
  return (
    <View
      accessible
      accessibilityLabel="Multi-factor authentication"
      style={[styles.brandMark, { width: size, height: size, borderRadius: size * 0.28 }]}
    >
      <View style={styles.shield}>
        <View style={styles.shieldDot} />
        <View style={styles.shieldBar} />
      </View>
    </View>
  );
}

const STEPS = ['Account', 'Password', 'Verify'];

export function StepIndicator({ current }) {
  return (
    <View style={styles.steps} accessibilityLabel={`Step ${current} of 3: ${STEPS[current - 1]}`}>
      {STEPS.map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <React.Fragment key={label}>
            {index > 0 && <View style={[styles.stepLine, done || active ? styles.stepLineOn : null]} />}
            <View style={styles.stepItem}>
              <View style={[styles.stepDot, active && styles.stepDotActive, done && styles.stepDotDone]}>
                <Text style={[styles.stepDotText, (active || done) && styles.stepDotTextOn]}>
                  {done ? '✓' : step}
                </Text>
              </View>
              <Text style={[styles.stepLabel, active && styles.stepLabelActive]}>{label}</Text>
            </View>
          </React.Fragment>
        );
      })}
    </View>
  );
}

export function AuthShell({ step, eyebrow, title, subtitle, children, footer }) {
  return (
    <KeyboardAvoidingView
      style={styles.shell}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <BrandMark />
          <Text style={styles.wordmark}>SecureSign</Text>
          <Text style={styles.tagline}>Multi-factor authentication</Text>
        </View>

        <View style={styles.card}>
          {step ? <StepIndicator current={step} /> : null}
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          {children}
        </View>

        {footer}
        <Text style={styles.footnote}>Protected by Duo Security SMS verification</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Field({
  label,
  hint,
  secure,
  error,
  style,
  ...inputProps
}) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, focused && styles.inputFocused, error && styles.inputError]}>
        <TextInput
          {...inputProps}
          style={[styles.input, style]}
          secureTextEntry={secure && !visible}
          placeholderTextColor={colors.faint}
          onFocus={(e) => { setFocused(true); inputProps.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); inputProps.onBlur?.(e); }}
          accessibilityLabel={label}
        />
        {secure ? (
          <Pressable
            onPress={() => setVisible((v) => !v)}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            hitSlop={8}
            style={styles.showBtn}
          >
            <Text style={styles.showText}>{visible ? 'Hide' : 'Show'}</Text>
          </Pressable>
        ) : null}
      </View>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <View style={styles.errorBanner} accessibilityRole="alert">
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export function PrimaryButton({ title, onPress, loading, disabled }) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled, busy: !!loading }}
      style={({ pressed }) => [
        styles.primaryBtn,
        pressed && !isDisabled && styles.primaryBtnPressed,
        isDisabled && styles.primaryBtnDisabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.primaryBtnText}>{title}</Text>
      )}
    </Pressable>
  );
}

export function SwitchPrompt({ prompt, action, onPress }) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchPrompt}>{prompt} </Text>
      <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8}>
        <Text style={styles.switchAction}>{action}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: colors.bg },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 36,
  },
  hero: { alignItems: 'center', marginBottom: 22 },
  brandMark: {
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.navy,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  shield: {
    width: 24,
    height: 28,
    borderWidth: 2.5,
    borderColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.teal, marginBottom: 3 },
  shieldBar: { width: 3, height: 8, borderRadius: 2, backgroundColor: '#fff' },
  wordmark: { marginTop: 12, fontSize: 24, fontWeight: '800', color: colors.navy, letterSpacing: 0.2 },
  tagline: { marginTop: 2, fontSize: 13, color: colors.muted },
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 24,
    paddingVertical: 26,
    shadowColor: '#14213d',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  steps: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 22 },
  stepItem: { alignItems: 'center', width: 56 },
  stepDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: { backgroundColor: colors.blue, borderColor: colors.blue },
  stepDotDone: { backgroundColor: colors.teal, borderColor: colors.teal },
  stepDotText: { fontSize: 13, fontWeight: '700', color: colors.faint },
  stepDotTextOn: { color: '#fff' },
  stepLabel: { marginTop: 5, fontSize: 11, color: colors.faint, fontWeight: '600' },
  stepLabelActive: { color: colors.navy },
  stepLine: { flex: 1, height: 2, backgroundColor: colors.border, marginTop: 14, borderRadius: 1 },
  stepLineOn: { backgroundColor: colors.teal },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.teal,
    marginBottom: 6,
  },
  title: { fontSize: 25, fontWeight: '800', color: colors.navy, lineHeight: 31 },
  subtitle: { marginTop: 7, marginBottom: 20, fontSize: 14.5, lineHeight: 21, color: colors.muted },
  fieldWrap: { marginBottom: 15 },
  label: { fontSize: 13.5, fontWeight: '700', color: colors.ink, marginBottom: 7 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#fbfcfe',
    paddingHorizontal: 14,
    minHeight: 52,
  },
  inputFocused: { borderColor: colors.blue, backgroundColor: '#fff' },
  inputError: { borderColor: colors.error },
  input: { flex: 1, fontSize: 16, color: colors.ink, paddingVertical: 13, outlineStyle: 'none' },
  showBtn: { paddingLeft: 10, paddingVertical: 6 },
  showText: { fontSize: 13, fontWeight: '700', color: colors.blue },
  hint: { marginTop: 6, fontSize: 12.5, color: colors.faint, lineHeight: 17 },
  errorBanner: {
    backgroundColor: colors.errorBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 16,
  },
  errorText: { color: colors.error, fontSize: 13.5, fontWeight: '600', lineHeight: 19 },
  primaryBtn: {
    backgroundColor: colors.blue,
    borderRadius: 12,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    shadowColor: colors.blue,
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  primaryBtnPressed: { backgroundColor: colors.blueDark },
  primaryBtnDisabled: { opacity: 0.55, shadowOpacity: 0 },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    flexWrap: 'wrap',
  },
  switchPrompt: { fontSize: 14, color: colors.muted },
  switchAction: { fontSize: 14, fontWeight: '800', color: colors.blue },
  footnote: { marginTop: 20, fontSize: 12, color: colors.faint, textAlign: 'center' },
});
