import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { navigationItems } from '../navigation/navigationItems';

// Shared bottom navigation used by every main BloomSpace screen.
export default function BottomNavigation({ activeTab, onSelect, cartCount = 0, isDarkMode = false }) {
  return (
    <View style={[styles.container, isDarkMode && { backgroundColor: "#211B22", borderTopColor: "#51434D" }]}>
      {navigationItems.map((item) => {
        const selected = activeTab === item.name;
        return (
          <TouchableOpacity
            key={item.name}
            style={styles.item}
            onPress={() => onSelect(item.name)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            accessibilityState={{ selected }}
          >
            <View style={[styles.iconWrap, selected && styles.iconWrapSelected, isDarkMode && selected && { backgroundColor: "#493743" }]}>
              <Text style={[styles.icon, selected && styles.iconSelected, isDarkMode && { color: selected ? "#D79AB1" : "#BCAAB7" }]}>{item.icon}</Text>
              {item.name === 'Cart' && cartCount > 0 ? (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartCount > 9 ? '9+' : cartCount}</Text>
                </View>
              ) : null}
            </View>
            <Text style={[styles.label, selected && styles.labelSelected, isDarkMode && { color: selected ? "#D79AB1" : "#BCAAB7" }]} numberOfLines={1}>
              {item.label}
            </Text>
            {selected ? <View style={styles.activeIndicator} /> : <View style={styles.indicatorSpace} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 78,
    backgroundColor: '#FFFDFC',
    borderTopWidth: 1,
    borderTopColor: '#F0E4E7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 3,
    paddingTop: 7,
    paddingBottom: 5,
    shadowColor: '#6F4E5B',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 8,
  },
  item: { flex: 1, minWidth: 0, minHeight: 54, alignItems: 'center', justifyContent: 'center' },
  iconWrap: {
    width: 34,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconWrapSelected: { backgroundColor: '#F9E8ED' },
  icon: { color: '#9B8C92', fontSize: 20, lineHeight: 25 },
  iconSelected: { color: '#875D70' },
  label: { color: '#9B8C92', fontSize: 9, fontWeight: '600', marginTop: 2 },
  labelSelected: { color: '#875D70', fontWeight: '800' },
  activeIndicator: { width: 13, height: 3, borderRadius: 2, backgroundColor: '#C9879D', marginTop: 4 },
  indicatorSpace: { height: 7, marginTop: 0 },
  cartBadge: {
    position: 'absolute',
    top: -3,
    right: -5,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    paddingHorizontal: 3,
    backgroundColor: '#C87991',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFDFC',
  },
  cartBadgeText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
});
