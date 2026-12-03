import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const flowers = [
  {
    id: 'rose',
    name: 'Garden Rose',
    subtitle: 'Romantic • Full sun',
    category: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=900',
  },
  {
    id: 'orchid',
    name: 'Phalaenopsis Orchid',
    subtitle: 'Elegant • Indirect light',
    category: 'Indoor',
    image: 'https://images.unsplash.com/photo-1566907225472-514a3c9e7c9b?w=900',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    subtitle: 'Cheerful • Full sun',
    category: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
  },
  {
    id: 'lily',
    name: 'Pink Lily',
    subtitle: 'Graceful • Bright light',
    category: 'Indoor',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c9196c0?w=900',
  },
];

const categories = [
  { name: 'All', icon: '✿' },
  { name: 'Indoor', icon: '🪴' },
  { name: 'Outdoor', icon: '🌷' },
  { name: 'Tropical', icon: '🌺' },
];

export default function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('Home');

  const visibleFlowers = useMemo(() => {
    return flowers.filter((flower) => {
      const matchesSearch = flower.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || flower.category === selectedCategory;
      const matchesFavorites = activeTab !== 'Favorites' || favorites.includes(flower.id);
      return matchesSearch && matchesCategory && matchesFavorites;
    });
  }, [search, selectedCategory, activeTab, favorites]);

  const toggleFavorite = (id) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const openFeature = (name) => {
    Alert.alert(name, 'This BloomSpace feature will be added in the next development step. 🌸');
  };

  const selectTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'Camera') {
      openFeature('Flower identification');
    } else if (tab === 'Explore' || tab === 'Profile') {
      openFeature(tab);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F5" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>YOUR LITTLE GARDEN</Text>
            <Text style={styles.brand}>BloomSpace<Text style={styles.brandDot}>.</Text></Text>
            <Text style={styles.tagline}>Find beauty in every bloom</Text>
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            style={styles.avatar}
            onPress={() => openFeature('Your profile')}
          >
            <Text style={styles.avatarText}>🌼</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search your favourite flowers"
            placeholderTextColor="#A99A9D"
            style={styles.searchInput}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.weatherCard}>
          <View style={styles.weatherContent}>
            <View style={styles.weatherPill}>
              <Text style={styles.weatherPillText}>GARDEN NOTE</Text>
            </View>
            <Text style={styles.weatherTitle}>A little sunshine,</Text>
            <Text style={styles.weatherTitle}>a lot of blooming.</Text>
            <Text style={styles.weatherBody}>
              Check the soil before watering and give your plants the light they love.
            </Text>
            <TouchableOpacity
              style={styles.weatherButton}
              onPress={() => openFeature('Plant care guide')}
            >
              <Text style={styles.weatherButtonText}>Plant care guide  →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.weatherFlower}>🌷</Text>
          <View style={styles.weatherDecorOne} />
          <View style={styles.weatherDecorTwo} />
        </View>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>Explore by nature</Text>
            <Text style={styles.sectionCaption}>A world of flowers awaits</Text>
          </View>
          <Text style={styles.sectionSparkle}>✳</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const selected = selectedCategory === category.name;
            return (
              <TouchableOpacity
                key={category.name}
                onPress={() => setSelectedCategory(category.name)}
                style={[styles.categoryChip, selected && styles.categoryChipSelected]}
              >
                <Text style={[styles.categoryIcon, selected && styles.categoryTextSelected]}>
                  {category.icon}
                </Text>
                <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionTitle}>
              {activeTab === 'Favorites' ? 'Your favourites' : 'Flowers to fall for'}
            </Text>
            <Text style={styles.sectionCaption}>Handpicked floral inspiration</Text>
          </View>
          <TouchableOpacity onPress={() => setSelectedCategory('All')}>
            <Text style={styles.seeAll}>View all ↗</Text>
          </TouchableOpacity>
        </View>

        {visibleFlowers.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌱</Text>
            <Text style={styles.emptyTitle}>No blooms found</Text>
            <Text style={styles.emptyText}>Try another search or category.</Text>
          </View>
        ) : (
          <View style={styles.flowerGrid}>
            {visibleFlowers.map((flower) => {
              const isFavorite = favorites.includes(flower.id);
              return (
                <TouchableOpacity
                  key={flower.id}
                  activeOpacity={0.9}
                  style={styles.flowerCard}
                  onPress={() => openFeature(flower.name)}
                >
                  <View style={styles.flowerPhotoWrap}>
                    <Image source={{ uri: flower.image }} style={styles.flowerPhoto} />
                    <TouchableOpacity
                      accessibilityRole="button"
                      accessibilityLabel={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
                      style={styles.heartButton}
                      onPress={() => toggleFavorite(flower.id)}
                    >
                      <Text style={[styles.heart, isFavorite && styles.heartActive]}>
                        {isFavorite ? '♥' : '♡'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.flowerName}>{flower.name}</Text>
                  <Text style={styles.flowerSubtitle}>{flower.subtitle}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={styles.identifyCard}>
          <View style={styles.identifyCopy}>
            <Text style={styles.identifyEyebrow}>CURIOUS ABOUT A BLOOM?</Text>
            <Text style={styles.identifyTitle}>Let’s get to know it.</Text>
            <Text style={styles.identifyBody}>
              Take or upload a flower photo and discover its story.
            </Text>
            <TouchableOpacity
              style={styles.identifyButton}
              onPress={() => openFeature('Identify a flower')}
            >
              <Text style={styles.identifyButtonText}>📷  Identify a flower</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.identifyArt}>🌸</Text>
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipIconCircle}>
            <Text style={styles.tipIcon}>🌿</Text>
          </View>
          <View style={styles.tipCopy}>
            <Text style={styles.tipEyebrow}>A GENTLE REMINDER</Text>
            <Text style={styles.tipTitle}>Every plant is different</Text>
            <Text style={styles.tipBody}>
              Before watering, touch the top soil. If it is still damp, wait a little longer.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>GROW SOMETHING BEAUTIFUL TODAY  ✿</Text>
      </ScrollView>

      <View style={styles.bottomBar}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Explore', icon: '✿' },
          { name: 'Camera', icon: '▣' },
          { name: 'Favorites', icon: '♡' },
          { name: 'Profile', icon: '○' },
        ].map((item) => {
          const selected = activeTab === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={styles.navItem}
              onPress={() => selectTab(item.name)}
            >
              <Text style={[styles.navIcon, selected && styles.navIconSelected]}>
                {item.icon}
              </Text>
              <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' },
  scrollContent: { paddingHorizontal: 21, paddingTop: 54, paddingBottom: 28 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 23 },
  eyebrow: { color: '#A77B88', fontSize: 9, letterSpacing: 2.2, fontWeight: '700' },
  brand: { color: '#563B45', fontSize: 32, fontWeight: '800', letterSpacing: -1.2, marginTop: 5 },
  brandDot: { color: '#C47B91' },
  tagline: { color: '#9A858B', fontSize: 12, marginTop: 2 },
  avatar: { width: 49, height: 49, borderRadius: 18, backgroundColor: '#F5E9E5', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 25 },
  searchBar: { height: 49, backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#F0E7E3', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 23 },
  searchIcon: { fontSize: 25, color: '#A77B88', marginRight: 8 },
  searchInput: { flex: 1, color: '#563B45', fontSize: 12 },
  clearSearch: { color: '#A77B88', fontSize: 16, padding: 5 },
  weatherCard: { minHeight: 188, borderRadius: 23, backgroundColor: '#E8EEE2', padding: 19, overflow: 'hidden', flexDirection: 'row', marginBottom: 29 },
  weatherContent: { flex: 1, zIndex: 2, paddingRight: 2 },
  weatherPill: { alignSelf: 'flex-start', backgroundColor: '#D5E1CF', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 20, marginBottom: 12 },
  weatherPillText: { color: '#62775C', fontSize: 8, letterSpacing: 1.2, fontWeight: '800' },
  weatherTitle: { color: '#465A43', fontSize: 19, fontWeight: '800', lineHeight: 23 },
  weatherBody: { color: '#71816B', fontSize: 10, lineHeight: 16, marginTop: 8, maxWidth: 220 },
  weatherButton: { backgroundColor: '#536B4D', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, alignSelf: 'flex-start', marginTop: 12 },
  weatherButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  weatherFlower: { fontSize: 72, alignSelf: 'center', marginLeft: -7, zIndex: 1 },
  weatherDecorOne: { position: 'absolute', width: 145, height: 145, borderRadius: 73, backgroundColor: '#DCE7D5', right: -45, top: -55 },
  weatherDecorTwo: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: '#F1F3E9', right: 20, bottom: -63 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { color: '#563B45', fontSize: 19, fontWeight: '800', letterSpacing: -0.4 },
  sectionCaption: { color: '#A18D91', fontSize: 11, marginTop: 4 },
  sectionSparkle: { color: '#C47B91', fontSize: 25 },
  categoryList: { paddingBottom: 27, gap: 9 },
  categoryChip: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#EDE1DD', backgroundColor: '#FFFFFF', borderRadius: 13, paddingVertical: 10, paddingHorizontal: 13, marginRight: 1 },
  categoryChipSelected: { backgroundColor: '#A96F83', borderColor: '#A96F83' },
  categoryIcon: { color: '#A96F83', fontSize: 13, marginRight: 6 },
  categoryText: { color: '#806B70', fontSize: 11, fontWeight: '600' },
  categoryTextSelected: { color: '#FFFFFF' },
  seeAll: { color: '#A96F83', fontSize: 11, fontWeight: '700' },
  flowerGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  flowerCard: { width: '48.2%', backgroundColor: '#FFFFFF', borderRadius: 17, padding: 8, marginBottom: 13, borderWidth: 1, borderColor: '#F0E7E3' },
  flowerPhotoWrap: { height: 125, borderRadius: 12, overflow: 'hidden', backgroundColor: '#F2E8E4' },
  flowerPhoto: { width: '100%', height: '100%' },
  heartButton: { position: 'absolute', top: 8, right: 8, width: 29, height: 29, borderRadius: 15, backgroundColor: '#FFFFFFE8', alignItems: 'center', justifyContent: 'center' },
  heart: { color: '#9C7B83', fontSize: 19 },
  heartActive: { color: '#C65D79' },
  flowerName: { color: '#5D414A', fontSize: 12, fontWeight: '800', marginTop: 10 },
  flowerSubtitle: { color: '#A18D91', fontSize: 9, marginTop: 4, marginBottom: 5 },
  emptyState: { alignItems: 'center', paddingVertical: 28, backgroundColor: '#FFFFFF', borderRadius: 18, marginBottom: 20 },
  emptyEmoji: { fontSize: 35 },
  emptyTitle: { color: '#563B45', fontWeight: '800', marginTop: 8 },
  emptyText: { color: '#A18D91', fontSize: 11, marginTop: 4 },
  identifyCard: { backgroundColor: '#F4E5E9', borderRadius: 21, padding: 17, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', marginBottom: 15 },
  identifyCopy: { flex: 1, zIndex: 1 },
  identifyEyebrow: { color: '#A16D7D', fontSize: 8, letterSpacing: 1.2, fontWeight: '800' },
  identifyTitle: { color: '#654451', fontSize: 17, fontWeight: '800', marginTop: 7 },
  identifyBody: { color: '#927780', fontSize: 10, lineHeight: 15, marginTop: 5, maxWidth: 215 },
  identifyButton: { backgroundColor: '#A96F83', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, alignSelf: 'flex-start', marginTop: 11 },
  identifyButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  identifyArt: { fontSize: 58, marginLeft: 4 },
  tipCard: { backgroundColor: '#F7F0E5', borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 23 },
  tipIconCircle: { width: 43, height: 43, borderRadius: 15, backgroundColor: '#E9E5D7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  tipIcon: { fontSize: 23 },
  tipCopy: { flex: 1 },
  tipEyebrow: { color: '#9B845D', fontSize: 8, letterSpacing: 1, fontWeight: '800' },
  tipTitle: { color: '#66553E', fontSize: 13, fontWeight: '800', marginTop: 4 },
  tipBody: { color: '#96866F', fontSize: 10, lineHeight: 15, marginTop: 4 },
  footer: { color: '#B69CA2', textAlign: 'center', fontSize: 8, letterSpacing: 1.6, marginBottom: 4 },
  bottomBar: { height: 68, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#F0E7E3', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingBottom: 4 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIcon: { color: '#B6A7A9', fontSize: 22, height: 25 },
  navIconSelected: { color: '#A96F83' },
  navLabel: { color: '#B6A7A9', fontSize: 9, marginTop: 3 },
  navLabelSelected: { color: '#A96F83', fontWeight: '800' },
});
