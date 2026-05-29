import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withTiming, 
  useSharedValue,
  withSpring,
  withDelay,
  withSequence
} from 'react-native-reanimated';
import { useAppTheme } from '../../context/ThemeContext';

export const AnimatedProgressBar = ({ progress, total, color, height = 8 }) => {
  const { theme } = useAppTheme();
  const widthAnim = useSharedValue(0);
  const percentage = Math.min(100, Math.max(0, (progress / total) * 100));

  useEffect(() => {
    widthAnim.value = withTiming(percentage, { duration: 1000 });
  }, [percentage]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${widthAnim.value}%`,
    };
  });

  return (
    <View style={[styles.progressBg, { height, backgroundColor: theme.surfaceSecondary }]}>
      <Animated.View 
        style={[
          styles.progressFill, 
          { backgroundColor: color || theme.accent },
          animatedStyle
        ]} 
      />
    </View>
  );
};

export const AchievementPopup = ({ visible, title, icon }) => {
  const { theme } = useAppTheme();
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, { duration: 300 });
      translateY.value = withSpring(0, { damping: 12, stiffness: 90 });
      
      // Auto hide
      setTimeout(() => {
        opacity.value = withTiming(0, { duration: 300 });
        translateY.value = withTiming(-100, { duration: 300 });
      }, 3000);
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }]
    };
  });

  return (
    <Animated.View style={[
      styles.popupContainer, 
      { backgroundColor: theme.surface, borderColor: theme.accent },
      animatedStyle
    ]}>
      <Text style={styles.popupIcon}>{icon || '🏆'}</Text>
      <View style={styles.popupTextContainer}>
        <Text style={[styles.popupSubtitle, { color: theme.accent }]}>Achievement Unlocked</Text>
        <Text style={[styles.popupTitle, { color: theme.textPrimary }]}>{title}</Text>
      </View>
    </Animated.View>
  );
};

export const DifficultyBadge = ({ difficulty }) => {
  const { theme } = useAppTheme();
  
  let color = theme.accent;
  let bgColor = theme.accentSubtle;
  
  if (difficulty === 'Medium') {
    color = theme.warning;
    bgColor = 'rgba(245, 158, 11, 0.15)';
  } else if (difficulty === 'Hard') {
    color = '#F43F5E';
    bgColor = 'rgba(244, 63, 94, 0.15)';
  } else if (difficulty === 'Elite') {
    color = '#A855F7';
    bgColor = 'rgba(168, 85, 247, 0.15)';
  }

  return (
    <View style={[styles.difficultyBadge, { backgroundColor: bgColor }]}>
      <Text style={[styles.difficultyText, { color }]}>{difficulty}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  progressBg: {
    width: '100%',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  popupContainer: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 1000,
    minWidth: 280,
  },
  popupIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  popupTextContainer: {
    flex: 1,
  },
  popupSubtitle: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  popupTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  }
});
