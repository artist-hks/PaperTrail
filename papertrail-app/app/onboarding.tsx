/**
 * PaperTrail AI — Onboarding Screen
 * 
 * 3-slide horizontal scroll onboarding with SVG illustrations,
 * pagination dots, skip button, and smooth transitions.
 */

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import Svg, { Circle, Rect, Path, Line, G, Defs, LinearGradient, Stop } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing } from '../constants/colors';
import { PrimaryButton } from '../components/Buttons';
import { useAppStore } from '../store/useAppStore';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface SlideData {
  id: string;
  title: string;
  subtitle: string;
  illustration: React.ReactNode;
  cta: string;
}

const DocumentIllustration = () => (
  <Svg width={260} height={220} viewBox="0 0 260 220">
    <Defs>
      <LinearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#0A2540" stopOpacity="1" />
        <Stop offset="1" stopColor="#0A84FF" stopOpacity="1" />
      </LinearGradient>
    </Defs>
    {/* Main document */}
    <Rect x="60" y="20" width="140" height="180" rx="12" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Rect x="80" y="50" width="80" height="6" rx="3" fill="#E8E8ED" />
    <Rect x="80" y="66" width="100" height="6" rx="3" fill="#E8E8ED" />
    <Rect x="80" y="82" width="60" height="6" rx="3" fill="#E8E8ED" />
    <Rect x="80" y="106" width="90" height="6" rx="3" fill="#E8E8ED" />
    <Rect x="80" y="122" width="70" height="6" rx="3" fill="#E8E8ED" />
    {/* AI sparkle */}
    <Circle cx="190" cy="40" r="24" fill="url(#grad1)" opacity="0.9" />
    <Path d="M183 40l4-8 4 8-8 0z" fill="#FFF" opacity="0.9" />
    <Path d="M190 32l3 6-3 6-3-6z" fill="#FFF" opacity="0.6" />
    {/* Floating elements */}
    <Circle cx="40" cy="60" r="16" fill="#22C55E" opacity="0.15" />
    <Path d="M34 60l4 4 8-8" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />
    <Circle cx="230" cy="140" r="12" fill="#F59E0B" opacity="0.15" />
    <Path d="M226 140h8M230 136v8" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
  </Svg>
);

const ConnectIllustration = () => (
  <Svg width={260} height={220} viewBox="0 0 260 220">
    <Defs>
      <LinearGradient id="grad2" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#0A2540" stopOpacity="1" />
        <Stop offset="1" stopColor="#5E5CE6" stopOpacity="1" />
      </LinearGradient>
    </Defs>
    {/* Center hub */}
    <Circle cx="130" cy="110" r="32" fill="url(#grad2)" />
    <Path d="M118 110l8 8 16-16" stroke="#FFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* PAN card */}
    <Rect x="20" y="40" width="64" height="40" rx="8" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Rect x="30" y="52" width="30" height="4" rx="2" fill="#E8E8ED" />
    <Rect x="30" y="60" width="44" height="4" rx="2" fill="#0A2540" opacity="0.2" />
    <Line x1="84" y1="60" x2="98" y2="92" stroke="#0A2540" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 2" />
    {/* GST card */}
    <Rect x="176" y="40" width="64" height="40" rx="8" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Rect x="186" y="52" width="30" height="4" rx="2" fill="#E8E8ED" />
    <Rect x="186" y="60" width="44" height="4" rx="2" fill="#0A84FF" opacity="0.2" />
    <Line x1="176" y1="60" x2="162" y2="92" stroke="#0A84FF" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 2" />
    {/* Bank card */}
    <Rect x="98" y="160" width="64" height="40" rx="8" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Rect x="108" y="172" width="30" height="4" rx="2" fill="#E8E8ED" />
    <Rect x="108" y="180" width="44" height="4" rx="2" fill="#22C55E" opacity="0.2" />
    <Line x1="130" y1="160" x2="130" y2="142" stroke="#22C55E" strokeWidth="1.5" opacity="0.3" strokeDasharray="4 2" />
    {/* Labels */}
    <Rect x="28" y="85" width="48" height="16" rx="8" fill="#0A2540" opacity="0.08" />
    <Rect x="184" y="85" width="48" height="16" rx="8" fill="#0A84FF" opacity="0.08" />
  </Svg>
);

