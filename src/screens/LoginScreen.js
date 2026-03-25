import React from 'react';
import AuthScreen from './AuthScreen';

export default function LoginScreen({ navigation }) {
  return <AuthScreen navigation={navigation} initialMode="login" />;
}
