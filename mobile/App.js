import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const flowers = [
  { name: 'Rose', emoji: '🌹', type: 'Romantic & Classic', color: '#FCE4EC' },
  { name: 'Orchid', emoji: '🌺', type: 'Elegant Beauty', color: '#F3E5F5' },
  { name: 'Sunflower', emoji: '🌻', type: 'Bright & Cheerful', color: '#FFF3D6' },
];

const categories = [
  { name: 'Roses', emoji: '🌹' },
  { name: 'Orchids', emoji: '🌺' },
  { name: 'Lilies', emoji: '🪷' },
  { name: 'Indoor', emoji: '🪴' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const showComingSoon = (feature) => {
    Alert.alert(feature, 'This feature is coming soon to BloomSpace! 🌸');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF9F6" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>HELLO, FLOWER LOVER 🌷</Text>
            <Text style={styles.headerTitle}>BloomSpace</Text>
            <Text style={styles.headerSubtitle}>Discover your floral world</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => showComingSoon('Your Profile')}
          >
            <Text style={styles.profileEmoji}>👩🏻</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Search flowers..."
            placeholderTextColor="#A99AA0"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.weatherCard}>
          <View style={styles.weatherTop}>
            <View style={styles.weatherCopy}>
              <Text style={styles.weatherLabel}>TODAY'S WEATHER</Text>
              <Text style={styles.weatherTitle}>A lovely day!</Text>
              <Text style={styles.weatherDescription}>
                Perfect time to care for your flowers.
              </Text>
            </View>
            <Text style={styles.weatherEmoji}>☀️</Text>
          </View>
          <View style={styles.weatherDivider} />
          <View style={styles.weatherBottom}>
            <Text style={styles.weatherInfo}>🌡️ 28°C</Text>
            <Text style={styles.weatherInfo}>💧 Water your plants</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discover a Flower</Text>
          <Text style={styles.sectionSubtitle}>Identify flowers with a photo</Text>
        </View>

        <View style={styles.identifyCard}>
          <View style={styles.identifyText}>
            <Text style={styles.identifyTitle}>What's this flower?</Text>
            <Text style={styles.identifyDescription}>
              Take a photo or upload an image to discover its name and details.
            </Text>
            <TouchableOpacity
              style={styles.cameraButton}
              onPress={() => showComingSoon('Flower Identification')}
            >
              <Text style={styles.cameraButtonText}>📷 Identify Flower</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.identifyEmoji}>🌸</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explore Categories</Text>
          <Text style={styles.sectionSubtitle}>Find flowers you love</Text>
        </View>

        <View style={styles.categoryRow}>
          {categories.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={styles.categoryItem}
              onPress={() => showComingSoon(item.name)}
            >
              <View style={styles.categoryCircle}>
                <Text style={styles.categoryEmoji}>{item.emoji}</Text>
              </View>
              <Text style={styles.categoryName}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.featuredHeader}>
          <View>
            <Text style={styles.sectionTitle}>Featured Flowers</Text>
            <Text style={styles.sectionSubtitle}>Nature's beautiful creations</Text>
          </View>
          <TouchableOpacity onPress={() => showComingSoon('Explore Flowers')}>
            <Text style={styles.seeAll}>See all →</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flowerList}
        >
          {flowers.map((flower) => (
            <TouchableOpacity
              key={flower.name}
              style={styles.flowerCard}
              onPress={() => showComingSoon(flower.name)}
            >
              <View style={[styles.flowerImage, { backgroundColor: flower.color }]}>
                <Text style={styles.flowerEmoji}>{flower.emoji}</Text>
                <Text style={styles.favoriteIcon}>♡</Text>
              </View>
              <Text style={styles.flowerName}>{flower.name}</Text>
              <Text style={styles.flowerType}>{flower.type}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.tipCard}>
          <Text style={styles.tipLabel}>🌱 DAILY FLOWER CARE TIP</Text>
          <Text style={styles.tipTitle}>A little care goes a long way!</Text>
          <Text style={styles.tipDescription}>
            Check the soil before watering. Most flowers prefer moist soil, but
            too much water can damage their roots.
          </Text>
        </View>

        <Text style={styles.footer}>Made with 💗 for flower lovers</Text>
      </ScrollView>

      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: '🏠' },
          { name: 'Explore', icon: '🌿' },
          { name: 'Camera', icon: '📷' },
          { name: 'Favorites', icon: '♡' },
          { name: 'Profile', icon: '👤' },
        ].map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => {
              setActiveTab(item.name);
              if (item.name !== 'Home') showComingSoon(item.name);
            }}
          >
            <Text style={[styles.navIcon, activeTab === item.name && styles.activeNavIcon]}>
              {item.icon}
            </Text>
            <Text style={[styles.navText, activeTab === item.name && styles.activeNavText]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F6',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 25,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  greeting: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#B47791',
  },
  headerTitle: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#713C57',
    marginTop: 5,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#927D87',
    marginTop: 3,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F5E5EC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileEmoji: {
    fontSize: 25,
  },
  searchBox: {
    height: 49,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#F2E8EC',
  },
  searchIcon: {
    fontSize: 17,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#713C57',
  },
  weatherCard: {
    backgroundColor: '#EAF3E8',
    borderRadius: 20,
    padding: 18,
    marginBottom: 27,
  },
  weatherTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherCopy: {
    flex: 1,
    paddingRight: 8,
  },
  weatherLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#668260',
  },
  weatherTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#456340',
    marginTop: 7,
  },
  weatherDescription: {
    fontSize: 11,
    color: '#71856D',
    marginTop: 5,
  },
  weatherEmoji: {
    fontSize: 48,
  },
  weatherDivider: {
    height: 1,
    backgroundColor: '#D4E3D0',
    marginVertical: 14,
  },
  weatherBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weatherInfo: {
    fontSize: 11,
    color: '#567250',
    fontWeight: '600',
  },
  sectionHeader: {
    marginBottom: 14,
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#713C57',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#A18C96',
    marginTop: 4,
  },
  identifyCard: {
    backgroundColor: '#F8EAF0',
    borderRadius: 20,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 27,
  },
  identifyText: {
    flex: 1,
  },
  identifyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#713C57',
  },
  identifyDescription: {
    fontSize: 11,
    color: '#876D7B',
    lineHeight: 17,
    marginTop: 7,
    marginBottom: 12,
  },
  identifyEmoji: {
    fontSize: 55,
    marginLeft: 8,
  },
  cameraButton: {
    backgroundColor: '#A65378',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  cameraButtonText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  categoryItem: {
    alignItems: 'center',
  },
  categoryCircle: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3E6EB',
  },
  categoryEmoji: {
    fontSize: 29,
  },
  categoryName: {
    fontSize: 11,
    color: '#765768',
    marginTop: 8,
    fontWeight: '600',
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  seeAll: {
    color: '#A65378',
    fontSize: 12,
    fontWeight: 'bold',
  },
  flowerList: {
    paddingBottom: 5,
  },
  flowerCard: {
    width: 145,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 9,
    marginRight: 13,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F3E9ED',
  },
  flowerImage: {
    height: 112,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  flowerEmoji: {
    fontSize: 57,
  },
  favoriteIcon: {
    position: 'absolute',
    top: 7,
    right: 9,
    fontSize: 23,
    color: '#A65378',
  },
  flowerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#713C57',
    marginTop: 10,
  },
  flowerType: {
    fontSize: 10,
    color: '#A18C96',
    marginTop: 4,
    marginBottom: 5,
  },
  tipCard: {
    backgroundColor: '#FFF0D9',
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
  },
  tipLabel: {
    fontSize: 10,
    color: '#A67A3F',
    fontWeight: 'bold',
    letterSpacing: 0.7,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#79572F',
    marginTop: 10,
  },
  tipDescription: {
    fontSize: 12,
    color: '#8B704F',
    lineHeight: 19,
    marginTop: 7,
  },
  footer: {
    textAlign: 'center',
    color: '#B18B9C',
    fontSize: 11,
    marginVertical: 10,
  },
  bottomNav: {
    height: 67,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F2E8EC',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navIcon: {
    fontSize: 20,
    color: '#A99AA0',
  },
  activeNavIcon: {
    color: '#A65378',
  },
  navText: {
    fontSize: 9,
    color: '#A99AA0',
    marginTop: 4,
  },
  activeNavText: {
    color: '#A65378',
    fontWeight: 'bold',
  },
});
