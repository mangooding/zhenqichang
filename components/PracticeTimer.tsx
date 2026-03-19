// components/PracticeTimer.tsx - 练习计时器
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { BreathingCircle } from './BreathingCircle';
import { useSpeech } from '../hooks/useSpeech';

// 4-7-8 呼吸法配置
const BREATHING_CONFIG = {
  inhale: 4000,    // 吸气 4秒
  hold: 7000,      // 屏息 7秒
  exhale: 8000,    // 呼气 8秒
};

const TOTAL_DURATION = 180000; // 3分钟 = 180秒

interface PracticeTimerProps {
  onComplete: (duration: number) => void;
  onCancel: () => void;
}

export function PracticeTimer({ onComplete, onCancel }: PracticeTimerProps) {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TOTAL_DURATION);
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle');
  const [phaseProgress, setPhaseProgress] = useState(0);
  const { speak, stop } = useSpeech();

  // 格式化时间显示
  const formatTime = (ms: number) => {
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // 开始练习
  const startPractice = () => {
    setIsActive(true);
    setPhase('inhale');
    speak('准备开始，请跟随引导呼吸。吸气');
  };

  // 呼吸循环
  useEffect(() => {
    if (!isActive) return;

    let phaseStartTime = Date.now();
    let animationFrame: number;

    const breathingLoop = () => {
      const now = Date.now();
      const elapsed = now - phaseStartTime;

      switch (phase) {
        case 'inhale':
          if (elapsed >= BREATHING_CONFIG.inhale) {
            setPhase('hold');
            phaseStartTime = now;
            speak('屏息');
          } else {
            setPhaseProgress(elapsed / BREATHING_CONFIG.inhale);
          }
          break;

        case 'hold':
          if (elapsed >= BREATHING_CONFIG.hold) {
            setPhase('exhale');
            phaseStartTime = now;
            speak('呼气');
          } else {
            setPhaseProgress(elapsed / BREATHING_CONFIG.hold);
          }
          break;

        case 'exhale':
          if (elapsed >= BREATHING_CONFIG.exhale) {
            setPhase('inhale');
            phaseStartTime = now;
            speak('吸气');
          } else {
            setPhaseProgress(elapsed / BREATHING_CONFIG.exhale);
          }
          break;
      }

      animationFrame = requestAnimationFrame(breathingLoop);
    };

    animationFrame = requestAnimationFrame(breathingLoop);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isActive, phase, speak]);

  // 倒计时
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1000) {
          // 完成
          clearInterval(interval);
          setIsActive(false);
          stop();
          Vibration.vibrate([0, 500, 200, 500]); // 震动提示
          speak('修炼完成，真气充盈');
          onComplete(TOTAL_DURATION);
          return 0;
        }
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, onComplete, stop, speak]);

  // 取消练习
  const handleCancel = () => {
    setIsActive(false);
    stop();
    onCancel();
  };

  if (!isActive) {
    return (
      <View style={styles.container}>
        <Text style={styles.readyText}>准备进入真气场</Text>
        <Text style={styles.subtitle}>3分钟快充，从Crash到Focus</Text>
        <TouchableOpacity style={styles.startButton} onPress={startPractice}>
          <Text style={styles.startButtonText}>开始修炼</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelButtonText}>返回</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
      <BreathingCircle phase={phase} progress={phaseProgress} />
      <Text style={styles.phaseText}>{phase === 'idle' ? '准备' : phase === 'inhale' ? '吸气' : phase === 'hold' ? '屏息' : '呼气'}</Text>
      <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
        <Text style={styles.cancelButtonText}>结束修炼</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  readyText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  phaseText: {
    fontSize: 24,
    color: '#666',
    marginTop: 20,
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 20,
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    paddingHorizontal: 30,
    paddingVertical: 10,
  },
  cancelButtonText: {
    color: '#999',
    fontSize: 16,
  },
});
