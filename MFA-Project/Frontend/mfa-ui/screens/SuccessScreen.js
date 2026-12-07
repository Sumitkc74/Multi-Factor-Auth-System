import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthShell, colors, PrimaryButton } from '../components/ui';

export default function SuccessScreen({ navigation }) {
  return (
    <AuthShell
      eyebrow="Verified"
      title="You are signed in"
      subtitle="Password and Duo SMS verification both passed. This session completed multi-factor authentication."
    >
      <View style={styles.successBadge} accessible accessibilityLabel="Authentication successful">
        <Text style={styles.check}>✓</Text>
      </View>
      <View style={styles.summary}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Password</Text>
          <Text style={styles.summaryValue}>Verified</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Duo SMS passcode</Text>
          <Text style={styles.summaryValue}>Verified</Text>
        </View>
      </View>
      <PrimaryButton title="Sign out" onPress={() => navigation.replace('Login')} />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  successBadge: {
    alignSelf: 'center',
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.successBg,
    borderWidth: 2,
    borderColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  check: { fontSize: 38, fontWeight: '800', color: colors.teal, lineHeight: 44 },
  summary: {
    backgroundColor: '#f7f9fc',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  summaryLabel: { fontSize: 14, color: colors.muted, fontWeight: '600' },
  summaryValue: { fontSize: 14, color: colors.teal, fontWeight: '800' },
  divider: { height: 1, backgroundColor: colors.border },
});
