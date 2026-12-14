import React from 'react';
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';

// Shows flower information, care guidance, quantity selection, and basket actions.
export default function FlowerDetailsModal({
  selectedFlower,
  setSelectedFlower,
  favorites,
  toggleFavorite,
  styles,
  detailQuantity,
  setDetailQuantity,
  addToCart,
  openReminderModal,
}) {
  return (
<Modal visible={selectedFlower !== null} animationType="slide" transparent onRequestClose={() => setSelectedFlower(null)}>
  <View style={styles.modalBackdrop}>
    <View style={[styles.detailSheet, { backgroundColor: '#FFF0E9', overflow: 'hidden' }]}>
      <View style={styles.detailHandle} />
      {selectedFlower && <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
        <View pointerEvents="none" style={{ position: 'absolute', top: 95, left: 0, zIndex: 5, opacity: 0.6 }}>
          <Text style={{ color: '#83A58D', fontSize: 25 }}>🌿</Text><Text style={{ color: '#D99A9A', fontSize: 22 }}>✿</Text><Text style={{ color: '#83A58D', fontSize: 24 }}>🍃</Text>
        </View>
        <View pointerEvents="none" style={{ position: 'absolute', top: 260, right: 0, zIndex: 5, opacity: 0.6 }}>
          <Text style={{ color: '#D99A9A', fontSize: 23 }}>🌸</Text><Text style={{ color: '#83A58D', fontSize: 24 }}>🌿</Text><Text style={{ color: '#D99A9A', fontSize: 21 }}>✧</Text>
        </View>
        <View style={{ height: 50, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFAF7', borderBottomWidth: 1, borderBottomColor: '#F0DCD5' }}>
          <TouchableOpacity onPress={() => setSelectedFlower(null)}><Text style={{ color: '#A66F78', fontSize: 12 }}>‹  Explore</Text></TouchableOpacity>
          <Text style={{ color: '#714F57', fontSize: 15, fontWeight: '700' }}>Flower Details</Text>
          <View style={{ width: 55 }} />
        </View>
        <View style={{ height: 260, position: 'relative', backgroundColor: '#F3DCD5' }}>
          <Image source={{ uri: selectedFlower.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
          <TouchableOpacity style={[styles.detailHeart, { position: 'absolute', top: 14, right: 15 }]} onPress={() => toggleFavorite(selectedFlower.id)}>
            <Text style={styles.detailHeartText}>{favorites.includes(selectedFlower.id) ? '♥' : '♡'}</Text>
          </TouchableOpacity>
        </View>
        <View style={{ paddingHorizontal: 21, paddingTop: 20, paddingBottom: 12, backgroundColor: '#FFFAF7' }}>
          <Text style={{ color: '#B17F82', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 }}>{selectedFlower.category.toUpperCase()} FLOWER</Text>
          <Text style={{ color: '#714F57', fontSize: 27, fontWeight: '700', marginTop: 5 }}>{selectedFlower.name}</Text>
          <Text style={{ color: '#A18483', fontSize: 12, fontStyle: 'italic', marginTop: 3 }}>{selectedFlower.scientificName}</Text>
          <Text style={{ color: '#A66F78', fontSize: 12, fontWeight: '700', marginTop: 13 }}>Price confirmed after order request</Text>
          <Text style={{ color: '#927879', fontSize: 12, lineHeight: 19, marginTop: 12 }}>{selectedFlower.description}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#EEDBD3', paddingVertical: 15, marginTop: 18 }}>
            {[['☀️','LIGHT',selectedFlower.sunlight.toLowerCase().includes('indirect') ? 'Indirect light' : 'Sunlight'],['💧','WATER','As needed'],['🌿','TYPE',selectedFlower.category]].map(([icon,label,value]) => <View key={label} style={{ flex: 1, alignItems: 'center', paddingHorizontal: 3 }}><Text style={{ fontSize: 20 }}>{icon}</Text><Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', marginTop: 5 }}>{label}</Text><Text style={{ color: '#76565B', fontSize: 10, textAlign: 'center', marginTop: 4 }}>{value}</Text></View>)}
          </View>
          <Text style={{ color: '#714F57', fontSize: 19, fontWeight: '700', marginTop: 21, marginBottom: 9 }}>Flower care</Text>
          {[['☀️','SUNLIGHT',selectedFlower.sunlight],['💧','WATERING',selectedFlower.watering],['🌱','CARE TIP',selectedFlower.care]].map(([icon,label,value]) => <View key={label} style={{ flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F1E3DC' }}><Text style={{ width: 34, fontSize: 19 }}>{icon}</Text><View style={{ flex: 1 }}><Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', letterSpacing: 1 }}>{label}</Text><Text style={{ color: '#927879', fontSize: 11, lineHeight: 17, marginTop: 4 }}>{value}</Text></View></View>)}
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8E5DF', borderRadius: 12, padding: 13, marginTop: 16 }}><Text style={{ color: '#B77B82', fontSize: 18, marginRight: 9 }}>✧</Text><Text style={{ color: '#91666B', fontSize: 11, flex: 1 }}>Picked fresh and wrapped with care.</Text></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 19, marginBottom: 15 }}>
            <Text style={{ color: '#76565B', fontSize: 13, fontWeight: '700' }}>Quantity</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 17 }}>
              <TouchableOpacity style={styles.quantityButton} onPress={() => setDetailQuantity(v => Math.max(1, v - 1))}><Text style={styles.quantityButtonText}>−</Text></TouchableOpacity>
              <Text style={{ color: '#76565B', fontSize: 14, fontWeight: '700' }}>{detailQuantity}</Text>
              <TouchableOpacity style={styles.quantityButton} onPress={() => setDetailQuantity(v => Math.min(99, v + 1))}><Text style={styles.quantityButtonText}>＋</Text></TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={[styles.addToCartButton, { backgroundColor: '#875D64' }]} onPress={() => { addToCart(selectedFlower, detailQuantity); setSelectedFlower(null); }}><Text style={styles.addToCartButtonText}>Add to basket  ·  {detailQuantity}</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.reminderPrimaryButton, { backgroundColor: '#F7E3DE' }]} onPress={() => openReminderModal(selectedFlower)}><Text style={[styles.reminderPrimaryButtonText, { color: '#95656B' }]}>＋  Set care reminder</Text></TouchableOpacity>
          <Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', letterSpacing: 1.2, textAlign: 'center', marginTop: 20 }}>BLOOMSPACE  •  LET LIFE BLOOM ✿</Text>
        </View>
      </ScrollView>}
    </View>
  </View>
</Modal>
  );
}
