import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function RoutesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Routes</Text>
      <Text style={styles.body}>Discover Amsterdam&apos;s iconic canals.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.canalBlue,
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    color: colors.text,
  },
});
