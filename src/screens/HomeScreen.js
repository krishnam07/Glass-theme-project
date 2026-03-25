import React, { useState } from 'react';
import { Alert, ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { appStyles, colors } from '../styles/theme';
import { getToken, getUser } from '../services/authStorage';
import GlassScreen from '../components/GlassScreen';

const featureItems = [
  {
    title: 'Wrong parking',
    description: 'Notify the owner quickly and politely',
    icon: 'car-outline',
    iconLib: 'ionicons',
  },
  {
    title: 'Lost items',
    description: 'Scan and help get items returned',
    icon: 'qrcode-scan',
    iconLib: 'material',
  },
  {
    title: 'Emergency',
    description: 'Instantly alert emergency contacts',
    icon: 'alert-circle-outline',
    iconLib: 'ionicons',
  },
  {
    title: 'Safe and private',
    description: 'Masks numbers and only allows contact through the app',
    icon: 'shield-checkmark-outline',
    iconLib: 'ionicons',
  },
];

export default function HomeScreen({ navigation }) {
  const [authMode, setAuthMode] = useState('register');

  async function handleOpenProfile() {
    const [token, user] = await Promise.all([getToken(), getUser()]);

    if (token && user) {
      navigation.navigate('Profile');
      return;
    }

    navigation.navigate('Login');
  }

  async function handleOpenQr() {
    const [token, user] = await Promise.all([getToken(), getUser()]);

    if (token && user) {
      navigation.navigate('QR');
      return;
    }

    Alert.alert(
      'Registration Required',
      'Please register or login first. Your QR code will be generated after account setup.',
      [
        { text: 'Register', onPress: () => navigation.navigate('Register') },
        { text: 'Login', onPress: () => navigation.navigate('Login') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }

  function handlePrimaryAuth() {
    navigation.navigate(authMode === 'login' ? 'Login' : 'Register');
  }

  return (
    <GlassScreen>
      <ScrollView
        style={appStyles.container}
        contentContainerStyle={{ paddingBottom: 132 }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['rgba(8,20,36,0.78)', 'rgba(13,33,60,0.72)', 'rgba(8,20,36,0.6)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroGlowPrimary} />
          <View style={styles.heroGlowSecondary} />

          <View style={styles.heroTopRow}>
          </View>

          <Text style={styles.heroTitle}>Make real-world contact simple, fast, and safe.</Text>
          <Text style={styles.heroSubtitle}>
            Help people reach you for wrong parking, lost items, or urgent situations without exposing your private number.
          </Text>


        

          <View style={styles.authPanel}>
            <Text style={styles.authEyebrow}>Get started your way</Text>
            <View style={styles.authSwitch}>
              <Pressable
                onPress={() => setAuthMode('login')}
                style={[styles.authTab, authMode === 'login' && styles.authTabActive]}
              >
                <Text style={[styles.authTabText, authMode === 'login' && styles.authTabTextActive]}>Log In</Text>
              </Pressable>
              <Pressable
                onPress={() => setAuthMode('register')}
                style={[styles.authTab, authMode === 'register' && styles.authTabActive]}
              >
                <Text style={[styles.authTabText, authMode === 'register' && styles.authTabTextActive]}>Sign Up</Text>
              </Pressable>
            </View>

            <View style={styles.heroActions}>
              <Pressable style={[styles.primaryCta, authMode === 'login' ? styles.primaryCtaBlue : styles.primaryCtaOrange]} onPress={handlePrimaryAuth}>
                <Ionicons name={authMode === 'login' ? 'log-in' : 'person-add'} size={16} color="#fff" />
                <Text style={styles.primaryCtaText}>{authMode === 'login' ? 'Open Login' : 'Create Account'}</Text>
              </Pressable>
            </View>
          </View>
        </LinearGradient>

        <BlurView intensity={42} tint="light" style={[appStyles.card, { paddingVertical: 14, paddingHorizontal: 14 }]}>
          <Text style={[appStyles.subtitle, { marginBottom: 10, color: colors.text, fontSize: 12.5 }]}>Built for real-world moments</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {featureItems.map((item, index) => (
              <View
                key={item.title}
                style={{
                  width: '48.7%',
                  marginBottom: 8,
                  padding: 10,
                  borderRadius: 16,
                  backgroundColor: index % 2 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.1)',
                  borderWidth: 1,
                  borderColor: colors.border,
                }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(255,255,255,0.09)',
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.12)',
                  }}
                >
                  {item.iconLib === 'material' ? (
                    <MaterialCommunityIcons name={item.icon} size={14} color={colors.success} />
                  ) : (
                    <Ionicons name={item.icon} size={14} color={colors.success} />
                  )}
                </View>
                <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700', marginTop: 8 }}>{item.title}</Text>
                <Text numberOfLines={2} style={{ color: colors.subtext, fontSize: 10.5, marginTop: 3, lineHeight: 14 }}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        </BlurView>

        <View style={appStyles.row}>
          <BlurView
            intensity={42}
            tint="light"
            style={[
              appStyles.iconTile,
              {
                paddingVertical: 0,
                overflow: 'hidden',
                backgroundColor: 'rgba(56,189,248,0.12)',
              },
            ]}
          >
            <Pressable
              style={{
                width: '100%',
                paddingHorizontal: 16,
                paddingVertical: 18,
              }}
              onPress={handleOpenProfile}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(56,189,248,0.22)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.18)',
                }}
              >
                <Ionicons name="person-circle" size={26} color="#f8fbff" />
              </View>
              <Text style={[appStyles.iconLabel, { marginTop: 14, fontSize: 15 }]}>Profile</Text>
              <Text style={{ color: colors.subtext, fontSize: 12, marginTop: 4, lineHeight: 17 }}>
                View your details and emergency info.
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14, gap: 6 }}>
                <Text style={{ color: '#bfe9ff', fontSize: 12, fontWeight: '700' }}>Open</Text>
                <Ionicons name="arrow-forward" size={13} color="#bfe9ff" />
              </View>
            </Pressable>
          </BlurView>
          <BlurView
            intensity={42}
            tint="light"
            style={[
              appStyles.iconTile,
              {
                paddingVertical: 0,
                overflow: 'hidden',
                backgroundColor: 'rgba(34,197,94,0.12)',
              },
            ]}
          >
            <Pressable
              style={{
                width: '100%',
                paddingHorizontal: 16,
                paddingVertical: 18,
              }}
              onPress={handleOpenQr}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 16,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(34,197,94,0.2)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.18)',
                }}
              >
                <MaterialCommunityIcons name="qrcode" size={24} color="#f8fbff" />
              </View>
              <Text style={[appStyles.iconLabel, { marginTop: 14, fontSize: 15 }]}>Your QR Code</Text>
              <Text style={{ color: colors.subtext, fontSize: 12, marginTop: 4, lineHeight: 17 }}>
                Share your code for quick contact access.
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14, gap: 6 }}>
                <Text style={{ color: '#bbf7d0', fontSize: 12, fontWeight: '700' }}>Show QR</Text>
                <Ionicons name="arrow-forward" size={13} color="#bbf7d0" />
              </View>
            </Pressable>
          </BlurView>
        </View>

      </ScrollView>

      <View style={{ position: 'absolute', left: 14, right: 14, bottom: 14 }}>
        <BlurView
          intensity={48}
          tint="light"
          style={{
            borderRadius: 28,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.22)',
            backgroundColor: 'rgba(8, 20, 36, 0.34)',
            shadowColor: '#0ea5e9',
            shadowOpacity: 0.26,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 10 },
            elevation: 10,
          }}
        >
          <Pressable onPress={() => navigation.navigate('Scanner')}>
            <LinearGradient
              colors={['#071b31', '#0b4ea2', '#10b6ff']}
              start={{ x: 0, y: 0.2 }}
              end={{ x: 1, y: 0.8 }}
              style={{
                minHeight: 74,
                paddingLeft: 12,
                paddingRight: 12,
                paddingVertical: 10,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: -20,
                  right: -10,
                  width: 120,
                  height: 120,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  bottom: -16,
                  left: 52,
                  width: 140,
                  height: 60,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
              />

              <View
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 18,
                  backgroundColor: 'rgba(255,255,255,0.16)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.28)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <LinearGradient
                  colors={['#ffffff', '#dff4ff']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MaterialCommunityIcons name="qrcode-scan" size={22} color="#0a6db1" />
                </LinearGradient>
              </View>

              <View style={{ flex: 1, marginLeft: 12 }}>
                <View
                  style={{
                    alignSelf: 'flex-start',
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    marginBottom: 5,
                  }}
                >
                  <Text style={{ color: '#e7f7ff', fontSize: 10, fontWeight: '700' }}>Quick Action</Text>
                </View>
                <Text style={{ color: '#ffffff', fontSize: 17, fontWeight: '800' }}>Scan Now</Text>
                <Text style={{ color: 'rgba(255,255,255,0.88)', fontSize: 11.5, marginTop: 2 }}>
                  Open the scanner in one tap
                </Text>
              </View>

              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.18)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.22)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="arrow-forward" size={18} color="#ffffff" />
              </View>
            </LinearGradient>
          </Pressable>
        </BlurView>
      </View>
    </GlassScreen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 30,
    padding: 18,
    marginBottom: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  heroGlowPrimary: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 999,
    top: -50,
    right: -30,
    backgroundColor: 'rgba(16,182,255,0.16)',
  },
  heroGlowSecondary: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 999,
    bottom: -60,
    left: -40,
    backgroundColor: 'rgba(249,115,22,0.18)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: '#34d399',
  },
  liveText: {
    color: '#eff8ff',
    fontSize: 11,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#f8fbff',
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '800',
    marginTop: 18,
  },
  heroSubtitle: {
    color: '#d8e6f4',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    maxWidth: '95%',
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    gap: 8,
  },
  metricCard: {
    flex: 1,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  metricValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  metricLabel: {
    color: '#cde0f1',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 4,
  },
  authPanel: {
    marginTop: 18,
    padding: 14,
    borderRadius: 24,
    backgroundColor: 'rgba(5,12,24,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  authEyebrow: {
    color: '#dfefff',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 10,
  },
  authSwitch: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 4,
  },
  authTab: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
  },
  authTabActive: {
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  authTabText: {
    color: '#bad1e6',
    fontSize: 13,
    fontWeight: '700',
  },
  authTabTextActive: {
    color: '#ffffff',
  },
  heroActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  primaryCta: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryCtaOrange: {
    backgroundColor: colors.warning,
  },
  primaryCtaBlue: {
    backgroundColor: colors.primary,
  },
  primaryCtaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryCta: {
    minWidth: 118,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
  },
  secondaryCtaText: {
    color: '#eaf6ff',
    fontSize: 13,
    fontWeight: '700',
  },
  howItWorksCard: {
    paddingVertical: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: colors.subtext,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  stepList: {
    marginTop: 16,
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(56,189,248,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(56,189,248,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    color: '#bfe9ff',
    fontSize: 12,
    fontWeight: '800',
  },
  stepTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  stepDescription: {
    color: colors.subtext,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3,
  },
  trustCard: {
    paddingVertical: 16,
  },
  trustGrid: {
    marginTop: 16,
    gap: 10,
  },
  trustItem: {
    borderRadius: 18,
    padding: 14,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  trustTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
  },
  trustDescription: {
    color: colors.subtext,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
});
