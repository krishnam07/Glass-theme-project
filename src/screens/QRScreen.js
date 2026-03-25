import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import QRCode from 'react-native-qrcode-svg';
import { appStyles, colors } from '../styles/theme';
import { getUser } from '../services/authStorage';
import { buildUserQrPayload } from '../services/qrPayload';
import GlassScreen from '../components/GlassScreen';

const brandLogo = require('../assets/kd.png');

export default function QRScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const u = await getUser();
      setUser(u);
      setLoading(false);
    }
    loadUser();
  }, []);

  const qrPayload = buildUserQrPayload(user);

  if (loading) {
    return (
      <GlassScreen>
        <View style={appStyles.container}>
          <BlurView intensity={54} tint="light" style={[appStyles.card, { alignItems: 'center', marginTop: 180 }]}>
            <MaterialCommunityIcons name="qrcode-scan" size={40} color="#e6eef8" />
            <Text style={[appStyles.subtitle, { marginTop: 10 }]}>Preparing your QR code...</Text>
          </BlurView>
        </View>
      </GlassScreen>
    );
  }

  if (!qrPayload) {
    return (
      <GlassScreen>
        <View style={appStyles.container}>
          <BlurView intensity={54} tint="light" style={[appStyles.card, { alignItems: 'center', marginTop: 120 }]}>
            <MaterialCommunityIcons name="qrcode-remove" size={44} color="#e6eef8" />
            <Text style={[appStyles.title, { marginTop: 8 }]}>QR Not Available</Text>
            <Text style={[appStyles.subtitle, { textAlign: 'center', marginTop: 8 }]}>Please complete registration or login first. QR code is generated after account setup.</Text>

            <View style={[appStyles.row, { marginTop: 14 }]}>
              <Pressable style={[appStyles.button, { flex: 1, backgroundColor: colors.warning }]} onPress={() => navigation.navigate('Register')}>
                <Text style={appStyles.buttonText}>Register</Text>
              </Pressable>
              <Pressable style={[appStyles.button, { flex: 1, backgroundColor: colors.primary }]} onPress={() => navigation.navigate('Login')}>
                <Text style={appStyles.buttonText}>Login</Text>
              </Pressable>
            </View>
          </BlurView>
        </View>
      </GlassScreen>
    );
  }

  return (
    <GlassScreen>
      <View style={appStyles.container}>
        <BlurView intensity={54} tint="light" style={[appStyles.card, { alignItems: 'center', marginTop: 24 }]}>
          <View style={appStyles.pill}>
            <Text style={appStyles.pillText}>Ready to Share</Text>
          </View>
          <MaterialCommunityIcons name="qrcode" size={40} color="#e6eef8" style={{ marginTop: 14 }} />
          <Text style={[appStyles.title, { marginTop: 8 }]}>Your QR Code</Text>
          <Text style={[appStyles.subtitle, { textAlign: 'center', marginTop: 8 }]}>Share this QR to let people contact you safely.</Text>

          <View style={{ marginTop: 18, backgroundColor: '#fff', padding: 16, borderRadius: 22 }}>
            <QRCode
              value={qrPayload}
              size={260}
              ecl="H"
              quietZone={12}
              color="#111827"
              backgroundColor="#ffffff"
              logo={brandLogo}
              logoSize={46}
              logoBackgroundColor="transparent"
            />
          </View>

          <Text style={[appStyles.subtitle, { textAlign: 'center', marginTop: 12 }]}>Digital Contact</Text>
        </BlurView>
      </View>
    </GlassScreen>
  );
}
