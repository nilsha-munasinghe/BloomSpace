import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

// Practical plant-care tips modal.
export default function FlowerCareGuideModal({ visible, onClose, styles }) {
  return (
<Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => onClose()}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.careGuideSheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>A little plant care</Text>
                <Text style={styles.identifyModalSubtitle}>Small habits for a happier garden 🌿</Text>
              </View>
              <TouchableOpacity style={styles.modalCloseButton} onPress={() => onClose()}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>💧</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Water with care</Text>
                <Text style={styles.guideTipText}>Check the top layer of soil before watering. Different plants need different watering routines.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>☀️</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Find the right light</Text>
                <Text style={styles.guideTipText}>Place sun-loving flowers in bright spots. Keep plants that prefer indirect light away from harsh midday sun.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>🪴</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Choose good drainage</Text>
                <Text style={styles.guideTipText}>Use pots with drainage holes and a suitable potting mix to help prevent waterlogged roots.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>✂️</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Keep plants tidy</Text>
                <Text style={styles.guideTipText}>Remove faded flowers and damaged leaves with clean tools, and check regularly for pests.</Text>
              </View>
            </View>
            <Text style={styles.guideDisclaimer}>Care needs can vary by flower variety, pot, soil and local conditions.</Text>
          </View>
        </View>
      </Modal>
  );
}
