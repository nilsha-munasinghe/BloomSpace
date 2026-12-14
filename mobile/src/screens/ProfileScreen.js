import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';

// Customer profile, account shortcuts, and preferences screen.
const themeColor = (value, property) => {
  const colors = {
    backgroundColor: { '#FFF0E9': '#211B22', '#FFFBF8': '#302630', 'rgba(255,251,248,0.96)': '#302630', 'rgba(255,251,248,0.7)': '#302630', '#F9DCD5': '#493743', '#F8E2DE': '#493743', '#F8EBD2': '#493743', '#E9D9D5': '#493743' },
    color: { '#714F57': '#F2EAF0', '#A18483': '#C0AEBB', '#76565B': '#F2EAF0', '#A66F78': '#D79AB1', '#B99A9A': '#BCAAB7', '#B17F82': '#D6A6B4', '#B4777F': '#D79AB1' },
    borderColor: { '#F0DDD6': '#51434D', '#C9878D': '#B9829D', '#F1E4DE': '#51434D', '#E7C8C5': '#51434D' },
    borderBottomColor: { '#F1E4DE': '#51434D' },
  };
  return colors[property]?.[value] || value;
};

export default function ProfileScreen({ authUser, adminAccess, setActiveTab, openAuth, signOut, isDarkMode = false, onToggleDarkMode }) {
  return (
      <View style={{ backgroundColor: themeColor('#FFF0E9', 'backgroundColor'), marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 26 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                    <View>
                      <Text style={{ color: themeColor('#714F57', 'color'), fontSize: 19, fontFamily: 'serif', fontStyle: 'italic' }}>BloomSpace</Text>
                      <Text style={{ color: themeColor('#A18483', 'color'), fontSize: 8, letterSpacing: 1.4, marginTop: 3 }}>YOUR LITTLE FLOWER WORLD</Text>
                    </View>
                    <TouchableOpacity onPress={() => Alert.alert('Notifications', 'Your BloomSpace notifications will appear here when available.')} style={{ width: 40, height: 40, borderRadius: 22, backgroundColor: themeColor('#F9DCD5', 'backgroundColor'), alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: themeColor('#A66F78', 'color'), fontSize: 19 }}>♧</Text>
                      <View style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: themeColor('#C77F86', 'backgroundColor') }} />
                    </TouchableOpacity>
                  </View>
                  <Text style={{ color: themeColor('#B17F82', 'color'), fontSize: 8, letterSpacing: 1.7, fontWeight: '800', marginBottom: 7 }}>A SPACE THAT GROWS WITH YOU</Text>
                  <Text style={{ color: themeColor('#714F57', 'color'), fontSize: 29, lineHeight: 36, fontWeight: '700', fontFamily: 'serif', marginBottom: 16 }}>Your space</Text>
      
                  <View style={{ backgroundColor: themeColor('rgba(255,251,248,0.96)', 'backgroundColor'), borderRadius: 17, borderWidth: 1, borderColor: themeColor('#F0DDD6', 'borderColor'), padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
                    <View style={{ width: 54, height: 54, borderRadius: 28, backgroundColor: themeColor('#F8E2DE', 'backgroundColor'), alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <Text style={{ color: themeColor('#A66F78', 'color'), fontSize: 23, fontWeight: '700' }}>{authUser ? (authUser.fullName || 'B').trim().charAt(0).toUpperCase() : '🌸'}</Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text numberOfLines={1} style={{ color: themeColor('#76565B', 'color'), fontSize: 13, fontWeight: '800' }}>{authUser ? authUser.fullName : 'Welcome, flower lover!'}</Text>
                      <Text numberOfLines={1} style={{ color: themeColor('#A18483', 'color'), fontSize: 9, marginTop: 5 }}>{authUser ? authUser.email : 'Sign in to make BloomSpace yours'}</Text>
                    </View>
                    <TouchableOpacity onPress={() => authUser ? Alert.alert('Edit profile', 'Profile editing will be available in a future update.') : openAuth('login')} style={{ borderWidth: 1, borderColor: themeColor('#C9878D', 'borderColor'), borderRadius: 9, paddingHorizontal: 10, paddingVertical: 8, marginLeft: 8 }}>
                      <Text style={{ color: themeColor('#A66F78', 'color'), fontSize: 9, fontWeight: '700' }}>{authUser ? 'Edit' : 'Sign in'}</Text>
                    </TouchableOpacity>
                  </View>
      
                  <View style={{ backgroundColor: themeColor('rgba(255,251,248,0.96)', 'backgroundColor'), borderRadius: 17, borderWidth: 1, borderColor: themeColor('#F0DDD6', 'borderColor'), paddingVertical: 5, paddingHorizontal: 13, marginBottom: 17 }}>
                    {[
                      ...(adminAccess ? [{ icon: '🛠️', label: 'Admin order management', action: () => setActiveTab('Admin') }] : []),
                      { icon: '📦', label: 'My orders', action: () => setActiveTab('Orders') },
                      { icon: '♡', label: 'Favourites', action: () => setActiveTab('Favorites') },
                      { icon: '📍', label: 'Delivery addresses', action: () => Alert.alert('Delivery addresses', 'Your saved delivery addresses will be available here in a future update.') },
                      { icon: '💳', label: 'Payment methods', action: () => Alert.alert('Payment methods', 'Payment options are selected during checkout. Saved payment methods are not available yet.') },
                    ].map((item, index) => (
                      <TouchableOpacity key={item.label} onPress={item.action} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center', borderBottomWidth: index === 3 ? 0 : 1, borderBottomColor: themeColor('#F1E4DE', 'borderBottomColor') }}>
                        <Text style={{ color: themeColor('#B4777F', 'color'), fontSize: 19, width: 35 }}>{item.icon}</Text>
                        <Text style={{ color: themeColor('#76565B', 'color'), fontSize: 11, fontWeight: '700', flex: 1 }}>{item.label}</Text>
                        <Text style={{ color: themeColor('#B99A9A', 'color'), fontSize: 23 }}>›</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
      
                  <View style={{ backgroundColor: themeColor('rgba(255,251,248,0.96)', 'backgroundColor'), borderRadius: 17, borderWidth: 1, borderColor: themeColor('#F0DDD6', 'borderColor'), padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 17 }}>
                    <View style={{ width: 36, height: 36, borderRadius: 19, backgroundColor: themeColor('#F8EBD2', 'backgroundColor'), alignItems: 'center', justifyContent: 'center', marginRight: 11 }}>
                      <Text style={{ fontSize: 17 }}>🌙</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: themeColor('#76565B', 'color'), fontSize: 11, fontWeight: '700' }}>Dark mode</Text>
                      <Text style={{ color: themeColor('#A18483', 'color'), fontSize: 9, marginTop: 4 }}>{isDarkMode ? 'Dark botanical theme is on' : 'A softer view for evening browsing'}</Text>
                    </View>
                    <TouchableOpacity onPress={onToggleDarkMode} accessibilityRole="switch" accessibilityState={{ checked: isDarkMode }} accessibilityLabel="Toggle dark mode" style={{ width: 42, height: 24, borderRadius: 14, backgroundColor: themeColor('#E9D9D5', 'backgroundColor'), justifyContent: 'center', paddingHorizontal: 3 }}>
                      <View style={{ width: 18, height: 18, borderRadius: 10, backgroundColor: '#FFFFFF', alignSelf: isDarkMode ? 'flex-end' : 'flex-start' }} />
                    </TouchableOpacity>
                  </View>
      
                  <View style={{ backgroundColor: themeColor('rgba(255,251,248,0.96)', 'backgroundColor'), borderRadius: 17, borderWidth: 1, borderColor: themeColor('#F0DDD6', 'borderColor'), paddingHorizontal: 13, marginBottom: 17 }}>
                    <TouchableOpacity onPress={() => Alert.alert('Help & support', 'Please contact the BloomSpace team for help with your flower requests. Support messaging will be added in a future update.')} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ color: themeColor('#B4777F', 'color'), fontSize: 19, width: 35 }}>💬</Text>
                      <Text style={{ color: themeColor('#76565B', 'color'), fontSize: 11, fontWeight: '700', flex: 1 }}>Help & support</Text>
                      <Text style={{ color: themeColor('#B99A9A', 'color'), fontSize: 23 }}>›</Text>
                    </TouchableOpacity>
                  </View>
      
                  {authUser ? (
                    <TouchableOpacity onPress={signOut} style={{ minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: themeColor('#E7C8C5', 'borderColor'), alignItems: 'center', justifyContent: 'center', backgroundColor: themeColor('rgba(255,251,248,0.7)', 'backgroundColor') }}>
                      <Text style={{ color: themeColor('#B66F78', 'color'), fontSize: 11, fontWeight: '800' }}>Sign out</Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => openAuth('login')} style={{ minHeight: 48, borderRadius: 12, backgroundColor: themeColor('#875D64', 'backgroundColor'), alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ color: themeColor('#FFFFFF', 'color'), fontSize: 11, fontWeight: '800' }}>Sign in / Create account</Text>
                    </TouchableOpacity>
                  )}
                  <Text style={{ color: themeColor('#B17F82', 'color'), fontSize: 8, letterSpacing: 1.2, textAlign: 'center', marginTop: 20 }}>BLOOMSPACE  •  GROW SOMETHING BEAUTIFUL ✿</Text>
                </View>
  );
}
