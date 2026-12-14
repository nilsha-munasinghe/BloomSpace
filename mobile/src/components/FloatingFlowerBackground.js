import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

// Soft animated floral accents shared behind the BloomSpace screens.
const flowerImages = [
  'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=900',
  'https://images.unsplash.com/photo-1566907225472-514a3c9e7c9b?w=900',
  'https://images.unsplash.com/photo-1520763185298-1b434c9196c0?w=900',
  'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900',
  'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=900',
  'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=900',
  'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900',
];

const flowerPositions = [
  styles.flowerOne,
  styles.flowerTwo,
  styles.flowerThree,
  styles.flowerFour,
  styles.flowerFive,
  styles.flowerSix,
  styles.flowerSeven,
];

export default function FloatingFlowerBackground() {
  const floatValues = useRef(
    flowerImages.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const animations = floatValues.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 350),
          Animated.timing(value, {
            toValue: 1,
            duration: 4200 + index * 260,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 4200 + index * 260,
            useNativeDriver: true,
          }),
        ])
      )
    );

    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
  }, [floatValues]);

  return (
    <View pointerEvents="none" style={styles.layer}>
      {flowerImages.map((uri, index) => {
        const motion = floatValues[index];
        return (
          <Animated.Image
            key={index}
            source={{ uri }}
            resizeMode="cover"
            style={[
              styles.flower,
              flowerPositions[index],
              {
                opacity: motion.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.08, 0.2, 0.08],
                }),
                transform: [
                  {
                    translateY: motion.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, index % 2 === 0 ? -20 : 20],
                    }),
                  },
                  {
                    rotate: motion.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['-8deg', '8deg'],
                    }),
                  },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFillObject, zIndex: 0, overflow: 'hidden' },
  flower: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  flowerOne: { top: 72, right: 8 },
  flowerTwo: { top: 205, left: -22, width: 62, height: 62, borderRadius: 31 },
  flowerThree: { top: 355, right: -18, width: 58, height: 58, borderRadius: 29 },
  flowerFour: { top: 505, left: 12, width: 46, height: 46, borderRadius: 23 },
  flowerFive: { top: 650, right: 15, width: 52, height: 52, borderRadius: 26 },
  flowerSix: { top: 790, left: -20, width: 60, height: 60, borderRadius: 30 },
  flowerSeven: { top: 930, right: -18, width: 48, height: 48, borderRadius: 24 },
});
