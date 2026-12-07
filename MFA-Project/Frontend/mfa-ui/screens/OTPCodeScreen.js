import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BASE_URL } from '../constants';
import { AuthShell, colors, ErrorBanner, PrimaryButton } from '../components/ui';

const CODE_LENGTH = 6;

export default function OTPCodeScreen({ route, navigation }) {
  const username = route?.params?.username;
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const handleChange = (value) => {
    setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH));
    if (error) setError('');
  };

  const handleVerifyCode = async () => {
    if (code.length < CODE_LENGTH) {
      setError('Enter the full passcode from your text message.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ code }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 200) {
        navigation.replace('SuccessScreen');
      } else {
        setError(data.error || 'That passcode was not accepted. Try again.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      step={3}
      eyebrow="Second factor"
      title="Check your messages"
      subtitle={username
        ? `We sent a Duo SMS passcode for ${username}. Enter it to finish signing in.`
        : 'Enter the Duo SMS passcode to finish signing in.'}
    >
      <ErrorBanner message={error} />
      <Text style={styles.label}>SMS passcode</Text>
      <Pressable
        onPress={() => inputRef.current?.focus()}
        accessibilityRole="button"
        accessibilityLabel="Enter SMS passcode"
        style={styles.codeRow}
      >
        {Array.from({ length: CODE_LENGTH }).map((_, index) => {
          const filled = index < code.length;
          const active = focused && index === Math.min(code.length, CODE_LENGTH - 1);
          return (
            <View
              key={index}
              style={[styles.codeBox, filled && styles.codeBoxFilled, active && styles.codeBoxActive, error && styles.codeBoxError]}
            >
              <Text style={styles.codeDigit}>{code[index] || ''}</Text>
            </View>
          );
        })}
      </Pressable>
      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={handleChange}
        keyboardType="number-pad"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        maxLength={CODE_LENGTH}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={handleVerifyCode}
        returnKeyType="done"
        accessibilityLabel="SMS passcode"
        style={styles.hiddenInput}
      />
      <PrimaryButton
        title="Verify and sign in"
        onPress={handleVerifyCode}
        loading={loading}
        disabled={code.length < CODE_LENGTH}
      />
      <Pressable
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        hitSlop={8}
        style={styles.backBtn}
      >
        <Text style={styles.backText}>Back to sign in</Text>
      </Pressable>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 13.5, fontWeight: '700', color: colors.ink, marginBottom: 9 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  codeBox: {
    flex: 1,
    aspectRatio: 0.82,
    maxWidth: 54,
    marginHorizontal: 3,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#fbfcfe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  codeBoxFilled: { borderColor: colors.navy, backgroundColor: '#fff' },
  codeBoxActive: { borderColor: colors.blue },
  codeBoxError: { borderColor: colors.error },
  codeDigit: { fontSize: 24, fontWeight: '800', color: colors.navy },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    height: 1,
    width: 1,
  },
  backBtn: { alignSelf: 'center', marginTop: 18, paddingVertical: 6 },
  backText: { fontSize: 14, fontWeight: '700', color: colors.blue },
});
