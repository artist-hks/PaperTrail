/**
 * PaperTrail AI — ComplianceRing Component
 * 
 * Animated circular progress ring showing compliance score.
 * Color-coded: green >80, amber 60-80, red <60.
 * Uses SVG for crisp rendering on all devices.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Shadows } from '../constants/colors';

interface ComplianceRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return Colors.success;
  if (score >= 60) return Colors.warning;
  return Colors.error;
};

const getScoreBg = (score: number): string => {
  if (score >= 80) return Colors.successLight;
  if (score >= 60) return Colors.warningLight;
  return Colors.errorLight;
};

const CircleWrapper = React.forwardRef((props: any, ref) => {
  const { collapsable, ...rest } = props;
  return <Circle ref={ref as any} {...rest} />;
});
const AnimatedCircle = Animated.createAnimatedComponent(CircleWrapper);

export const ComplianceRing: React.FC<ComplianceRingProps> = ({
  score,
  size = 120,
  strokeWidth = 10,
  showLabel = true,
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const displayScore = useRef(new Animated.Value(0)).current;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  const color = getScoreColor(score);
  const bgColor = getScoreBg(score);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(animatedValue, {
        toValue: score / 100,
        friction: 8,
        tension: 40,
        useNativeDriver: false,
      }),
      Animated.timing(displayScore, {
        toValue: score,
        duration: 1200,
        useNativeDriver: false,
      }),
    ]).start();
  }, [score]);

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View style={styles.container}>
      <View style={[styles.ringContainer, { width: size, height: size }]}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Background track */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={Colors.backgroundTertiary}
            strokeWidth={strokeWidth}
            fill="none"
            opacity={0.5}
          />
          {/* Progress arc */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>

        {/* Center score display */}
        <View style={styles.scoreCenter}>
          <Text style={[styles.scoreNumber, { color }]}>{score}</Text>
          <Text style={styles.scoreMax}>/100</Text>
        </View>
      </View>

      {showLabel && (
        <View style={styles.labelContainer}>
          <View style={[styles.labelDot, { backgroundColor: color }]} />
          <Text style={styles.labelText}>Compliance Score</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  ringContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  scoreCenter: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -1,
  },
  scoreMax: {
    fontSize: 14,
    color: Colors.textTertiary,
    fontWeight: '400',
    marginLeft: 2,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  labelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  labelText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
