import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

// Customer profile, account shortcuts, and preferences screen
export default function ProfileScreen({ authUser, adminAccess, setActiveTab, openAuth, signOut }) {
  return (
      <Text style={styles.aiResultText}>No likely species were returned. Try a clearer close-up photo.</Text>
              )}
              <Text style={styles.aiDisclaimer}>AI suggestions are estimates. Check the flower details before relying on a match.</Text>
            </View>
          );
        };
      
        const selectTab = (tab) => {
          setActiveTab(tab);
          if (tab === 'Camera') {
            openIdentify();
          } else if (tab === 'Explore') {
            setSearch('');
            setSelectedCategory('All');
          } else if (tab === 'Home') {
            setSearch('');
            setSelectedCategory('All');
          }
        };
      
        return (
          <View style={styles.screen}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFF0E9" />
            <FloatingFlowerBackground />
            <ScrollView style={styles.pageScroll}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {activeTab === 'Home' ? (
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
              ) : activeTab === 'Explore' ? (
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
              ) : activeTab === 'Services' ? (
                <ServicesScreen
                  authUser={authUser}
                  bookingForm={bookingForm}
                  setBookingForm={setBookingForm}
                  bookingSubmitting={bookingSubmitting}
                  submitServiceBooking={submitServiceBooking}
                  openAuth={openAuth}
                  serviceBookingsLoading={serviceBookingsLoading}
                  serviceBookings={serviceBookings}
                />
              ) : activeTab === 'Cart' ? (
                <View style={styles.cartScene}>
                  <View pointerEvents="none" style={styles.cartBotanicalTopLeft}><Text style={styles.cartBranch}>╲</Text><Text style={styles.cartLeaf}>🌿 🍃</Text><Text style={styles.cartPetal}>🌸</Text></View>
                  <View pointerEvents="none" style={styles.cartBotanicalTopRight}><Text style={styles.cartLeaf}>🍃 🌿</Text><Text style={styles.cartPetal}>✿ 🌸</Text></View>
                  <View pointerEvents="none" style={styles.cartBotanicalBottomLeft}><Text style={styles.cartLeaf}>🌿</Text><Text style={styles.cartPetal}>✿ 🌸</Text></View>
                  <View pointerEvents="none" style={styles.cartBotanicalBottomRight}><Text style={styles.cartLeaf}>🍃 🌿</Text><Text style={styles.cartPetal}>🌸</Text></View>
                  <View style={styles.cartContent}>
                    <View style={styles.cartBrandRow}><View style={styles.cartBrandMark}><Text style={styles.cartBrandMarkText}>✿</Text></View><Text style={styles.cartBrandName}>BloomSpace</Text></View>
                    <View style={styles.cartIntro}>
                      <Text style={styles.cartEyebrow}>YOUR LITTLE COLLECTION</Text>
                      <Text style={styles.cartTitle}>Your flower cart</Text>
                      <Text style={styles.cartSubtitle}>A few lovely things, gathered for you.</Text>
                    </View>
                    {cartItems.length === 0 ? (
                      <View style={styles.cartEmptyCard}>
                        <Text style={styles.cartEmptyFlower}>🧺</Text>
                        <Text style={styles.cartEmptyTitle}>Your cart is waiting</Text>
                        <Text style={styles.cartEmptyText}>Explore the collection and add flowers you love.</Text>
                        <TouchableOpacity style={styles.cartCheckoutButton} onPress={() => setActiveTab('Explore')}><Text style={styles.cartCheckoutButtonText}>Explore flowers  →</Text></TouchableOpacity>
                      </View>
                    ) : (
                      <>
                        <View style={styles.cartItemsCard}>
                          {cartItems.map((item, index) => (
                            <View key={item.id} style={[styles.cartProductRow, index > 0 && styles.cartProductBorder]}>
                              <TouchableOpacity activeOpacity={0.9} onPress={() => openFlowerDetails(item)}><Image source={{ uri: item.image }} style={styles.cartProductImage}/></TouchableOpacity>
                              <View style={styles.cartProductCopy}>
                                <Text style={styles.cartProductName}>{item.name}</Text>
                                <Text style={styles.cartProductScientific}>{item.scientificName}</Text>
                                <Text style={styles.cartProductPrice}>Price confirmed at checkout</Text>
                                <View style={styles.cartQuantityControls}>
                                  <TouchableOpacity style={styles.cartQuantityButton} onPress={() => updateCartQuantity(item.id, -1)}><Text style={styles.cartQuantityButtonText}>−</Text></TouchableOpacity>
                                  <Text style={styles.cartQuantityValue}>{item.quantity}</Text>
                                  <TouchableOpacity style={styles.cartQuantityButton} onPress={() => updateCartQuantity(item.id, 1)}><Text style={styles.cartQuantityButtonText}>＋</Text></TouchableOpacity>
                                </View>
                              </View>
                              <TouchableOpacity style={styles.cartRemoveButton} onPress={() => updateCartQuantity(item.id, -item.quantity)}><Text style={styles.cartRemoveText}>×</Text></TouchableOpacity>
                            </View>
                          ))}
                        </View>
                        <View style={styles.cartSummaryCard}>
                          <Text style={styles.cartSummaryTitle}>Order summary</Text>
                          <View style={styles.cartSummaryRow}><Text style={styles.cartSummaryLabel}>Subtotal</Text><Text style={styles.cartSummaryValue}>Quote pending</Text></View>
                          <View style={styles.cartSummaryRow}><Text style={styles.cartSummaryLabel}>Delivery</Text><Text style={styles.cartSummaryValue}>Calculated at checkout</Text></View>
                          <View style={styles.cartSummaryDivider}/>
                          <View style={styles.cartSummaryRow}><Text style={styles.cartTotalLabel}>Total</Text><Text style={styles.cartTotalValue}>To be confirmed</Text></View>
                        </View>
                        <View style={styles.cartPromoRow}>
                          <View style={styles.cartPromoInput}><Text style={styles.cartPromoPlaceholder}>Gift or promo code</Text></View>
                          <TouchableOpacity style={styles.cartPromoButton} onPress={() => Alert.alert('Promo codes', 'Promo code support will be available after the checkout system is connected.')}><Text style={styles.cartPromoButtonText}>Apply</Text></TouchableOpacity>
                        </View>
                        <View style={styles.cartCareNote}><Text style={styles.cartCareIcon}>✿</Text><Text style={styles.cartCareText}>Every stem gets a little extra care.</Text></View>
                        <TouchableOpacity style={styles.cartCheckoutButton} onPress={() => setActiveTab('Checkout')}><Text style={styles.cartCheckoutButtonText}>Continue to checkout  →</Text></TouchableOpacity>
                      </>
                    )}
                  </View>
                </View>
              ) : activeTab === 'Checkout' ? (
                <View style={styles.checkoutScene}>
                  <View pointerEvents="none" style={styles.checkoutBotanicalTop}><Text style={styles.checkoutBotanicalLeaf}>🌿 🍃</Text><Text style={styles.checkoutBotanicalPetal}>🌸</Text></View>
                  <View pointerEvents="none" style={styles.checkoutBotanicalBottom}><Text style={styles.checkoutBotanicalLeaf}>🍃 🌿</Text><Text style={styles.checkoutBotanicalPetal}>✿</Text></View>
                  <View style={styles.checkoutContent}>
                    <View style={styles.checkoutHeader}>
                      <TouchableOpacity style={styles.checkoutBack} onPress={() => setActiveTab('Cart')}><Text style={styles.checkoutBackText}>‹</Text></TouchableOpacity>
                      <Text style={styles.checkoutHeaderTitle}>Checkout</Text>
                      <View style={styles.checkoutCount}><Text style={styles.checkoutCountText}>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text></View>
                    </View>
                    <Text style={styles.checkoutEyebrow}>ONE STEP CLOSER TO BLOOMING</Text>
                    <Text style={styles.checkoutMainTitle}>Complete your order</Text>
                    <Text style={styles.checkoutSubTitle}>Review your flowers and tell us where to deliver them.</Text>
      
                    <View style={styles.checkoutItemsCard}>
                      <Text style={styles.checkoutCardTitle}>Your flowers</Text>
                      {cartItems.length === 0 ? (
                        <Text style={styles.checkoutMuted}>Your cart is empty. Add some flowers before checkout.</Text>
                      ) : cartItems.map((item, index) => (
                        <View key={item.id} style={[styles.checkoutItemRow, index > 0 && styles.checkoutItemBorder]}>
                          <Image source={{ uri: item.image }} style={styles.checkoutItemImage} />
                          <View style={styles.checkoutItemCopy}>
                            <Text style={styles.checkoutItemName}>{item.name}</Text>
                            <Text style={styles.checkoutItemMeta}>{item.scientificName || 'Fresh ornamental flower'}</Text>
                            <Text style={styles.checkoutItemMeta}>Quantity: {item.quantity}</Text>
                          </View>
                          <Text style={styles.checkoutItemArrow}>›</Text>
                        </View>
                      ))}
                    </View>
      
                    <View style={styles.checkoutFormCard}>
                      <View style={styles.checkoutTitleRow}><View style={{flex:1}}><Text style={styles.checkoutCardTitle}>Shipping address</Text><Text style={styles.checkoutMuted}>Where should we send your blooms?</Text></View><Text style={styles.checkoutTitleIcon}>⌖</Text></View>
                      <Text style={styles.checkoutFieldLabel}>Delivery address</Text>
                      <TextInput value={checkoutAddress} onChangeText={setCheckoutAddress} placeholder="House number, street, town" placeholderTextColor="#B69A98" style={styles.checkoutNewInput} multiline />
                      <Text style={styles.checkoutFieldLabel}>Contact number</Text>
                      <TextInput value={checkoutPhone} onChangeText={setCheckoutPhone} placeholder="Your phone number" placeholderTextColor="#B69A98" style={styles.checkoutNewInput} keyboardType="phone-pad" />
                    </View>
      
                    <View style={styles.checkoutFormCard}>
                      <Text style={styles.checkoutCardTitle}>Delivery option</Text>
                      <Text style={styles.checkoutMuted}>Choose how you would like to receive your flowers.</Text>
                      {['Home delivery', 'Arrange collection'].map((option) => (
                        <TouchableOpacity key={option} style={[styles.checkoutNewOption, deliveryMethod === option && styles.checkoutNewOptionSelected]} onPress={() => setDeliveryMethod(option)}>
                          <Text style={styles.checkoutNewOptionIcon}>{option === 'Home delivery' ? '🚚' : '🌷'}</Text>
                          <Text style={styles.checkoutNewOptionText}>{option}</Text>
                          <Text style={styles.checkoutNewRadio}>{deliveryMethod === option ? '●' : '○'}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
      
                    <View style={styles.checkoutFormCard}>
                      <View style={styles.checkoutTitleRow}><View style={{flex:1}}><Text style={styles.checkoutCardTitle}>Payment preference</Text><Text style={styles.checkoutMuted}>Choose your preferred payment method.</Text></View><Text style={styles.checkoutTitleIcon}>♧</Text></View>
                      {['Cash on delivery', 'Bank transfer'].map((option) => (
                        <TouchableOpacity key={option} style={[styles.checkoutNewOption, paymentMethod === option && styles.checkoutNewOptionSelected]} onPress={() => setPaymentMethod(option)}>
                          <Text style={styles.checkoutNewOptionIcon}>{option === 'Cash on delivery' ? '💵' : '🏦'}</Text>
                          <Text style={styles.checkoutNewOptionText}>{option}</Text>
                          <Text style={styles.checkoutNewRadio}>{paymentMethod === option ? '●' : '○'}</Text>
                        </TouchableOpacity>
                      ))}
                      <Text style={styles.checkoutPaymentNote}>No payment is collected in the app at this stage. BloomSpace will share payment instructions after confirming your order.</Text>
                    </View>
      
                    <View style={styles.checkoutFormCard}>
                      <Text style={styles.checkoutCardTitle}>Special instructions</Text>
                      <Text style={styles.checkoutMuted}>Optional · Tell us about colours, occasion or delivery notes.</Text>
                      <TextInput value={checkoutNote} onChangeText={setCheckoutNote} placeholder="Write your note here..." placeholderTextColor="#B69A98" style={[styles.checkoutNewInput, styles.checkoutNewNote]} multiline />
                    </View>
      
                    <View style={styles.checkoutSummaryCard}>
                      <Text style={styles.checkoutCardTitle}>Order summary</Text>
                      <View style={styles.checkoutSummaryRow}><Text style={styles.checkoutMuted}>Flower items</Text><Text style={styles.checkoutSummaryValue}>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text></View>
                      <View style={styles.checkoutSummaryDivider} />
                      <View style={styles.checkoutSummaryRow}><Text style={styles.checkoutSummaryTotal}>Total</Text><Text style={styles.checkoutSummaryPending}>Price to be confirmed</Text></View>
                      <Text style={styles.checkoutPaymentNote}>Final prices, availability and delivery details will be confirmed by BloomSpace.</Text>
                    </View>
                    <TouchableOpacity style={[styles.checkoutPlaceOrder, cartItems.length === 0 && styles.checkoutPlaceOrderDisabled]} onPress={submitOrderRequest} disabled={cartItems.length === 0}>
                      <Text style={styles.checkoutPlaceOrderText}>Send order request  →</Text>
                    </TouchableOpacity>
                    <View style={styles.checkoutSecure}><Text style={styles.checkoutSecureIcon}>✿</Text><Text style={styles.checkoutSecureText}>Your details are handled with care.</Text></View>
                    <TouchableOpacity style={styles.backToCartButton} onPress={() => setActiveTab('Cart')}><Text style={styles.backToCartText}>Back to basket</Text></TouchableOpacity>
                  </View>
                </View>
              ) : activeTab === 'Orders' ? (
                <OrdersScreen orders={orders} ordersLoading={ordersLoading} setActiveTab={setActiveTab} />
              ) : activeTab === 'Admin' && adminAccess ? (
                <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 28, minHeight: 560 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.5, fontWeight: '800' }}>BLOOMSPACE MANAGEMENT</Text>
                      <Text style={{ color: '#714F57', fontSize: 27, fontWeight: '700', fontFamily: 'serif', marginTop: 5 }}>Order dashboard</Text>
                    </View>
                    <TouchableOpacity onPress={() => setActiveTab('Profile')} style={{ backgroundColor: '#F9DCD5', borderRadius: 12, paddingHorizontal: 13, paddingVertical: 10 }}>
                      <Text style={{ color: '#95656B', fontSize: 10, fontWeight: '800' }}>My space</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={{ color: '#A18483', fontSize: 10, lineHeight: 16, marginBottom: 15 }}>Review customer requests and update each order as it moves forward.</Text>
                  <View style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 13 }}>
                    <Text style={{ color: '#714F57', fontSize: 18, fontWeight: '700', fontFamily: 'serif' }}>Floral service requests</Text>
                    <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4, marginBottom: 10 }}>Review event, bouquet and hotel supply enquiries, then update their progress.</Text>
                    {adminBookings.length === 0 ? <Text style={{ color: '#A18483', fontSize: 9 }}>No service requests yet.</Text> : adminBookings.map((booking) => (
                      <View key={booking.id} style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', paddingTop: 10, marginTop: 7 }}>
                        <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{booking.serviceType} · {booking.id}</Text>
                        <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4 }}>{booking.eventDate} · {booking.venue}</Text>
                        <Text style={{ color: '#A18483', fontSize: 9 }}>Phone: {booking.phone} · Guests: {booking.guestCount}</Text>
                        {booking.colourTheme ? <Text style={{ color: '#A18483', fontSize: 9 }}>Theme: {booking.colourTheme}</Text> : null}
                        {booking.note ? <Text style={{ color: '#A18483', fontSize: 9, marginTop: 3 }}>Note: {booking.note}</Text> : null}
                        <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '800', marginTop: 6 }}>STATUS: {booking.status}</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 7 }}>
                          {['Contacting customer', 'Quote sent', 'Confirmed', 'Preparing', 'Completed', 'Cancelled'].map((status) => (
                            <TouchableOpacity key={status} disabled={adminSavingBookingId === booking.id || booking.status === status}
                              onPress={() => updateAdminBookingStatus(booking.id, status)}
                              style={{ borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7, backgroundColor: booking.status === status ? '#E7D8D2' : '#F8E5DF', opacity: adminSavingBookingId === booking.id ? 0.5 : 1 }}>
                              <Text style={{ color: '#95656B', fontSize: 7, fontWeight: '800' }}>{status}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                    ))}
                  </View>
      
                  <View style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginTop: 12 }}>
                    <Text style={{ color: '#714F57', fontSize: 18, fontWeight: '700', fontFamily: 'serif' }}>Flower catalogue</Text>
                    <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4, marginBottom: 12 }}>Add new flowers, update their care details, or hide flowers from customers.</Text>
                    <TouchableOpacity onPress={startNewAdminFlower} style={{ backgroundColor: '#875D64', borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginBottom: 12 }}>
                      <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>＋  Add a flower</Text>
                    </TouchableOpacity>
                    {adminFlowerFormVisible ? (
                      <View style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', paddingTop: 12, marginBottom: 14 }}>
                        <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', marginBottom: 10 }}>{adminEditingFlowerId ? 'Edit flower' : 'New flower details'}</Text>
                        {[
                          ['id', 'Flower ID (e.g. rose)'],
                          ['name', 'Flower name'],
                          ['subtitle', 'Short subtitle'],
                          ['scientificName', 'Scientific name'],
                          ['description', 'Description'],
                          ['sunlight', 'Sunlight needs'],
                          ['watering', 'Watering guide'],
                          ['care', 'Care tips'],
                          ['image', 'Image URL (HTTPS)'],
                        ].map(([key, placeholder]) => (
                          <TextInput key={key} value={adminFlowerForm[key]} editable={key !== 'id' || !adminEditingFlowerId}
                            onChangeText={(value) => setAdminFlowerForm((current) => ({ ...current, [key]: value }))}
                            placeholder={placeholder} placeholderTextColor="#B99A9A"
                            multiline={['description', 'watering', 'care'].includes(key)}
                            autoCapitalize={key === 'id' ? 'none' : 'sentences'}
                            style={{ borderWidth: 1, borderColor: '#EBD8D2', borderRadius: 9, paddingHorizontal: 11, paddingVertical: 10, color: '#76565B', fontSize: 10, marginBottom: 8, minHeight: ['description', 'watering', 'care'].includes(key) ? 65 : 40, textAlignVertical: 'top', backgroundColor: '#FFFFFF' }} />
                        ))}
                        <Text style={{ color: '#A18483', fontSize: 9, marginBottom: 7 }}>Category</Text>
                        <View style={{ flexDirection: 'row', gap: 7, marginBottom: 12 }}>
                          {['Indoor', 'Outdoor', 'Tropical'].map((category) => (
                            <TouchableOpacity key={category} onPress={() => setAdminFlowerForm((current) => ({ ...current, category }))} style={{ flex: 1, paddingVertical: 9, borderRadius: 8, alignItems: 'center', backgroundColor: adminFlowerForm.category === category ? '#875D64' : '#F8E5DF' }}>
                              <Text style={{ color: adminFlowerForm.category === category ? '#FFFFFF' : '#875D64', fontSize: 8, fontWeight: '800' }}>{category}</Text>
                            </TouchableOpacity>
                          ))}
                        </View>
                        <View style={{ flexDirection: 'row', gap: 8 }}>
                          <TouchableOpacity disabled={adminSavingFlower} onPress={saveAdminFlower} style={{ flex: 1, backgroundColor: '#875D64', borderRadius: 9, paddingVertical: 12, alignItems: 'center', opacity: adminSavingFlower ? 0.6 : 1 }}>
                            <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>{adminSavingFlower ? 'Saving…' : 'Save flower'}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity onPress={() => setAdminFlowerFormVisible(false)} style={{ paddingHorizontal: 14, justifyContent: 'center', borderRadius: 9, backgroundColor: '#F8E5DF' }}>
                            <Text style={{ color: '#875D64', fontSize: 10, fontWeight: '800' }}>Cancel</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ) : null}
                    {adminFlowers.map((flower) => (
                      <View key={flower.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#F1E4DE' }}>
                        {flower.image ? <Image source={{ uri: flower.image }} style={{ width: 43, height: 43, borderRadius: 9, marginRight: 10 }} /> : <View style={{ width: 43, height: 43, borderRadius: 9, backgroundColor: '#F8E5DF', marginRight: 10, alignItems: 'center', justifyContent: 'center' }}><Text>🌸</Text></View>}
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{flower.name}</Text>
                          <Text style={{ color: '#A18483', fontSize: 8, marginTop: 3 }}>{flower.category} · {flower.active === false ? 'Hidden' : 'Visible'}</Text>
                        </View>
                        <TouchableOpacity onPress={() => editAdminFlower(flower)} style={{ padding: 8 }}><Text style={{ color: '#95656B', fontSize: 9, fontWeight: '800' }}>Edit</Text></TouchableOpacity>
                        {flower.active !== false ? <TouchableOpacity onPress={() => removeAdminFlower(flower)} style={{ padding: 8 }}><Text style={{ color: '#B66F78', fontSize: 9, fontWeight: '800' }}>Hide</Text></TouchableOpacity> : null}
                      </View>
                    ))}
                  </View>
                  {adminOrdersLoading ? (
                    <View style={{ backgroundColor: '#FFFBF8', borderRadius: 15, padding: 22, alignItems: 'center' }}>
                      <Text style={{ color: '#76565B', fontSize: 11 }}>Loading customer orders…</Text>
                    </View>
                  ) : adminOrders.length === 0 ? (
                    <View style={{ backgroundColor: '#FFFBF8', borderRadius: 15, padding: 22, alignItems: 'center' }}>
                      <Text style={{ fontSize: 34, marginBottom: 8 }}>🌷</Text>
                      <Text style={{ color: '#76565B', fontSize: 15, fontWeight: '700' }}>No customer orders yet</Text>
                      <Text style={{ color: '#A18483', fontSize: 10, marginTop: 6 }}>New order requests will appear here.</Text>
                    </View>
                  ) : adminOrders.map((order) => (
                    <View key={order.id} style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 13 }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
                        <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', flex: 1 }}>{order.id}</Text>
                        <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '800' }}>{order.status}</Text>
                      </View>
                      <Text style={{ color: '#A18483', fontSize: 9, marginBottom: 8 }}>{new Date(order.createdAt).toLocaleString()}</Text>
                      {order.items.map((item) => (
                        <Text key={item.id} style={{ color: '#76565B', fontSize: 10, lineHeight: 17 }}>{item.name} × {item.quantity}</Text>
                      ))}
                      <View style={{ height: 1, backgroundColor: '#F1E4DE', marginVertical: 10 }} />
                      <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '700' }}>Customer delivery details</Text>
                      <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 5 }}>{order.address}</Text>
                      <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>Phone: {order.phone}</Text>
                      <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>Delivery: {order.deliveryMethod} · Payment: {order.paymentMethod}</Text>
                      {order.note ? <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 5 }}>Note: {order.note}</Text> : null}
                      <Text style={{ color: '#76565B', fontSize: 9, fontWeight: '800', marginTop: 13, marginBottom: 8 }}>UPDATE ORDER STATUS</Text>
                      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                        {['Confirmed', 'Preparing', 'Ready for collection', 'Out for delivery', 'Completed', 'Cancelled'].map((status) => (
                          <TouchableOpacity
                            key={status}
                            disabled={adminSavingOrderId === order.id || order.status === status}
                            onPress={() => updateAdminOrderStatus(order.id, status)}
                            style={{ borderRadius: 9, paddingHorizontal: 9, paddingVertical: 8, backgroundColor: order.status === status ? '#E7D8D2' : '#F8E5DF', opacity: adminSavingOrderId === order.id ? 0.5 : 1 }}
                          >
                            <Text style={{ color: '#95656B', fontSize: 8, fontWeight: '800' }}>{adminSavingOrderId === order.id && order.status !== status ? 'Saving…' : status}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  ))}
                  <TouchableOpacity onPress={() => {
                    authenticatedApiFetch('/api/admin/orders')
                      .then((result) => setAdminOrders(Array.isArray(result.orders) ? result.orders : []))
                      .catch((error) => Alert.alert('Refresh failed', error.message || 'Please try again.'));
                  }} style={{ alignItems: 'center', paddingVertical: 13 }}>
                    <Text style={{ color: '#95656B', fontSize: 10, fontWeight: '800' }}>↻  Refresh orders</Text>
                  </TouchableOpacity>
                </View>
              ) : activeTab === 'Favorites' ? (
                <FavoritesScreen favorites={favorites} visibleFlowers={visibleFlowers} openFlowerDetails={openFlowerDetails} toggleFavorite={toggleFavorite} setActiveTab={setActiveTab} styles={styles} />
              ) : activeTab === 'Camera' ? (
                <CameraScreen selectedImage={selectedImage} openIdentify={openIdentify} identifyFlower={identifyFlower} identifyLoading={identifyLoading} renderIdentificationResult={renderIdentificationResult} styles={styles} />
              ) : (
                <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 26 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <View>
                      <Text style={{ color: '#714F57', fontSize: 19, fontFamily: 'serif', fontStyle: 'italic' }}>BloomSpace</Text>
                      <Text style={{ color: '#A18483', fontSize: 8, letterSpacing: 1.4, marginTop: 3 }}>YOUR LITTLE FLOWER WORLD</Text>
                    </View>
                    <TouchableOpacity onPress={() => Alert.alert('Notifications', 'Your BloomSpace notifications will appear here when available.')} style={{ width: 40, height: 40, borderRadius: 22, backgroundColor: '#F9DCD5', alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: '#A66F78', fontSize: 19 }}>♧</Text>
                      <View style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: '#C77F86' }} />
                    </TouchableOpacity>
                  </View>
                  <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.7, fontWeight: '800', marginBottom: 7 }}>A SPACE THAT GROWS WITH YOU</Text>
                  <Text style={{ color: '#714F57', fontSize: 29, lineHeight: 36, fontWeight: '700', fontFamily: 'serif', marginBottom: 16 }}>Your space</Text>
      
                  <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
                    <View style={{ width: 54, height: 54, borderRadius: 28, backgroundColor: '#F8E2DE', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ color: '#A66F78', fontSize: 23, fontWeight: '700' }}>{authUser ? (authUser.fullName || 'B').trim().charAt(0).toUpperCase() : '🌸'}</Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text numberOfLines={1} style={{ color: '#76565B', fontSize: 13, fontWeight: '800' }}>{authUser ? authUser.fullName : 'Welcome, flower lover!'}</Text>
                      <Text numberOfLines={1} style={{ color: '#A18483', fontSize: 9, marginTop: 5 }}>{authUser ? authUser.email : 'Sign in to make BloomSpace yours'}</Text>
                    </View>
                    <TouchableOpacity onPress={() => authUser ? Alert.alert('Edit profile', 'Profile editing will be available in a future update.') : openAuth('login')} style={{ borderWidth: 1, borderColor: '#C9878D', borderRadius: 9, paddingHorizontal: 10, paddingVertical: 8, marginLeft: 8 }}>
                      <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '700' }}>{authUser ? 'Edit' : 'Sign in'}</Text>
                    </TouchableOpacity>
                  </View>
      
                  <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', paddingVertical: 5, paddingHorizontal: 13, marginBottom: 17 }}>
                    {[
                      ...(adminAccess ? [{ icon: '🛠️', label: 'Admin order management', action: () => setActiveTab('Admin') }] : []),
                      { icon: '📦', label: 'My orders', action: () => setActiveTab('Orders') },
                      { icon: '♡', label: 'Favourites', action: () => setActiveTab('Favorites') },
                      { icon: '📍', label: 'Delivery addresses', action: () => Alert.alert('Delivery addresses', 'Your saved delivery addresses will be available here in a future update.') },
                      { icon: '💳', label: 'Payment methods', action: () => Alert.alert('Payment methods', 'Payment options are selected during checkout. Saved payment methods are not available yet.') },
                    ].map((item, index) => (
                      <TouchableOpacity key={item.label} onPress={item.action} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center', borderBottomWidth: index === 3 ? 0 : 1, borderBottomColor: '#F1E4DE' }}>
                        <Text style={{ color: '#B4777F', fontSize: 19, width: 35 }}>{item.icon}</Text>
                        <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700', flex: 1 }}>{item.label}</Text>
                        <Text style={{ color: '#B99A9A', fontSize: 23 }}>›</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
      
                  <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 17 }}>
                    <View style={{ width: 36, height: 36, borderRadius: 19, backgroundColor: '#F8EBD2', alignItems: 'center', justifyContent: 'center', marginRight: 11 }}>
                      <Text style={{ fontSize: 17 }}>🌙</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700' }}>Dark mode</Text>
                      <Text style={{ color: '#A18483', fontSize: 9, marginTop: 4 }}>A softer view for evening browsing</Text>
                    </View>
                    <TouchableOpacity onPress={() => Alert.alert('Dark mode', 'Dark mode is not enabled yet. BloomSpace currently uses its light botanical theme.')} style={{ width: 42, height: 24, borderRadius: 14, backgroundColor: '#E9D9D5', justifyContent: 'center', paddingHorizontal: 3 }}>
                      <View style={{ width: 18, height: 18, borderRadius: 10, backgroundColor: '#FFFFFF' }} />
                    </TouchableOpacity>
                  </View>
      
                  <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', paddingHorizontal: 13, marginBottom: 17 }}>
                    <TouchableOpacity onPress={() => Alert.alert('Help & support', 'Please contact the BloomSpace team for help with your flower requests. Support messaging will be added in a future update.')} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ color: '#B4777F', fontSize: 19, width: 35 }}>💬</Text>
                      <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700', flex: 1 }}>Help & support</Text>
                      <Text style={{ color: '#B99A9A', fontSize: 23 }}>›</Text>
                    </TouchableOpacity>
                  </View>
      
                  {authUser ? (
                    <TouchableOpacity onPress={signOut} style={{ minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E7C8C5', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,251,248,0.7)' }}>
                      <Text style={{ color: '#B66F78', fontSize: 11, fontWeight: '800' }}>Sign out</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => openAuth('login')} style={{ minHeight: 48, borderRadius: 12, backgroundColor: '#875D64', alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>Sign in / Create account</Text>
                    </TouchableOpacity>
                  )}
                  <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.2, textAlign: 'center', marginTop: 20 }}>BLOOMSPACE  •  GROW SOMETHING BEAUTIFUL ✿</Text>
                </View>
              )
  );
}
