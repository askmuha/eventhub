import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { useApp } from '@/context/AppContext';

const CODE_LENGTH = 4;

export default function VerifyScreen() {
  const router = useRouter();
  const { login } = useApp();
  const [code, setCode] = useState(['', '', '', '']);
  const [countdown, setCountdown] = useState(59);
  const [canResend, setCanResend] = useState(false);
  const inputs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text.replace(/[^0-9]/g, '').slice(-1);
    setCode(newCode);
    if (text && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    login('', '');
    router.replace('/(tabs)');
  };

  const handleResend = () => {
    if (!canResend) return;
    setCountdown(59);
    setCanResend(false);
    setCode(['', '', '', '']);
    inputs.current[0]?.focus();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color={Colors.text} />
      </TouchableOpacity>

      <View style={styles.iconBox}>
        <Ionicons name="shield-checkmark" size={48} color={Colors.primary} />
      </View>

      <Text style={styles.title}>Verification Code</Text>
      <Text style={styles.subtitle}>
        We have sent a verification code to your email address. Please enter it below.
      </Text>

      <View style={styles.codeRow}>
        {code.map((digit, i) => (
          <TextInput
            key={i}
            ref={(el) => { inputs.current[i] = el; }}
            style={[styles.codeInput, digit ? styles.codeInputFilled : null]}
            value={digit}
            onChangeText={(t) => handleChange(t, i)}
            onKeyPress={(e) => handleKeyPress(e, i)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
            selectionColor={Colors.primary}
          />
        ))}
      </View>

      <TouchableOpacity
        style={[styles.continueBtn, code.some((d) => !d) && styles.continueBtnDisabled]}
        onPress={handleContinue}
        disabled={code.some((d) => !d)}
      >
        <Text style={styles.continueBtnText}>CONTINUE</Text>
      </TouchableOpacity>

      <View style={styles.resendRow}>
        <Text style={styles.resendLabel}>Didn't receive code? </Text>
        {canResend ? (
          <TouchableOpacity onPress={handleResend}>
            <Text style={styles.resendLink}>Re-send code</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.countdown}>
            Re-send in 0:{countdown.toString().padStart(2, '0')}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, paddingTop: 56 },
  backBtn: { marginBottom: 32 },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: { fontSize: 28, fontWeight: '800', color: Colors.text, marginBottom: 12 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22, marginBottom: 36 },
  codeRow: { flexDirection: 'row', gap: 14, justifyContent: 'center', marginBottom: 36 },
  codeInput: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    backgroundColor: Colors.surface,
  },
  codeInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  continueBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  continueBtnDisabled: { opacity: 0.5 },
  continueBtnText: { color: '#fff', fontWeight: '700', fontSize: 16, letterSpacing: 1 },
  resendRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  resendLabel: { fontSize: 14, color: Colors.textSecondary },
  resendLink: { fontSize: 14, color: Colors.primary, fontWeight: '700' },
  countdown: { fontSize: 14, color: Colors.primary, fontWeight: '600' },
});
