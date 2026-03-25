import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/theme';
import { api, API_BASE_URL } from '../services/api';
import { setSession } from '../services/authStorage';
import GlassScreen from '../components/GlassScreen';

const socialProviders = [
  { name: 'Google', uri: 'https://ucarecdn.com/8f25a2ba-bdcf-4ff1-b596-088f330416ef/' },
  { name: 'LinkedIn', uri: 'https://ucarecdn.com/95eebb9c-85cf-4d12-942f-3c40d7044dc6/' },
  { name: 'GitHub', uri: 'https://ucarecdn.com/be5b0ffd-85e8-4639-83a6-5162dfa15a16/', darkIcon: true },
  { name: 'Facebook', uri: 'https://ucarecdn.com/6f56c0f1-c9c0-4d72-b44d-51a79ff38ea9/' },
  { name: 'Twitter', uri: 'https://ucarecdn.com/82d7ca0a-c380-44c4-ba24-658723e2ab07/' },
  { name: 'Apple', uri: 'https://ucarecdn.com/3277d952-8e21-4aad-a2b7-d484dad531fb/' },
];

function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  maxLength,
  returnKeyType,
  onSubmitEditing,
}) {
  return (
    <View style={styles.inputGroup}>
      <Ionicons name={icon} size={18} color="#ffe3a3" style={styles.inputIcon} />
      <TextInput
        style={styles.authInput}
        placeholder={placeholder}
        placeholderTextColor="rgba(224,232,244,0.72)"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        maxLength={maxLength}
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmitEditing}
      />
    </View>
  );
}

