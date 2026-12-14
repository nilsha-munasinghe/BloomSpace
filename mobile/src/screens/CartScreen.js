import React from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';

// Customer flower cart and quantity controls.
export default function CartScreen({ cartItems, setActiveTab, openFlowerDetails, updateCartQuantity, styles }) {
  return (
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
  );
}
