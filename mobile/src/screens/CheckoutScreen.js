import React from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Checkout form for delivery and payment preferences.
export default function CheckoutScreen({ cartItems, setActiveTab, checkoutAddress, setCheckoutAddress, checkoutPhone, setCheckoutPhone, deliveryMethod, setDeliveryMethod, paymentMethod, setPaymentMethod, checkoutNote, setCheckoutNote, submitOrderRequest, styles }) {
  return (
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
  );
}
