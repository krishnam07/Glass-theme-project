import React from 'react';
import AuthScreen from './AuthScreen';

export default function RegisterScreen({ navigation }) {
  return <AuthScreen navigation={navigation} initialMode="signup" />;
}
