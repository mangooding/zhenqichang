// components/BreathingCircle.tsx - 呼吸动画圆圈
import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';

interface BreathingCircleProps {
  phase: 'inhale' | 'hold' | 'exhale' | 'idle';
  progress: number; // 0-1
}

export function BreathingCircle({ phase, progress }: BreathingCircleProps) {
  // 根据阶段计算圆圈大小
  const getCircleScale = () => {
    switch (phase) {
      case 'inhale':
        return 0.8 + progress * 0.4; // 0.8 -> 1.2
      case 'hold':
        return 1.2;
      case 'exhale':
        return 1.2 - progress * 0.4; // 1.2 -> 0.8
      default:
        return 1;
    }
  };

  // 根据阶段获取颜色
  const getCircleColor = () => {
    switch (phase) {
      case 'inhale':
        return '#4CAF50'; // 绿色 - 吸气
      case 'hold':
        return '#FFC107'; // 黄色 - 屏息
      case 'exhale':
        return '#2196F3'; // 蓝色 - 呼气
      default:
        return '#9E9E9E'; // 灰色 - 待机
    }
  };

  // 根据阶段获取文字
  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return '吸气';
      case 'hold':
        return '屏息';
      case 'exhale':
        return '呼气';
      default:
        return '准备';
    }
  };

  const scale = getCircleScale();
  const color = getCircleColor();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.circle,
          {
            transform: [{ scale }],
            backgroundColor: color,
          },
        ]}
      >
        <View style={styles.innerCircle}>
          <View style={[styles.dot, { backgroundColor: color }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.3,
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
