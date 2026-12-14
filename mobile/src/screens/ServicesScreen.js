import React from 'react';
import { themeInlineColor } from '../theme/createThemedStyles';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

// Floral service booking screen. Booking state and API actions remain in the app root.
export default function ServicesScreen({
  authUser,
  bookingForm,
  setBookingForm,
  bookingSubmitting,
  submitServiceBooking,
  openAuth,
  serviceBookingsLoading,
  serviceBookings,
  isDarkMode = false,
}) {
  return (
      <View style={{ backgroundColor: themeInlineColor('#FFF0E9', 'backgroundColor', isDarkMode), marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 30, minHeight: 600 }}>
                  <Text style={{ color: themeInlineColor('#B17F82', 'color', isDarkMode), fontSize: 9, letterSpacing: 1.6, fontWeight: '800' }}>BLOOMSPACE FLORAL STUDIO</Text>
                  <Text style={{ color: themeInlineColor('#714F57', 'color', isDarkMode), fontSize: 27, fontWeight: '700', fontFamily: 'serif', marginTop: 6 }}>Plan something beautiful</Text>
                  <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 10, lineHeight: 16, marginTop: 7, marginBottom: 16 }}>Request a custom bouquet, celebration flowers, a party backdrop or regular hotel floral supplies.</Text>
                  <View style={{ backgroundColor: themeInlineColor('#FFFBF8', 'backgroundColor', isDarkMode), borderRadius: 17, borderWidth: 1, borderColor: themeInlineColor('#F0DDD6', 'borderColor', isDarkMode), padding: 15 }}>
                    <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 13, fontWeight: '800', marginBottom: 10 }}>Choose your service</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                      {[
                        ['Custom bouquet', '💐'], ['Birthday', '🎂'], ['Graduation', '🎓'],
                        ['Wedding', '💍'], ['Wreath', '🌿'], ['Flower package', '🎁'],
                        ['Party backdrop', '🎉'], ['Hotel flowers', '🏨'], ['Other event', '🌷'],
                      ].map(([value, icon]) => (
                        <TouchableOpacity key={value} onPress={() => setBookingForm((current) => ({ ...current, serviceType: value }))}
                          style={{ width: '48%', borderRadius: 11, padding: 10, backgroundColor: bookingForm.serviceType === value ? themeInlineColor('#875D64', 'backgroundColor', isDarkMode) : themeInlineColor('#F8E8E2', 'backgroundColor', isDarkMode), borderWidth: 1, borderColor: bookingForm.serviceType === value ? themeInlineColor('#875D64', 'borderColor', isDarkMode) : themeInlineColor('#F0DDD6', 'borderColor', isDarkMode) }}>
                          <Text style={{ fontSize: 17 }}>{icon}</Text>
                          <Text style={{ color: bookingForm.serviceType === value ? themeInlineColor('#FFFFFF', 'color', isDarkMode) : themeInlineColor('#875D64', 'color', isDarkMode), fontSize: 9, fontWeight: '800', marginTop: 5 }}>{value}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                    <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 12, fontWeight: '800', marginTop: 18, marginBottom: 7 }}>Event details</Text>
                    {[
                      ['eventDate', 'Event date (YYYY-MM-DD)'],
                      ['venue', 'Venue / delivery location'],
                      ['phone', 'Contact number'],
                      ['guestCount', 'Guest count (if applicable)'],
                      ['colourTheme', 'Preferred colours / theme'],
                      ['note', 'Tell us what you have in mind'],
                    ].map(([key, placeholder]) => (
                      <TextInput key={key} value={bookingForm[key]} onChangeText={(value) => setBookingForm((current) => ({ ...current, [key]: value }))}
                        placeholder={placeholder} placeholderTextColor="#B99A9A"
                        keyboardType={key === 'guestCount' || key === 'phone' ? 'phone-pad' : 'default'}
                        multiline={key === 'note'} autoCapitalize="sentences"
                        style={{ borderWidth: 1, borderColor: themeInlineColor('#EBD8D2', 'borderColor', isDarkMode), borderRadius: 10, paddingHorizontal: 11, paddingVertical: 11, color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, marginTop: 8, minHeight: key === 'note' ? 76 : 43, textAlignVertical: 'top', backgroundColor: themeInlineColor('#FFFFFF', 'backgroundColor', isDarkMode) }} />
                    ))}
                    <TouchableOpacity onPress={submitServiceBooking} disabled={bookingSubmitting}
                      style={{ backgroundColor: themeInlineColor('#875D64', 'backgroundColor', isDarkMode), borderRadius: 11, paddingVertical: 14, alignItems: 'center', marginTop: 14, opacity: bookingSubmitting ? 0.6 : 1 }}>
                      <Text style={{ color: themeInlineColor('#FFFFFF', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>{bookingSubmitting ? 'Sending request…' : 'Send booking request  →'}</Text>
                    </TouchableOpacity>
                    <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 8, lineHeight: 13, marginTop: 9 }}>This is a request only. Availability and final pricing will be confirmed by BloomSpace before anything is booked or charged.</Text>
                  </View>
                  <View style={{ marginTop: 22 }}>
                    <Text style={{ color: themeInlineColor('#714F57', 'color', isDarkMode), fontSize: 18, fontWeight: '700', fontFamily: 'serif', marginBottom: 10 }}>My service requests</Text>
                    {!authUser ? (
                      <TouchableOpacity onPress={() => openAuth('login')} style={{ backgroundColor: themeInlineColor('#FFFBF8', 'backgroundColor', isDarkMode), borderRadius: 13, padding: 15 }}>
                        <Text style={{ color: themeInlineColor('#875D64', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>Sign in to save and view your requests →</Text>
                      </TouchableOpacity>
                    ) : serviceBookingsLoading ? (
                      <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 10 }}>Loading your requests…</Text>
                    ) : serviceBookings.length === 0 ? (
                      <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 10 }}>Your service requests will appear here.</Text>
                    ) : serviceBookings.map((booking) => (
                      <View key={booking.id} style={{ backgroundColor: themeInlineColor('#FFFBF8', 'backgroundColor', isDarkMode), borderRadius: 13, padding: 13, marginBottom: 9, borderWidth: 1, borderColor: themeInlineColor('#F0DDD6', 'borderColor', isDarkMode) }}>
                        <Text style={{ color: themeInlineColor('#76565B', 'color', isDarkMode), fontSize: 10, fontWeight: '800' }}>{booking.serviceType} · {booking.id}</Text>
                        <Text style={{ color: themeInlineColor('#A18483', 'color', isDarkMode), fontSize: 9, marginTop: 5 }}>{booking.eventDate} · {booking.venue}</Text>
                        <Text style={{ color: themeInlineColor('#A66F78', 'color', isDarkMode), fontSize: 9, fontWeight: '800', marginTop: 6 }}>{booking.status}</Text>
                      </View>
                    ))}
                  </View>
                </View>
  );
}
