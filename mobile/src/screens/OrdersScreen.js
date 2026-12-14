import React from 'react';
import { themeInlineColor } from '../theme/createThemedStyles';
import { Image, Text, TouchableOpacity, View } from 'react-native';

// Customer order history and progress screen.
export default function OrdersScreen({ orders, ordersLoading, setActiveTab, isDarkMode = false }) {
  return (
      <View style={{ backgroundColor: themeInlineColor('#FFF0E9', 'backgroundColor', isDarkMode), marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 24, minHeight: 560 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
                    <View>
                      <Text style={{ color: themeInlineColor('#714F57', 'color', isDarkMode), fontSize: 19, fontFamily: 'serif', fontStyle: 'italic' }}>BloomSpace</Text>
                      <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, letterSpacing: 1.2, marginTop: 3 }}>FLOWERS WITH LOVE</Text>
                    </View>
                    <View style={{ width: 38, height: 38, borderRadius: 20, backgroundColor: themeInlineColor('#F9DCD5', 'backgroundColor', isDarkMode), alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: themeInlineColor('#A66F78', 'color', isDarkMode), fontSize: 18 }}>✿</Text>
                    </View>
                  </View>
      
                  <View style={{ marginBottom: 17 }}>
                    <Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 8, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 }}>YOUR BLOOMSPACE ORDERS</Text>
                    <Text style={{ color: themeInlineColor('#714F57', 'color', isDarkMode), fontSize: 27, lineHeight: 34, fontWeight: '700', fontFamily: 'serif' }}>
                      Your blooms, every step of the way
                    </Text>
                    <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 10, lineHeight: 16, marginTop: 7 }}>
                      Check the latest status of your flower order requests.
                    </Text>
                  </View>
      
                  {ordersLoading && orders.length === 0 ? (
                    <View style={{ backgroundColor: themeInlineColor('rgba(255,251,248,0.95)', 'backgroundColor', isDarkMode), borderRadius: 17, padding: 24, alignItems: 'center' }}>
                      <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 11 }}>Loading your saved orders…</Text>
                    </View>
                  ) : orders.length === 0 ? (
                    <View style={{ backgroundColor: themeInlineColor('rgba(255,251,248,0.95)', 'backgroundColor', isDarkMode), borderRadius: 17, borderWidth: 1, borderColor: themeInlineColor('#F0DDD6', 'borderColor', isDarkMode), padding: 24, alignItems: 'center', marginTop: 8 }}>
                      <Text style={{ fontSize: 42, marginBottom: 10 }}>📦</Text>
                      <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 17, fontWeight: '700', fontFamily: 'serif' }}>No orders yet</Text>
                      <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 7 }}>
                        Your submitted order requests will appear here. Choose your favourite blooms to get started.
                      </Text>
                      <TouchableOpacity style={{ backgroundColor: themeInlineColor('#875D64', 'backgroundColor', isDarkMode), borderRadius: 11, paddingHorizontal: 18, paddingVertical: 12, marginTop: 17 }} onPress={() => setActiveTab('Explore')}>
                        <Text style={{ color: themeInlineColor('#FFFFFF', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>Explore flowers  →</Text>
                      </TouchableOpacity>
                    </View>
                  ) : orders.map((order) => (
                    <View key={order.id} style={{ backgroundColor: themeInlineColor('rgba(255,251,248,0.96)', 'backgroundColor', isDarkMode), borderRadius: 17, borderWidth: 1, borderColor: themeInlineColor('#F0DDD6', 'borderColor', isDarkMode), padding: 15, marginBottom: 15 }}>
                      <View style={{ marginBottom: 15 }}>
                        <View style={{ alignSelf: 'flex-start', backgroundColor: themeInlineColor('#F8E5DF', 'backgroundColor', isDarkMode), borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, marginBottom: 10 }}>
                          <Text style={{ color: themeInlineColor('#95656B', 'color', isDarkMode), fontSize: 8, fontWeight: '800' }}>{'●  ' + (order.status || 'REQUEST RECEIVED').toUpperCase()}</Text>
                        </View>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 17, fontWeight: '700', fontFamily: 'serif' }}>Your order request is with us</Text>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9, marginTop: 5 }}>Order {order.id}  ·  {new Date(order.createdAt).toLocaleDateString()}</Text>
                      </View>
      
                      <View style={{ borderTopWidth: 1, borderTopColor: themeInlineColor('#F1E4DE', 'borderTopColor', isDarkMode), paddingTop: 14, paddingBottom: 5 }}>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 13, fontWeight: '800', marginBottom: 13 }}>A little journey to you</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                          <View style={{ width: 29, height: 29, borderRadius: 16, backgroundColor: themeInlineColor('#875D64', 'backgroundColor', isDarkMode), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: themeInlineColor('#FFFFFF', 'color', isDarkMode), fontSize: 13 }}>✓</Text></View>
                          <View style={{ flex: 1, paddingTop: 2 }}>
                            <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>Request received</Text>
                            <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 3 }}>Your order details have been saved.</Text>
                          </View>
                          <Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 8 }}>Done</Text>
                        </View>
                        <View style={{ marginLeft: 14, height: 17, borderLeftWidth: 2, borderLeftColor: themeInlineColor('#E8C9C5', 'borderLeftColor', isDarkMode) }} />
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                          <View style={{ width: 29, height: 29, borderRadius: 16, borderWidth: 1.5, borderColor: themeInlineColor('#D9B8B5', 'borderColor', isDarkMode), backgroundColor: themeInlineColor('#FFF8F4', 'backgroundColor', isDarkMode), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 12 }}>2</Text></View>
                          <View style={{ flex: 1, paddingTop: 2 }}>
                            <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '700' }}>Availability and price confirmation</Text>
                            <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 3 }}>Pending confirmation by BloomSpace.</Text>
                          </View>
                          <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8 }}>Pending</Text>
                        </View>
                        <View style={{ marginLeft: 14, height: 17, borderLeftWidth: 2, borderLeftColor: themeInlineColor('#E8C9C5', 'borderLeftColor', isDarkMode) }} />
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                          <View style={{ width: 29, height: 29, borderRadius: 16, borderWidth: 1.5, borderColor: themeInlineColor('#D9B8B5', 'borderColor', isDarkMode), backgroundColor: themeInlineColor('#FFF8F4', 'backgroundColor', isDarkMode), alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 12 }}>3</Text></View>
                          <View style={{ flex: 1, paddingTop: 2 }}>
                            <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '700' }}>Preparation and delivery</Text>
                            <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 3 }}>Starts after the order is confirmed.</Text>
                          </View>
                          <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8 }}>Pending</Text>
                        </View>
                      </View>
      
                      <View style={{ borderTopWidth: 1, borderTopColor: themeInlineColor('#F1E4DE', 'borderTopColor', isDarkMode), marginTop: 14, paddingTop: 13 }}>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 12, fontWeight: '800', marginBottom: 10 }}>Your flowers</Text>
                        {order.items.map((item) => (
                          <View key={item.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                            <Image source={{ uri: item.image }} style={{ width: 54, height: 54, borderRadius: 9, backgroundColor: themeInlineColor('#F3DED7', 'backgroundColor', isDarkMode) }} />
                            <View style={{ flex: 1 }}>
                              <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>{item.name}</Text>
                              <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, marginTop: 4 }}>Quantity: {item.quantity}</Text>
                            </View>
                            <Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 8, fontWeight: '700' }}>Quote pending</Text>
                          </View>
                        ))}
                      </View>
      
                      <View style={{ backgroundColor: themeInlineColor('#FFF5F0', 'backgroundColor', isDarkMode), borderRadius: 12, padding: 12, marginTop: 3 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 7 }}>
                          <Text style={{ fontSize: 15, marginRight: 8 }}>📍</Text>
                          <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>Delivery details</Text>
                        </View>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9, lineHeight: 15 }}>{order.deliveryMethod}</Text>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 9, lineHeight: 15 }}>{order.address}</Text>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9, lineHeight: 15 }}>Contact: {order.phone}</Text>
                      </View>
      
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 13 }}>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9 }}>Payment preference</Text>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 9, fontWeight: '700', flexShrink: 1, textAlign: 'right' }}>{order.paymentMethod}</Text>
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9 }}>Order total</Text>
                        <Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 9, fontWeight: '800' }}>Price to be confirmed</Text>
                      </View>
                      {order.note ? <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 10 }}>Note: {order.note}</Text> : null}
                      <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 13 }}>
                        This order request is saved securely in your BloomSpace account. Live delivery updates will be added to the order management system.
                      </Text>
                    </View>
                  ))}
                </View>
  );
}
