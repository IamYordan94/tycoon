import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function ShopScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Shop</Text>
      <Text style={styles.body}>Buy upgrades, boats, and more.</Text>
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
