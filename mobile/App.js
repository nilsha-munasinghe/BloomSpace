import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF0F5" />

      {/* Show the BloomSpace welcome content */}
      <Text style={styles.flower}>🌸</Text>
      <Text style={styles.title}>BloomSpace</Text>
      <Text style={styles.subtitle}>
        Discover the Beauty of Ornamental Flowers
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome to BloomSpace!</Text>
        <Text style={styles.description}>
          Explore beautiful flowers, create your own bouquets and make every
          special moment memorable.
        </Text>
      </View>

      <Text style={styles.footer}>Flowers make life beautiful 💗</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  flower: {
    fontSize: 76,
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#9B426A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#755566',
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    elevation: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9B426A',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#755566',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    fontSize: 14,
    color: '#B45F85',
    marginTop: 32,
  },
});
