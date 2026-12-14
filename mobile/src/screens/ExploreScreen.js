import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import FlowerCard from '../components/FlowerCard';

// Searchable ornamental flower catalogue.
export default function ExploreScreen({ search, setSearch, selectedCategory, setSelectedCategory, visibleFlowers, favorites, openFlowerDetails, toggleFavorite, openIdentify, styles }) {
  return (
      <>
                  <View style={styles.exploreFigmaHeader}>
                    <View>
                      <Text style={styles.exploreFigmaEyebrow}>DISCOVER BLOOMSPACE</Text>
                      <Text style={styles.exploreFigmaTitle}>Find your perfect bloom</Text>
                      <Text style={styles.exploreFigmaSubtitle}>A little beauty for every corner of your world.</Text>
                    </View>
                    <View style={styles.exploreFigmaMark}><Text style={styles.exploreFigmaMarkText}>✿</Text></View>
                  </View>
      
                  <View style={styles.exploreFigmaSearch}>
                    <Text style={styles.exploreFigmaSearchIcon}>⌕</Text>
                    <TextInput
                      value={search}
                      onChangeText={setSearch}
                      placeholder="Search flowers by name..."
                      placeholderTextColor="#87938B"
                      style={styles.exploreFigmaSearchInput}
                      returnKeyType="search"
                    />
                    {search.length > 0 ? (
                      <TouchableOpacity onPress={() => setSearch('')}>
                        <Text style={styles.exploreFigmaClear}>×</Text>
                      </TouchableOpacity>
                    ) : null}
                  </View>
      
                  <View style={styles.exploreFigmaSectionHeading}>
                    <View>
                      <Text style={styles.exploreFigmaSectionTitle}>Explore by nature</Text>
                      <Text style={styles.exploreFigmaSectionSub}>Choose the kind of flowers you love</Text>
                    </View>
                  </View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.exploreFigmaCategoryRow}>
                    {categories.map((category) => {
                      const selected = selectedCategory === category.name;
                      return (
                        <TouchableOpacity
                          key={category.name}
                          onPress={() => setSelectedCategory(category.name)}
                          style={[styles.exploreFigmaCategory, selected && styles.exploreFigmaCategoryActive]}
                        >
                          <Text style={[styles.exploreFigmaCategoryIcon, selected && styles.exploreFigmaCategoryTextActive]}>{category.icon}</Text>
                          <Text style={[styles.exploreFigmaCategoryText, selected && styles.exploreFigmaCategoryTextActive]}>{category.name}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </ScrollView>
      
                  <View style={styles.exploreFigmaCollectionHeading}>
                    <View>
                      <Text style={styles.exploreFigmaSectionTitle}>The flower collection</Text>
                      <Text style={styles.exploreFigmaSectionSub}>Thoughtfully gathered for you</Text>
                    </View>
                    <Text style={styles.exploreFigmaCount}>{visibleFlowers.length} BLOOMS</Text>
                  </View>
      
                  {visibleFlowers.length === 0 ? (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyEmoji}>🌱</Text>
                      <Text style={styles.emptyTitle}>No blooms found</Text>
                      <Text style={styles.emptyText}>Try another flower name or category.</Text>
                      <TouchableOpacity
                        style={styles.exploreFigmaReset}
                        onPress={() => { setSearch(''); setSelectedCategory('All'); }}
                      >
                        <Text style={styles.exploreFigmaResetText}>View all flowers</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <View style={styles.exploreFigmaGrid}>
                      {visibleFlowers.map((flower) => (
                        <FlowerCard
                          key={flower.id}
                          flower={flower}
                          isFavorite={favorites.includes(flower.id)}
                          onPress={() => openFlowerDetails(flower)}
                          onToggleFavorite={() => toggleFavorite(flower.id)}
                        />
                      ))}
                    </View>
                  )}
      
                  <View style={styles.exploreFigmaBotanist}>
                    <View style={styles.exploreFigmaBotanistCopy}>
                      <Text style={styles.exploreFigmaBotanistEyebrow}>SMART BOTANIST</Text>
                      <Text style={styles.exploreFigmaBotanistTitle}>Curious about a flower?</Text>
                      <Text style={styles.exploreFigmaBotanistText}>Take a photo and discover its name and care routine.</Text>
                      <TouchableOpacity style={styles.exploreFigmaBotanistButton} onPress={openIdentify}>
                        <Text style={styles.exploreFigmaBotanistButtonText}>◎  Identify a flower</Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.exploreFigmaBotanistArt}>🌷</Text>
                  </View>
                  <View style={styles.exploreFigmaFooter}>
                    <Text style={styles.exploreFigmaFooterTitle}>Let your little garden grow</Text>
                    <Text style={styles.exploreFigmaFooterText}>Discover, learn and care for the flowers you love.</Text>
                  </View>
                </>
  );
}
