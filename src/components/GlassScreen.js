import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GlassScreen({
  children,
  scroll = false,
  contentContainerStyle,
  style,
}) {
  const content = scroll ? (
    <ScrollView
      style={styles.fill}
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, style]}>{children}</View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#07111f', '#10223d', '#18385c']} style={StyleSheet.absoluteFill} />
      <View style={[styles.orb, styles.orbOne]} />
      <View style={[styles.orb, styles.orbTwo]} />
      <View style={[styles.orb, styles.orbThree]} />
      {scroll ? content : <View style={[styles.fill, style]}>{content}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#07111f',
  },
  fill: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.34,
  },
  orbOne: {
    width: 220,
    height: 220,
    top: -40,
    right: -30,
    backgroundColor: '#38bdf8',
  },
  orbTwo: {
    width: 180,
    height: 180,
    bottom: 110,
    left: -50,
    backgroundColor: '#f97316',
  },
  orbThree: {
    width: 140,
    height: 140,
    top: '38%',
    right: 24,
    backgroundColor: '#22c55e',
  },
});
