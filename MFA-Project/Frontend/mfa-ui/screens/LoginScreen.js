import React, { useState } from 'react';
import { BASE_URL } from '../constants';
import { AuthShell, ErrorBanner, Field, PrimaryButton, SwitchPrompt } from '../components/ui';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      setError('Enter both your username and password.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status !== 200) {
        setError(data.error || 'Sign-in failed. Check your details and try again.');
        return;
      }
      if (data.otp_required === false) {
        navigation.replace('SuccessScreen');
        return;
      }
      const smsResponse = await fetch(`${BASE_URL}/send-sms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });
      const smsData = await smsResponse.json().catch(() => ({}));
      if (smsResponse.status === 200) {
        navigation.navigate('OTPCodeScreen', { username: username.trim() });
      } else {
        setError(smsData.error || 'Could not send the SMS passcode.');
      }
    } catch (err) {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      step={2}
      eyebrow="Welcome back"
      title="Sign in securely"
      subtitle="Enter your password first. We will text a one-time passcode to finish."
      footer={<SwitchPrompt prompt="New here?" action="Create an account" onPress={() => navigation.navigate('Register')} />}
    >
      <ErrorBanner message={error} />
      <Field
        label="Username"
        placeholder="Your username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
      />
      <Field
        label="Password"
        placeholder="Your password"
        value={password}
        onChangeText={setPassword}
        secure
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={handleLogin}
      />
      <PrimaryButton title="Continue to verification" onPress={handleLogin} loading={loading} />
    </AuthShell>
  );
}
