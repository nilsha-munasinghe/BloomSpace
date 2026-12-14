import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

// Customer profile, account shortcuts, and preferences screen.
export default function ProfileScreen({ authUser, adminAccess, setActiveTab, openAuth, signOut }) {
  return (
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
