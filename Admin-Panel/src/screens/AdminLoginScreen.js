import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ADMIN_CREDENTIALS } from '../api/mockData';

const COLORS = {
  primary: '#4E8D9C',
  primaryDark: '#3d7d8a',
  background: '#EEF2F5',
  white: '#ffffff',
  textDark: '#1e293b',
  textGray: '#64748b',
  border: '#e2e8f0',
  danger: '#ef4444',
};

const pressed = (extra = {}) => ({ pressed: isPressed }) => [
  extra,
  isPressed && { opacity: 0.78, transform: [{ scale: 0.97 }] },
];

const AdminLoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const validatePassword = (val) =>
    val.length >= 8 && /[A-Z]/.test(val) && /[a-z]/.test(val) && /[0-9]/.test(val);

  const handleLogin = async () => {
    let valid = true;
    if (!validateEmail(email)) { setEmailError('Please enter a valid email address'); valid = false; }
    else setEmailError('');
    if (!validatePassword(password)) { setPasswordError('Min 8 chars with uppercase, lowercase & number'); valid = false; }
    else setPasswordError('');
    if (!valid) return;

    setLoading(true);
    if (email.trim().toLowerCase() === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      await AsyncStorage.setItem('adminToken', 'seekho-admin-token-2025');
      setLoading(false);
      navigation.replace('AdminPanel');
    } else {
      setLoading(false);
      Alert.alert('Login Failed', 'Email or password incorrect');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoLetter}>S</Text>
          </View>
          <Text style={styles.brandName}>Seekho</Text>
          <Text style={styles.panelLabel}>Admin Panel</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.welcomeTitle}>Welcome back.</Text>
          <Text style={styles.welcomeSub}>Sign in to your admin account</Text>

          {/* Email */}
          <Text style={styles.label}>Email address</Text>
          <View style={[styles.inputRow, emailError ? styles.inputRowError : null]}>
            <Feather name="mail" size={18} color={COLORS.textGray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter email address"
              placeholderTextColor="#94a3b8"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
          {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

          {/* Password */}
          <Text style={[styles.label, { marginTop: 14 }]}>Password</Text>
          <View style={[styles.inputRow, passwordError ? styles.inputRowError : null]}>
            <Feather name="lock" size={18} color={COLORS.textGray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter password"
              placeholderTextColor="#94a3b8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <Pressable onPress={() => setShowPassword(!showPassword)} style={pressed(styles.eyeBtn)}>
              <Feather name={showPassword ? 'eye' : 'eye-off'} size={18} color={COLORS.textGray} />
            </Pressable>
          </View>
          {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

          {/* Forgot Password */}
          <Pressable
            style={pressed(styles.forgotRow)}
            onPress={() => Alert.alert('Password Reset', 'Contact your system administrator to reset your password.')}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </Pressable>

          {/* Sign In Button */}
          <Pressable
            style={({ pressed: isPressed }) => [
              styles.signInBtn,
              loading && styles.signInBtnDisabled,
              isPressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
            ]}
            onPress={handleLogin}
            disabled={loading}>
            {loading
              ? <ActivityIndicator color="#fff" size="small" />
              : <Text style={styles.signInBtnText}>Sign In</Text>}
          </Pressable>

          <Text style={styles.authNote}>Authorized administrators only.</Text>
        </View>

        {/* Back */}
        <Pressable style={pressed(styles.backRow)} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={16} color="rgba(255,255,255,0.85)" />
          <Text style={styles.backText}>Back to Student Login</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AdminLoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary },
  scrollContent: { flexGrow: 1, paddingBottom: 32 },
  header: { alignItems: 'center', paddingTop: 60, paddingBottom: 36 },
  logoCircle: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)',
  },
  logoLetter: { fontSize: 30, fontWeight: 'bold', color: '#ffffff' },
  brandName: { fontSize: 26, fontWeight: 'bold', color: '#ffffff', letterSpacing: 1 },
  panelLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4, letterSpacing: 0.5 },
  card: {
    backgroundColor: COLORS.white, marginHorizontal: 20, borderRadius: 20, padding: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.12, shadowRadius: 16, elevation: 8,
  },
  welcomeTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 4 },
  welcomeSub: { fontSize: 14, color: COLORS.textGray, marginBottom: 24 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textDark, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.background,
    borderWidth: 1.5, borderColor: COLORS.border, borderRadius: 10, paddingHorizontal: 12, height: 48,
  },
  inputRowError: { borderColor: COLORS.danger },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 15, color: COLORS.textDark, paddingVertical: 0 },
  eyeBtn: { padding: 4 },
  errorText: { fontSize: 12, color: COLORS.danger, marginTop: 4 },
  forgotRow: { alignSelf: 'flex-end', marginTop: 10, marginBottom: 20 },
  forgotText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  signInBtn: {
    backgroundColor: COLORS.primary, borderRadius: 10, height: 50,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.primaryDark, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 4,
  },
  signInBtnDisabled: { opacity: 0.7 },
  signInBtnText: { fontSize: 16, fontWeight: 'bold', color: '#ffffff', letterSpacing: 0.5 },
  authNote: { textAlign: 'center', fontSize: 12, color: COLORS.textGray, marginTop: 16 },
  backRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  backText: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginLeft: 6 },
});
