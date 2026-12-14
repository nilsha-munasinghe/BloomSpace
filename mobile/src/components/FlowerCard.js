import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Reusable flower card for the BloomSpace catalogue.
export default function FlowerCard({ flower, isFavorite, onPress, onToggleFavorite }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.imageWrap}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`View ${flower.name} details`}
      >
        <Image source={{ uri: flower.image }} style={styles.image} />
        <TouchableOpacity
          style={[styles.favoriteButton, isFavorite && styles.favoriteButtonActive]}
          onPress={onToggleFavorite}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? `Remove ${flower.name} from favourites` : `Add ${flower.name} to favourites`}
          accessibilityState={{ selected: isFavorite }}
        >
          <Text style={[styles.favoriteIcon, isFavorite && styles.favoriteIconActive]}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>

      <TouchableOpacity onPress={onPress} style={styles.copy}>
        <Text style={styles.kicker}>{flower.category.toUpperCase()} FLOWER</Text>
        <Text style={styles.name}>{flower.name}</Text>
        <Text style={styles.subtitle}>{flower.subtitle}</Text>
        <Text style={styles.discover}>Discover flower  ›</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48.5%', marginBottom: 19 },
  imageWrap: {
    height: 165,
    borderRadius: 17,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F4EAF0',
  },
  image: { width: '100%', height: '100%' },
  favoriteButton: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 31,
    height: 31,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButtonActive: { backgroundColor: '#FFF0F0' },
  favoriteIcon: { color: '#9C718A', fontSize: 18 },
  favoriteIconActive: { color: '#D77F9C' },
  copy: { paddingTop: 9, paddingHorizontal: 2 },
  kicker: { color: '#9A777B', fontSize: 7, letterSpacing: 1, fontWeight: '700', marginBottom: 4 },
  name: { color: '#754F68', fontSize: 14, fontWeight: '600', fontFamily: 'serif' },
  subtitle: { color: '#A88E9E', fontSize: 8, marginTop: 4 },
  discover: { color: '#754F68', fontSize: 9, fontWeight: '700', marginTop: 7 },
});
