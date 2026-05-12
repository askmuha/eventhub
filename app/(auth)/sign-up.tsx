import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSignUp = () => {
    router.push('/verify');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>

        <View style={styles.logo}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoLetter}>e</Text>
          </View>
          <Text style={styles.logoText}>
            <Text style={{ color: Colors.primary }}>Event</Text>Hub
          </Text>
        </View>

        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Create your account to get started</Text>

        {[
          { label: 'Full Name', value: fullName, onChange: setFullName, icon: 'person-outline', placeholder: 'John Doe', secure: false, toggle: null },
          { label: 'Email', value: email, onChange: setEmail, icon: 'mail-outline', placeholder: 'example@gmail.com', secure: false, toggle: null, keyboard: 'email-address' as const },
          { label: 'Password', value: password, onChange: setPassword, icon: 'lock-closed-outline', placeholder: '••••••••', secure: !showPassword, toggle: () => setShowPassword(!showPassword), showIcon: showPassword },
          { label: 'Confirm Password', value: confirm, onChange: setConfirm, icon: 'lock-closed-outline', placeholder: '••••••••', secure: !showConfirm, toggle: () => setShowConfirm(!showConfirm), showIcon: showConfirm },
        ].map((f) => (
          <View key={f.label} style={styles.field}>
            <Text style={styles.label}>{f.label}</Text>
            <View style={styles.inputRow}>
              <Ionicons name={f.icon as any} size={20} color={Colors.textLight} />
              <TextInput
                style={styles.input}
                placeholder={f.placeholder}
                placeholderTextColor={Colors.textLight}
                value={f.value}
                onChangeText={f.onChange}
                secureTextEntry={f.secure}
                keyboardType={(f as any).keyboard ?? 'default'}
                autoCapitalize={f.label === 'Email' ? 'none' : 'words'}
              />
              {f.toggle && (
                <TouchableOpacity onPress={f.toggle}>
                  <Ionicons
                    name={f.showIcon ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={Colors.textLight}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.primaryBtn} onPress={handleSignUp}>
          <Text style={styles.primaryBtnText}>SIGN UP</Text>
        </TouchableOpacity>

        <View style={styles.orRow}>
          <View style={styles.orLine} />
          <Text style={styles.orText}>or sign up with</Text>
          <View style={styles.orLine} />
        </View>

        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-google" size={22} color="#DB4437" />
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-facebook" size={22} color="#4267B2" />
          <Text style={styles.socialBtnText}>Continue with Facebook</Text>
        </TouchableOpacity>

        <View style={styles.linkRow}>
          <Text style={styles.linkText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.replace('/sign-in')}>
            <Text style={styles.link}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 24, paddingTop: 56 },
  backBtn: { marginBottom: 12 },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10, alignSelf: 'center', marginBottom: 28 },
  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: { fontSize: 26, fontWeight: '900', color: '#fff' },
  logoText: { fontSize: 26, fontWeight: '800', color: Colors.text },
  title: { fontSize: 28, fontWeight: '800', color: Colors.text, marginBottom: 8 },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginBottom: 24, lineHeight: 22 },
  field: { marginBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 8 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    backgroundColor: Colors.surface,
  },
  input: { flex: 1, fontSize: 15, color: Colors.text },
  primaryBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryBtnText: { color: '#fff', fontWeight: '700', fontSize: 16, letterSpacing: 1 },
  orRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  orLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  orText: { fontSize: 13, color: Colors.textSecondary, marginHorizontal: 14 },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  socialBtnText: { fontSize: 15, fontWeight: '600', color: Colors.text },
  linkRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 16, marginBottom: 20 },
  linkText: { fontSize: 14, color: Colors.textSecondary },
  link: { fontSize: 14, color: Colors.primary, fontWeight: '700' },
});
