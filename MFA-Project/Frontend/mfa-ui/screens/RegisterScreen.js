import React, { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '../constants';
import { AuthShell, ErrorBanner, Field, PrimaryButton, SwitchPrompt } from '../components/ui';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username.trim() || !password || !phone.trim()) {
      setError('Please complete every field to create your account.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await axios.post(`${BASE_URL}/register`, {
        username: username.trim(),
        password,
        phone: phone.trim(),
      });
      navigation.navigate('Login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      step={1}
      eyebrow="Create account"
      title="Start with your account"
      subtitle="Register once, then confirm every sign-in with a Duo SMS passcode."
      footer={<SwitchPrompt prompt="Already have an account?" action="Sign in" onPress={() => navigation.navigate('Login')} />}
    >
      <ErrorBanner message={error} />
      <Field
        label="Username"
        placeholder="Choose a username"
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
        placeholder="Create a password"
        value={password}
        onChangeText={setPassword}
        secure
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        hint="Stored only as a bcrypt hash on the server."
      />
      <Field
        label="Phone number"
        placeholder="+1 123 456 7890"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
        returnKeyType="done"
        onSubmitEditing={handleRegister}
        hint="Include the country code. Duo sends your passcode here."
      />
      <PrimaryButton title="Create account" onPress={handleRegister} loading={loading} />
    </AuthShell>
  );
}