export default function AuthScreen({ navigation, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const flipAnim = useRef(new Animated.Value(initialMode === 'signup' ? 1 : 0)).current;

  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [allowEmergency, setAllowEmergency] = useState(true);
  const [email, setEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    setMode(initialMode);
    flipAnim.setValue(initialMode === 'signup' ? 1 : 0);
  }, [flipAnim, initialMode]);

  function toggleMode(nextMode) {
    setMode(nextMode);
    Animated.timing(flipAnim, {
      toValue: nextMode === 'signup' ? 1 : 0,
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }

  function handleSocialPress(providerName) {
    Alert.alert('Coming soon', `${providerName} sign-in will be added soon.`);
  }

  const passwordLengthOk = registerPassword.length >= 6;
  const hasLetter = /[A-Za-z]/.test(registerPassword);
  const hasDigit = /\d/.test(registerPassword);
  const hasSpecial = /[^A-Za-z0-9]/.test(registerPassword);
  const strengthScore = [passwordLengthOk, hasLetter, hasDigit, hasSpecial].filter(Boolean).length;

  function getStrengthLabel() {
    if (!registerPassword) return 'Strength: -';
    if (strengthScore <= 1) return 'Strength: Weak';
    if (strengthScore <= 3) return 'Strength: Medium';
    return 'Strength: Strong';
  }

  async function handleLogin() {
    if (!identifier || !loginPassword) {
      Alert.alert('Missing fields', 'Please enter identifier and password');
      return;
    }

    try {
      const { data } = await api.post('/auth/login', { identifier, password: loginPassword });
      await setSession(data.token, data.user);
      Alert.alert('Success', 'Logged in successfully');
      navigation.navigate('Profile');
    } catch (err) {
      Alert.alert('Login failed', err?.response?.data?.error || 'Unable to login');
    }
  }

  async function handleRegister() {
    const normalizedName = name.trim();
    const normalizedContact = contactNumber.trim();
    const normalizedEmergency = emergencyContact.trim();
    const normalizedEmail = email.trim();

    if (!normalizedName || !normalizedContact || !registerPassword) {
      Alert.alert('Missing fields', 'Name, contact number and password are required');
      return;
    }

    if (!/^\d{10}$/.test(normalizedContact)) {
      Alert.alert('Invalid contact', 'Contact number must be exactly 10 digits');
      return;
    }

    if (normalizedEmergency && !/^\d{10}$/.test(normalizedEmergency)) {
      Alert.alert('Invalid emergency contact', 'Emergency contact number must be exactly 10 digits');
      return;
    }

    if (normalizedEmail && !normalizedEmail.includes('@')) {
      Alert.alert('Invalid email', 'Please enter a valid email');
      return;
    }

    if (registerPassword.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters long');
      return;
    }

    if (registerPassword !== confirmPassword) {
      Alert.alert('Password mismatch', 'Confirm password does not match');
      return;
    }

    try {
      const { data } = await api.post('/auth/register', {
        name: normalizedName,
        contactNumber: normalizedContact,
        email: normalizedEmail,
        password: registerPassword,
      });

      await setSession(data.token, {
        ...data.user,
        emergencyContact: normalizedEmergency,
        allowEmergency,
      });
      Alert.alert('Registered', 'Account created successfully');
      navigation.replace('Profile');
    } catch (err) {
      const apiError = err?.response?.data?.error;
      if (apiError) {
        Alert.alert('Register failed', apiError);
        return;
      }

      Alert.alert(
        'Register failed',
        `Unable to reach backend at ${API_BASE_URL}. Start backend on port 5005, make sure MongoDB is running, and restart Expo after updating EXPO_PUBLIC_API_URL.`
      );
    }
  }

  const frontRotation = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const backRotation = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });
  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 0.45, 0.55, 1],
    outputRange: [1, 0.8, 0.1, 0],
  });
  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 0.45, 0.55, 1],
    outputRange: [0, 0.1, 0.8, 1],
  });

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={18}
    >
      <GlassScreen>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.switchHeader}>
            <Text style={styles.switchLabel}>
              <Text style={[styles.switchText, mode === 'login' && styles.switchTextActive]}>Log In</Text>
              <Text style={styles.switchDivider}>  </Text>
              <Text style={[styles.switchText, mode === 'signup' && styles.switchTextActive]}>Sign Up</Text>
            </Text>
            <Pressable onPress={() => toggleMode(mode === 'login' ? 'signup' : 'login')} style={styles.toggleTrack}>
              <Animated.View
                style={[
                  styles.toggleThumb,
                  {
                    transform: [
                      {
                        translateX: flipAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 44],
                        }),
                      },
                      {
                        rotate: flipAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0deg', '-270deg'],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Ionicons name="sync-outline" size={20} color="#ffeba7" />
              </Animated.View>
            </Pressable>
          </View>

          <View style={styles.cardWrap}>
            <Animated.View
              pointerEvents={mode === 'login' ? 'auto' : 'none'}
              style={[
                styles.cardFace,
                styles.frontFace,
                {
                  opacity: frontOpacity,
                  transform: [{ perspective: 1200 }, { rotateY: frontRotation }],
                },
              ]}
            >
              <View style={styles.cardShell}>
                <View style={styles.innerContent}>
                  <Text style={styles.cardTitle}>Log In</Text>
                  <Text style={styles.cardSubtitle}>Use your name, contact number, or email to continue.</Text>

                  <InputField
                    icon="at-outline"
                    placeholder="Name / Contact / Email"
                    value={identifier}
                    onChangeText={setIdentifier}
                    returnKeyType="next"
                  />
                  <InputField
                    icon="lock-closed-outline"
                    placeholder="Your Password"
                    value={loginPassword}
                    onChangeText={setLoginPassword}
                    secureTextEntry
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                  />

                  <Pressable style={styles.submitButton} onPress={handleLogin}>
                    <Text style={styles.submitButtonText}>Submit</Text>
                  </Pressable>

                  <Text style={styles.socialTitle}>Or continue with</Text>
                  <View style={styles.socialRow}>
                    {socialProviders.map((provider) => (
                      <Pressable
                        key={provider.name}
                        onPress={() => handleSocialPress(provider.name)}
                        style={styles.socialButton}
                      >
                        <Image
                          source={{ uri: provider.uri }}
                          style={[styles.socialIcon, provider.darkIcon && styles.socialIconDark]}
                          resizeMode="contain"
                        />
                      </Pressable>
                    ))}
                  </View>

                  <Text style={styles.helperText}>Forgot your password?</Text>
                </View>
              </View>
            </Animated.View>

            <Animated.View
              pointerEvents={mode === 'signup' ? 'auto' : 'none'}
              style={[
                styles.cardFace,
                styles.backFace,
                {
                  opacity: backOpacity,
                  transform: [{ perspective: 1200 }, { rotateY: backRotation }],
                },
              ]}
            >
              <View style={styles.cardShell}>
                <View style={styles.innerContent}>
                  <Text style={styles.cardTitle}>Sign Up</Text>
                  <Text style={styles.cardSubtitle}>Create your digital contact profile with emergency-ready details.</Text>

                  <InputField
                    icon="person-outline"
                    placeholder="Your Full Name"
                    value={name}
                    onChangeText={setName}
                    returnKeyType="next"
                  />
                  <InputField
                    icon="call-outline"
                    placeholder="Contact Number (10 digit)"
                    value={contactNumber}
                    onChangeText={setContactNumber}
                    keyboardType="number-pad"
                    maxLength={10}
                    returnKeyType="next"
                  />
                  <InputField
                    icon="alert-circle-outline"
                    placeholder="Emergency Contact (optional)"
                    value={emergencyContact}
                    onChangeText={setEmergencyContact}
                    keyboardType="number-pad"
                    maxLength={10}
                    returnKeyType="next"
                  />

                  <View style={styles.switchRow}>
                    <Text style={styles.switchRowText}>Allow emergency contact call</Text>
                    <Switch
                      value={allowEmergency}
                      onValueChange={setAllowEmergency}
                      thumbColor={allowEmergency ? colors.success : '#9ca3af'}
                      trackColor={{ false: '#334155', true: '#065f46' }}
                    />
                  </View>

                  <InputField
                    icon="mail-outline"
                    placeholder="Your Email (optional)"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    returnKeyType="next"
                  />
                  <InputField
                    icon="lock-closed-outline"
                    placeholder="Your Password"
                    value={registerPassword}
                    onChangeText={setRegisterPassword}
                    secureTextEntry
                    returnKeyType="next"
                  />
                  <Text
                    style={[
                      styles.passwordHint,
                      {
                        color: registerPassword ? (passwordLengthOk ? '#86efac' : '#fca5a5') : '#c4c3ca',
                      },
                    ]}
                  >
                    Min 6 chars | {getStrengthLabel()}
                  </Text>
                  <InputField
                    icon="shield-checkmark-outline"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    returnKeyType="done"
                    onSubmitEditing={handleRegister}
                  />

                  <Pressable style={styles.submitButton} onPress={handleRegister}>
                    <Text style={styles.submitButtonText}>Submit</Text>
                  </Pressable>

                  <Text style={styles.socialTitle}>Or continue with</Text>
                  <View style={styles.socialRow}>
                    {socialProviders.map((provider) => (
                      <Pressable
                        key={provider.name}
                        onPress={() => handleSocialPress(provider.name)}
                        style={styles.socialButton}
                      >
                        <Image
                          source={{ uri: provider.uri }}
                          style={[styles.socialIcon, provider.darkIcon && styles.socialIconDark]}
                          resizeMode="contain"
                        />
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>
            </Animated.View>
          </View>
        </ScrollView>
      </GlassScreen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingTop: 24,
    paddingBottom: 36,
  },
  switchHeader: {
    alignItems: 'center',
    marginBottom: 14,
  },
  switchLabel: {
    color: '#f8fbff',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  switchText: {
    color: '#bad1e6',
  },
  switchTextActive: {
    color: '#ffffff',
  },
  switchDivider: {
    color: 'transparent',
  },
  toggleTrack: {
    width: 60,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ffeba7',
    marginTop: 12,
    paddingHorizontal: 0,
    justifyContent: 'center',
  },
  toggleThumb: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#102770',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardWrap: {
    height: 720,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    position: 'relative',
    marginTop: 44,
  },
  cardFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backfaceVisibility: 'hidden',
  },
  frontFace: {
    zIndex: 2,
  },
  backFace: {
    zIndex: 1,
  },
  cardShell: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(8,20,36,0.72)',
    minHeight: 720,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    shadowColor: '#0ea5e9',
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  innerContent: {
    zIndex: 2,
    paddingHorizontal: 35,
    paddingVertical: 34,
  },
  cardTitle: {
    color: '#f8fbff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 14,
  },
  cardSubtitle: {
    color: '#d8e6f4',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 22,
  },
  inputGroup: {
    marginBottom: 10,
    position: 'relative',
  },
  inputIcon: {
    position: 'absolute',
    left: 18,
    top: 12,
    zIndex: 2,
  },
  authInput: {
    height: 48,
    width: '100%',
    borderRadius: 16,
    backgroundColor: '#1f2029',
    color: '#e8edf6',
    paddingLeft: 55,
    paddingRight: 16,
    fontSize: 14,
    fontWeight: '500',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  submitButton: {
    height: 44,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    backgroundColor: '#ffeba7',
    shadowColor: '#ffeba7',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  submitButtonText: {
    color: '#102770',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  helperText: {
    color: '#c4cbe1',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
  socialTitle: {
    color: '#c4cbe1',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 10,
  },
  socialRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginHorizontal: -4,
  },
  socialButton: {
    width: 41,
    height: 41,
    marginHorizontal: 4,
    marginBottom: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  socialIcon: {
    width: 25,
    height: 25,
  },
  socialIconDark: {
    tintColor: '#f8fbff',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  switchRowText: {
    color: '#d9e4f2',
    fontSize: 13,
    flex: 1,
    marginRight: 12,
  },
  passwordHint: {
    fontSize: 12,
    marginTop: -4,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
});
