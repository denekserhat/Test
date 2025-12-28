import React, { useState, useEffect } from 'react';
import { View, Animated, StyleSheet, Dimensions, Image } from 'react-native';
import { COLORS } from '../../constants/theme';

const { height } = Dimensions.get('window');

const AnimatedBackground = () => {
  // Animasyon değerleri
  const [animation] = useState({
    bubble1: new Animated.Value(0),
    bubble2: new Animated.Value(0),
    bubble3: new Animated.Value(0),
    bubble4: new Animated.Value(0),
    bubble5: new Animated.Value(0),
  });

  useEffect(() => {
    const animateBubbles = () => {
      Animated.parallel([
        Animated.loop(
          Animated.sequence([
            Animated.timing(animation.bubble1, {
              toValue: 1,
              duration: 15000,
              useNativeDriver: true,
            }),
            Animated.timing(animation.bubble1, {
              toValue: 0,
              duration: 15000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animation.bubble2, {
              toValue: 1,
              duration: 18000,
              useNativeDriver: true,
            }),
            Animated.timing(animation.bubble2, {
              toValue: 0,
              duration: 18000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animation.bubble3, {
              toValue: 1,
              duration: 20000,
              useNativeDriver: true,
            }),
            Animated.timing(animation.bubble3, {
              toValue: 0,
              duration: 20000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animation.bubble4, {
              toValue: 1,
              duration: 25000,
              useNativeDriver: true,
            }),
            Animated.timing(animation.bubble4, {
              toValue: 0,
              duration: 25000,
              useNativeDriver: true,
            }),
          ])
        ),
        Animated.loop(
          Animated.sequence([
            Animated.timing(animation.bubble5, {
              toValue: 1,
              duration: 22000,
              useNativeDriver: true,
            }),
            Animated.timing(animation.bubble5, {
              toValue: 0,
              duration: 22000,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    };

    animateBubbles();
    
    // Cleanup fonksiyonu - bellek sızıntılarını önlemek için
    return () => {
      // Animasyonların durdurulması gerekiyor
      Object.values(animation).forEach(anim => {
        anim.stopAnimation();
      });
    };
  }, [animation]);

  return (
    <View style={styles.backgroundContainer}>
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble1,
          {
            transform: [
              {
                translateY: animation.bubble1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height * 0.5, height * 0.4],
                }),
              },
              {
                translateX: animation.bubble1.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, 30, 0],
                }),
              },
              {
                scale: animation.bubble1.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.8, 0.6, 0.8],
                }),
              },
            ],
          },
        ]}>
        <Image
          source={require('../../assets/images/kedi_1.jpg')}
          style={styles.bubbleImage}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble2,
          {
            transform: [
              {
                translateY: animation.bubble2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height * 0, height * 0.25],
                }),
              },
              {
                translateX: animation.bubble2.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, -20, 0],
                }),
              },
              {
                scale: animation.bubble2.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.5, 0.7, 0.5],
                }),
              },
            ],
          },
        ]}>
        <Image
          source={require('../../assets/images/kedi_2.jpg')}
          style={styles.bubbleImage}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble3,
          {
            transform: [
              {
                translateY: animation.bubble3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height * 0, height * 0.25],
                }),
              },
              {
                translateX: animation.bubble3.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [10, 20, 10],
                }),
              },
              {
                scale: animation.bubble3.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.7, 0.9, 0.7],
                }),
              },
            ],
          },
        ]}>
        <Image
          source={require('../../assets/images/kedi_3.png')}
          style={styles.bubbleImage}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble4,
          {
            transform: [
              {
                translateY: animation.bubble4.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height * 0.15, height * -0.1],
                }),
              },
              {
                translateX: animation.bubble4.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [-25, -10, -25],
                }),
              },
              {
                scale: animation.bubble4.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.7, 0.8, 0.7],
                }),
              },
            ],
          },
        ]}>
        <Image
          source={require('../../assets/images/kedi_4.png')}
          style={styles.bubbleImage}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble5,
          {
            transform: [
              {
                translateY: animation.bubble5.interpolate({
                  inputRange: [0, 1],
                  outputRange: [height * 0.05, height * 0.2],
                }),
              },
              {
                translateX: animation.bubble5.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, 30, 0],
                }),
              },
              {
                scale: animation.bubble5.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.8, 1, 0.8],
                }),
              },
            ],
          },
        ]}>
        <Image
          source={require('../../assets/images/kedi_5.png')}
          style={styles.bubbleImage}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#F8F6FF',
  },
  bubble: {
    position: 'absolute',
    borderRadius: 300,
  },
  bubble1: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.bubble1,
    bottom: height * 0.45,
    left: -15,
  },
  bubble2: {
    width: 250,
    height: 250,
    backgroundColor: COLORS.bubble2,
    top: height * 0,
    right: -60,
  },
  bubble3: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.bubble3,
    top: height * 0,
    left: 0,
  },
  bubble4: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.bubble4,
    top: height * 0.1,
    right: 50,
  },
  bubble5: {
    width: 160,
    height: 160,
    backgroundColor: COLORS.bubble5,
    bottom: height * 0.15,
    right: -10,
  },
  bubbleImage: {
    width: '100%',
    height: '100%',
    opacity: 0.4,
    resizeMode: 'contain',
    borderRadius: 300,
  },
});

export default AnimatedBackground; 