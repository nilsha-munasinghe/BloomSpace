import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

// Saved flower collection screen. Favourite data and actions remain in the app root.
export default function FavoritesScreen({ favorites, visibleFlowers, openFlowerDetails, toggleFavorite, setActiveTab, styles }) {
  return (
      <>
                  <View style={styles.screenIntro}>
                    <Text style={styles.eyebrow}>YOUR PERSONAL COLLECTION</Text>
                    <Text style={styles.pageTitle}>Favourite blooms</Text>
                    <Text style={styles.pageSubtitle}>All the flowers you have saved in one place</Text>
                  </View>
                  <View style={styles.favoriteSummary}><Text style={styles.favoriteSummaryIcon}>♡</Text><View style={{ flex: 1 }}><Text style={styles.favoriteSummaryTitle}>{favorites.length} saved flowers</Text><Text style={styles.favoriteSummaryText}>Your little collection of favourites</Text></View><Text style={styles.favoriteSummaryFlower}>🌷</Text></View>
                  {visibleFlowers.length === 0 ? (
                    <View style={styles.favoriteEmpty}><Text style={styles.favoriteEmptyIcon}>💗</Text><Text style={styles.emptyTitle}>Your garden is waiting</Text><Text style={styles.emptyText}>Tap the heart on a flower to save it here.</Text><TouchableOpacity style={styles.primaryAction} onPress={() => setActiveTab('Explore')}><Text style={styles.primaryActionText}>Explore flowers  →</Text></TouchableOpacity></View>
                  ) : (
                    <View style={styles.flowerGrid}>
                      {visibleFlowers.map((flower) => <TouchableOpacity key={flower.id} activeOpacity={0.9} style={styles.flowerCard} onPress={() => openFlowerDetails(flower)}>
                        <View style={styles.flowerPhotoWrap}><Image source={{ uri: flower.image }} style={styles.flowerPhoto} /><TouchableOpacity style={styles.heartButton} onPress={() => toggleFavorite(flower.id)}><Text style={[styles.heart, styles.heartActive]}>♥</Text></TouchableOpacity></View>
                        <Text style={styles.flowerName}>{flower.name}</Text><Text style={styles.flowerSubtitle}>{flower.subtitle}</Text>
                      </TouchableOpacity>)}
                    </View>
                  )}
                </>
  );
}
