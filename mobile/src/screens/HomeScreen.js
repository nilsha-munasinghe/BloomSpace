import React from 'react';
import { Image, ImageBackground, Text, TextInput, TouchableOpacity, View } from 'react-native';

// BloomSpace home screen with flower discovery, occasions, weather and care shortcuts.
export default function HomeScreen({ setActiveTab, cartItems, visibleFlowers, search, setSearch, favorites, openFlowerDetails, toggleFavorite, openIdentify, weather, weatherCity, setWeatherCity, weatherLoading, weatherError, styles }) {
  return (
      <View style={styles.homeScene}>
                  <View pointerEvents="none" style={styles.homeBotanicalTopLeft}>
                    <Text style={styles.homeBranchText}>╲</Text>
                    <Text style={styles.homeLeafText}>🌿  🍃</Text>
                    <Text style={styles.homePetalText}>🌸</Text>
                  </View>
                  <View pointerEvents="none" style={styles.homeBotanicalTopRight}>
                    <Text style={styles.homeLeafText}>🍃  🌿</Text>
                    <Text style={styles.homePetalText}>🌸  ✿</Text>
                  </View>
                  <View pointerEvents="none" style={styles.homeBotanicalBottomLeft}>
                    <Text style={styles.homeLeafText}>🌿</Text>
                    <Text style={styles.homePetalText}>✿  🌸</Text>
                  </View>
                  <View pointerEvents="none" style={styles.homeBotanicalBottomRight}>
                    <Text style={styles.homeLeafText}>🍃  🌿</Text>
                    <Text style={styles.homePetalText}>🌸</Text>
                  </View>
                  <View style={styles.homeNewContent}>
                    <View style={styles.homeNewHeader}>
                      <View style={styles.homeNewBrand}>
                        <View style={styles.homeNewBrandMark}><Text style={styles.homeNewBrandMarkText}>✿</Text></View>
                        <View>
                          <Text style={styles.homeNewBrandName}>BloomSpace</Text>
                          <Text style={styles.homeNewBrandCaption}>FLOWERS • GIFTS • CARE</Text>
                        </View>
                      </View>
                      <View style={styles.homeNewHeaderActions}>
                        <TouchableOpacity style={styles.homeNewIconButton} onPress={() => setActiveTab('Profile')}>
                          <Text style={styles.homeNewHeaderIcon}>♙</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.homeNewIconButton} onPress={() => setActiveTab('Cart')}>
                          <Text style={styles.homeNewHeaderIcon}>♡</Text>
                          {cartItems.length > 0 ? <View style={styles.homeNewCartDot}/> : null}
                        </TouchableOpacity>
                      </View>
                    </View>
      
                    <View style={styles.homeNewWelcome}>
                      <Text style={styles.homeNewGreeting}>A LITTLE BLOOM FOR YOUR DAY</Text>
                      <Text style={styles.homeNewWelcomeTitle}>Welcome back!</Text>
                      <Text style={styles.homeNewWelcomeText}>Find something beautiful to make today bloom.</Text>
                    </View>
      
                    <TouchableOpacity activeOpacity={0.9} style={styles.homeNewSearch} onPress={() => setActiveTab('Explore')}>
                      <Text style={styles.homeNewSearchIcon}>⌕</Text>
                      <Text style={styles.homeNewSearchPlaceholder}>Search flowers, plants, bouquets</Text>
                      <Text style={styles.homeNewSearchAction}>↗</Text>
                    </TouchableOpacity>
      
                    <View style={styles.homeNewHeroCard}>
                      <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1623406795110-99f1c4325084?auto=format&fit=crop&w=1200&q=85' }}
                        style={styles.homeNewHeroImage}
                        imageStyle={styles.homeNewHeroImageStyle}
                      >
                        <View style={styles.homeNewHeroShade}>
                          <Text style={styles.homeNewHeroEyebrow}>A FRESH START, IN FLOWER</Text>
                          <Text style={styles.homeNewHeroTitle}>Fresh blooms for</Text>
                          <Text style={styles.homeNewHeroTitle}>your brightest days</Text>
                          <Text style={styles.homeNewHeroText}>Thoughtful flowers, gathered with care.</Text>
                          <TouchableOpacity style={styles.homeNewHeroButton} onPress={() => setActiveTab('Explore')}>
                            <Text style={styles.homeNewHeroButtonText}>Shop Now  →</Text>
                          </TouchableOpacity>
                        </View>
                      </ImageBackground>
                    </View>
      
                    <View style={styles.homeNewSectionHeading}>
                      <View>
                        <Text style={styles.homeNewSectionTitle}>Shop by occasion</Text>
                        <Text style={styles.homeNewSectionSub}>Flowers for life's special moments</Text>
                      </View>
                      <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>See all  ›</Text></TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeNewOccasionRow}>
                      {[
                        ['🎁', 'Birthday', '#FBE2DE'],
                        ['💗', 'Valentine’s', '#F8DDE3'],
                        ['💍', 'Wedding', '#F3E5D9'],
                        ['🎓', 'Graduation', '#E9E9DF'],
                        ['🪴', 'Indoor plants', '#E3EBDD'],
                      ].map(([icon, label, color]) => (
                        <TouchableOpacity key={label} style={[styles.homeNewOccasionCard, { backgroundColor: color }]} onPress={() => setActiveTab('Explore')}>
                          <Text style={styles.homeNewOccasionIcon}>{icon}</Text>
                          <Text style={styles.homeNewOccasionLabel}>{label}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
      
                    <View style={styles.homeNewSectionHeading}>
                      <View>
                        <Text style={styles.homeNewSectionTitle}>Bouquets & gifts</Text>
                        <Text style={styles.homeNewSectionSub}>Little details, made with love</Text>
                      </View>
                      <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>View all  ›</Text></TouchableOpacity>
                    </View>
                    <View style={styles.homeNewGiftGrid}>
                      {[
                        ['https://images.unsplash.com/photo-1680169246582-05d9e7b65dc3?w=700', 'Custom bouquets', 'Your colours, your way'],
                        ['https://images.unsplash.com/photo-1516065805677-aa38fd876925?w=700', 'Gift packages', 'A little joy, wrapped'],
                      ].map(([uri, title, subtitle]) => (
                        <TouchableOpacity key={title} style={styles.homeNewGiftCard} onPress={() => setActiveTab('Explore')}>
                          <Image source={{ uri }} style={styles.homeNewGiftImage}/>
                          <View style={styles.homeNewGiftCopy}>
                            <Text style={styles.homeNewGiftTitle}>{title}</Text>
                            <Text style={styles.homeNewGiftSubtitle}>{subtitle}</Text>
                            <Text style={styles.homeNewGiftLink}>View details  ›</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <TouchableOpacity style={styles.homeNewWreathCard} onPress={() => setActiveTab('Explore')}>
                      <Image source={{ uri: 'https://images.unsplash.com/photo-1588350350703-fddbfc5cfaf6?w=300' }} style={styles.homeNewWreathImage}/>
                      <View style={styles.homeNewWreathCopy}>
                        <Text style={styles.homeNewGiftTitle}>Wreaths & keepsakes</Text>
                        <Text style={styles.homeNewGiftSubtitle}>Thoughtful finishing touches</Text>
                      </View>
                      <Text style={styles.homeNewWreathArrow}>›</Text>
                    </TouchableOpacity>
      
                    <View style={styles.homeNewSectionHeading}>
                      <View>
                        <Text style={styles.homeNewSectionTitle}>Popular flowers</Text>
                        <Text style={styles.homeNewSectionSub}>Loved for their colour and character</Text>
                      </View>
                      <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>Explore  ›</Text></TouchableOpacity>
                    </View>
                    {visibleFlowers.length === 0 ? (
                      <View style={styles.emptyState}><Text style={styles.emptyEmoji}>🌱</Text><Text style={styles.emptyTitle}>No blooms found</Text><Text style={styles.emptyText}>Try another search.</Text></View>
                    ) : (
                      <View style={styles.homeNewFlowerGrid}>
                        {visibleFlowers.slice(0, 4).map((flower) => {
                          const isFavorite = favorites.includes(flower.id);
                          return (
                            <View key={flower.id} style={styles.homeNewFlowerCard}>
                              <TouchableOpacity activeOpacity={0.9} style={styles.homeNewFlowerImageWrap} onPress={() => openFlowerDetails(flower)}>
                                <Image source={{ uri: flower.image }} style={styles.homeNewFlowerImage}/>
                                <TouchableOpacity style={[styles.homeNewFavoriteButton, isFavorite && styles.homeNewFavoriteActive]} onPress={() => toggleFavorite(flower.id)}>
                                  <Text style={styles.homeNewFavoriteText}>{isFavorite ? '♥' : '♡'}</Text>
                                </TouchableOpacity>
                              </TouchableOpacity>
                              <TouchableOpacity style={styles.homeNewFlowerCopy} onPress={() => openFlowerDetails(flower)}>
                                <Text style={styles.homeNewFlowerName}>{flower.name}</Text>
                                <Text style={styles.homeNewFlowerSubtitle}>{flower.subtitle}</Text>
                                <Text style={styles.homeNewFlowerLink}>View flower  ›</Text>
                              </TouchableOpacity>
                              <TouchableOpacity style={styles.homeNewAddButton} onPress={() => addToCart(flower)}><Text style={styles.homeNewAddButtonText}>＋ Add to basket</Text></TouchableOpacity>
                            </View>
                          );
                        })}
                      </View>
                    )}
      
                    <View style={styles.homeNewAiCard}>
                      <View style={styles.homeNewAiCopy}>
                        <Text style={styles.homeNewAiEyebrow}>SMART BOTANIST</Text>
                        <Text style={styles.homeNewAiTitle}>Curious what’s blooming?</Text>
                        <Text style={styles.homeNewAiText}>Take a photo or upload one to discover a flower’s name and care routine.</Text>
                        <TouchableOpacity style={styles.homeNewAiButton} onPress={openIdentify}><Text style={styles.homeNewAiButtonText}>◎  Identify a flower</Text></TouchableOpacity>
                      </View>
                      <Text style={styles.homeNewAiArt}>🌸</Text>
                    </View>
      
                    <View style={styles.homeNewWeatherCard}>
                      <View style={styles.homeNewWeatherIcon}><Text style={styles.homeNewWeatherEmoji}>☀</Text></View>
                      <View style={styles.homeNewWeatherCopy}>
                        <Text style={styles.homeNewWeatherEyebrow}>WEATHER & FLOWER CARE</Text>
                        <Text style={styles.homeNewWeatherTitle}>{weather ? Math.round(weather.current.temperature_2m) + '° · ' + getWeatherDescription(weather.current.weather_code) : 'A little care goes a long way'}</Text>
                        <Text style={styles.homeNewWeatherText}>{weather ? getWeatherAdvice(weather.current).message : 'Check your local weather for simple tips to keep your flowers happy.'}</Text>
                        <View style={styles.homeNewWeatherSearch}>
                          <TextInput value={weatherCity} onChangeText={setWeatherCity} placeholder="Enter city or town" placeholderTextColor="#A78A91" style={styles.homeNewWeatherInput} onSubmitEditing={loadWeather}/>
                          <TouchableOpacity onPress={loadWeather} disabled={weatherLoading} style={styles.homeNewWeatherButton}><Text style={styles.homeNewWeatherButtonText}>{weatherLoading ? '...' : 'Check'}</Text></TouchableOpacity>
                        </View>
                        {weatherError ? <Text style={styles.homeNewWeatherError}>{weatherError}</Text> : null}
                      </View>
                    </View>
      
                    <View style={styles.homeNewSectionHeading}>
                      <View>
                        <Text style={styles.homeNewSectionTitle}>Our flower services</Text>
                        <Text style={styles.homeNewSectionSub}>Beautiful arrangements for every space</Text>
                      </View>
                    </View>
                    <View style={styles.homeNewServicesGrid}>
                      {[
                        ['💐', 'Flower bouquets', 'Made for your special moments'],
                        ['🎓', 'Graduation décor', 'Celebrate every achievement'],
                        ['💍', 'Wedding decorations', 'Make the day unforgettable'],
                        ['🎉', 'Party flower backdrops', 'A beautiful photo setting'],
                        ['🏨', 'Hotel flower supplies', 'Bring beauty to every stay'],
                        ['🌷', 'Special events', 'Floral styling with care'],
                      ].map(([icon, title, subtitle], index) => (
                        <TouchableOpacity key={title} style={[styles.homeNewServiceCard, { backgroundColor: index % 3 === 0 ? '#FBE5E0' : index % 3 === 1 ? '#F5E9E5' : '#EAF0E5' }]} onPress={() => setActiveTab('Services')}>
                          <Text style={styles.homeNewServiceIcon}>{icon}</Text>
                          <Text style={styles.homeNewServiceTitle}>{title}</Text>
                          <Text style={styles.homeNewServiceSubtitle}>{subtitle}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
      
                    <View style={styles.homeNewFooter}>
                      <Text style={styles.homeNewFooterFlower}>✿</Text>
                      <Text style={styles.homeNewFooterTitle}>A little garden of happiness</Text>
                      <Text style={styles.homeNewFooterText}>Fresh flowers, thoughtful gifts and everyday care.</Text>
                      <Text style={styles.homeNewFooterBrand}>BloomSpace  •  Let life bloom</Text>
                    </View>
                  </View>
                </View>
  );
}
