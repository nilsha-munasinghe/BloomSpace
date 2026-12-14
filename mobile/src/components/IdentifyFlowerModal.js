import React from 'react';
import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';

// Flower photo selection and identification modal.
export default function IdentifyFlowerModal({
  visible, onClose, selectedImage, setSelectedImage, chooseImage,
  identifyFlower, identifyLoading, renderIdentificationResult, styles,
}) {
  return (
<Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => onClose()}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.identifySheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>Identify a flower</Text>
                <Text style={styles.identifyModalSubtitle}>Choose a photo to get started</Text>
              </View>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => onClose()}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedImage ? (
              <View style={styles.previewWrap}>
                <Image source={{ uri: selectedImage }} style={styles.selectedPreview} />
                <TouchableOpacity
                  style={styles.removePhotoButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.removePhotoText}>Remove photo  ✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Text style={styles.uploadPlaceholderIcon}>🌺</Text>
                <Text style={styles.uploadPlaceholderTitle}>Your flower photo goes here</Text>
                <Text style={styles.uploadPlaceholderText}>Take a new photo or choose one from your gallery</Text>
              </View>
            )}

            <TouchableOpacity style={styles.cameraChoiceButton} onPress={() => chooseImage('camera')}>
              <Text style={styles.cameraChoiceIcon}>📷</Text>
              <View style={styles.choiceTextWrap}>
                <Text style={styles.choiceTitle}>Take a photo</Text>
                <Text style={styles.choiceSubtitle}>Use your device camera</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.galleryChoiceButton} onPress={() => chooseImage('gallery')}>
              <Text style={styles.cameraChoiceIcon}>🖼️</Text>
              <View style={styles.choiceTextWrap}>
                <Text style={styles.choiceTitle}>Choose from gallery</Text>
                <Text style={styles.choiceSubtitle}>Upload an existing flower photo</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            {selectedImage ? (
              <>
                <TouchableOpacity style={styles.identifySubmitButton} onPress={identifyFlower} disabled={identifyLoading}>
                  <Text style={styles.identifySubmitButtonText}>{identifyLoading ? 'Identifying...' : '✿  Identify this flower'}</Text>
                </TouchableOpacity>
                {renderIdentificationResult()}
              </>
            ) : null}

            {selectedImage ? (
              <View style={styles.comingSoonNote}>
                <Text style={styles.comingSoonIcon}>✨</Text>
                <Text style={styles.comingSoonText}>Photo selected! Tap “Identify this flower” to get AI suggestions after the backend is configured.</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Modal>
  );
}
