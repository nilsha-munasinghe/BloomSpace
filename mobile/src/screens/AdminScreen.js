import React from 'react';
import { Alert, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { authenticatedApiFetch } from '../lib/api-client';

// Admin tools for floral service requests, flower catalogue, and customer orders.
export default function AdminScreen({ setActiveTab, adminBookings, adminSavingBookingId, updateAdminBookingStatus, startNewAdminFlower, adminFlowerFormVisible, adminEditingFlowerId, adminFlowerForm, setAdminFlowerForm, adminSavingFlower, saveAdminFlower, setAdminFlowerFormVisible, adminFlowers, editAdminFlower, removeAdminFlower, adminOrdersLoading, adminOrders, adminSavingOrderId, updateAdminOrderStatus }) {
  return (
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
  );
}
