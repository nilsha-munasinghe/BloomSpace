import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

// Flower identification screen.
export default function CameraScreen({ selectedImage, openIdentify, identifyFlower, identifyLoading, renderIdentificationResult, styles }) {
  return (
      <>
                  <View style={styles.screenIntro}>
                    <Text style={styles.eyebrow}>FLOWER IDENTIFICATION</Text>
                    <Text style={styles.pageTitle}>Meet a new bloom</Text>
                    <Text style={styles.pageSubtitle}>Take a photo or choose one from your gallery</Text>
                  </View>
                  <View style={styles.cameraHero}>
                    <Text style={styles.cameraHeroFlower}>🌺</Text>
                    <Text style={styles.cameraHeroTitle}>What flower is this?</Text>
                    <Text style={styles.cameraHeroText}>Upload a clear photo of a flower. BloomSpace will help you explore its name and care information.</Text>
                    <TouchableOpacity style={styles.cameraMainButton} onPress={openIdentify}><Text style={styles.cameraMainButtonText}>＋  Choose a flower photo</Text></TouchableOpacity>
                  </View>
                  {selectedImage ? <View style={styles.uploadedPhotoCard}><Image source={{ uri: selectedImage }} style={styles.uploadedPhoto} /><View style={styles.uploadedPhotoFooter}><Text style={styles.uploadedPhotoTitle}>Your selected photo</Text><TouchableOpacity onPress={openIdentify}><Text style={styles.changePhotoText}>Change photo</Text></TouchableOpacity></View></View> : null}
                  {selectedImage ? (
                    <>
                      <TouchableOpacity style={styles.identifySubmitButton} onPress={identifyFlower} disabled={identifyLoading}>
                        <Text style={styles.identifySubmitButtonText}>{identifyLoading ? 'Identifying...' : '✿  Identify this flower'}</Text>
                      </TouchableOpacity>
                      {renderIdentificationResult()}
                    </>
                  ) : null}
                  <View style={styles.cameraSteps}>
                    <Text style={styles.sectionTitle}>For the best result</Text>
                    <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>01</Text><Text style={styles.cameraStepText}>Capture the flower clearly, preferably in natural light.</Text></View>
                    <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>02</Text><Text style={styles.cameraStepText}>Keep the flower in focus and avoid covering the petals.</Text></View>
                    <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>03</Text><Text style={styles.cameraStepText}>Use one flower in the photo when possible.</Text></View>
                  </View>
                  <View style={styles.identificationNotice}><Text style={styles.identificationNoticeIcon}>✨</Text><Text style={styles.identificationNoticeText}>AI identification is ready to use once the backend URL and private Pl@ntNet API key are configured.</Text></View>
                </>
  );
}