const CollabIllustration = () => (
  <Svg width={260} height={220} viewBox="0 0 260 220">
    <Defs>
      <LinearGradient id="grad3" x1="0" y1="0" x2="1" y2="1">
        <Stop offset="0" stopColor="#0A84FF" stopOpacity="1" />
        <Stop offset="1" stopColor="#22C55E" stopOpacity="1" />
      </LinearGradient>
    </Defs>
    {/* Person 1 - Client */}
    <Circle cx="80" cy="80" r="28" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Circle cx="80" cy="72" r="10" fill="#0A2540" opacity="0.2" />
    <Path d="M64 96c0-8.8 7.2-16 16-16s16 7.2 16 16" fill="#0A2540" opacity="0.1" />
    {/* Person 2 - CA */}
    <Circle cx="180" cy="80" r="28" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Circle cx="180" cy="72" r="10" fill="#0A84FF" opacity="0.2" />
    <Path d="M164 96c0-8.8 7.2-16 16-16s16 7.2 16 16" fill="#0A84FF" opacity="0.1" />
    {/* Connection line */}
    <Line x1="108" y1="80" x2="152" y2="80" stroke="url(#grad3)" strokeWidth="2" strokeDasharray="6 3" />
    <Circle cx="130" cy="80" r="8" fill="url(#grad3)" />
    <Path d="M126 80l3 3 5-6" stroke="#FFF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    {/* Document shared between */}
    <Rect x="95" y="130" width="70" height="50" rx="8" fill="#F5F5F7" stroke="#E8E8ED" strokeWidth="1" />
    <Rect x="105" y="142" width="40" height="4" rx="2" fill="#E8E8ED" />
    <Rect x="105" y="150" width="50" height="4" rx="2" fill="#E8E8ED" />
    <Rect x="105" y="158" width="30" height="4" rx="2" fill="#E8E8ED" />
    <Line x1="80" y1="108" x2="115" y2="130" stroke="#0A2540" strokeWidth="1" opacity="0.2" strokeDasharray="3 2" />
    <Line x1="180" y1="108" x2="145" y2="130" stroke="#0A84FF" strokeWidth="1" opacity="0.2" strokeDasharray="3 2" />
    {/* Labels */}
    <Rect x="56" y="116" width="48" height="14" rx="7" fill="#0A2540" opacity="0.06" />
    <Rect x="156" y="116" width="48" height="14" rx="7" fill="#0A84FF" opacity="0.06" />
  </Svg>
);

const slides: SlideData[] = [
  {
    id: '1',
    title: 'Document chaos,\nfinally solved.',
    subtitle: 'PaperTrail AI reads, fills, and tracks your compliance — automatically.',
    illustration: <DocumentIllustration />,
    cta: 'Get Started',
  },
  {
    id: '2',
    title: 'Upload once.\nFill everywhere.',
    subtitle: 'Your PAN, GST, and bank details connect to every form you need to file.',
    illustration: <ConnectIllustration />,
    cta: 'Next',
  },
  {
    id: '3',
    title: 'Your CA and you,\nin sync.',
    subtitle: 'Real-time collaboration. No more WhatsApp document chains.',
    illustration: <CollabIllustration />,
    cta: 'Create Account',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      completeOnboarding();
    }
  };

  const handleSkip = () => {
    completeOnboarding();
  };

  const completeOnboarding = () => {
    setOnboardingComplete();
    router.replace('/auth');
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: any[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    }
  ).current;

  const renderSlide = ({ item }: { item: SlideData }) => (
    <View style={[styles.slide, { width: SCREEN_WIDTH }]}>
      <View style={styles.illustrationContainer}>
        {item.illustration}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

      {/* Skip button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      {/* Bottom section: dots + CTA */}
      <View style={styles.bottomSection}>
        {/* Pagination dots */}
        <View style={styles.pagination}>
          {slides.map((_, index) => {
            const inputRange = [
              (index - 1) * SCREEN_WIDTH,
              index * SCREEN_WIDTH,
              (index + 1) * SCREEN_WIDTH,
            ];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });

            const dotOpacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });

            return (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  { width: dotWidth, opacity: dotOpacity },
                ]}
              />
            );
          })}
        </View>

        {/* CTA Button */}
        <PrimaryButton
          label={slides[currentIndex].cta}
          onPress={handleNext}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  skipText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  illustrationContainer: {
    width: 280,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.5,
    lineHeight: 40,
    marginBottom: Spacing.md,
  },
  subtitle: {
    fontSize: 17,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
  bottomSection: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 48,
    gap: Spacing.lg,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
  },
});
