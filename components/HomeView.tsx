// components/HomeView.tsx - 首页
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface HomeViewProps {
  onStartPractice: () => void;
  currentStreak: number;
  qiValue: number;
}

export function HomeView({ onStartPractice, currentStreak, qiValue }: HomeViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>真气场</Text>
        <Text style={styles.subtitle}>程序员专属的3分钟快充神器</Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusItem}>
          <Text style={styles.statusValue}>{currentStreak}</Text>
          <Text style={styles.statusLabel}>连续打卡</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Text style={styles.statusValue}>{qiValue}</Text>
          <Text style={styles.statusLabel}>真气值</Text>
        </View>
      </View>

      <View style={styles.practiceSection}>
        <Text style={styles.practiceTitle}>今日修炼</Text>
        <Text style={styles.practiceDesc}>3分钟快充，从Crash到Focus</Text>

        <TouchableOpacity style={styles.startButton} onPress={onStartPractice}>
          <Text style={styles.startButtonText}>开始修炼</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>🧘 4-7-8 呼吸法</Text>
        <View style={styles.breathSteps}>
          <View style={styles.step}>
            <View style={[styles.stepDot, { backgroundColor: '#4CAF50' }]} />
            <Text style={styles.stepText}>吸气 4秒</Text>
          </View>
          <View style={styles.step}>
            <View style={[styles.stepDot, { backgroundColor: '#FFC107' }]} />
            <Text style={styles.stepText}>屏息 7秒</Text>
          </View>
          <View style={styles.step}>
            <View style={[styles.stepDot, { backgroundColor: '#2196F3' }]} />
            <Text style={styles.stepText}>呼气 8秒</Text>
          </View>
        </View>
      </View>

      <View style={styles.benefitsCard}>
        <Text style={styles.benefitsTitle}>✨ 修炼效果</Text>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitCheck}>✓</Text>
          <Text style={styles.benefitText}>提升专注力，Debug更高效</Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitCheck}>✓</Text>
          <Text style={styles.benefitText}>缓解颈椎疲劳，久坐不累</Text>
        </View>
        <View style={styles.benefitItem}>
          <Text style={styles.benefitCheck}>✓</Text>
          <Text style={styles.benefitText}>调节情绪，减少焦虑</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusDivider: {
    width: 1,
    backgroundColor: '#eee',
  },
  practiceSection: {
    backgroundColor: 'white',
    margin: 15,
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
  },
  practiceTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  practiceDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 50,
    paddingVertical: 18,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    marginTop: 0,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  breathSteps: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  step: {
    alignItems: 'center',
  },
  stepDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginBottom: 8,
  },
  stepText: {
    fontSize: 14,
    color: '#555',
  },
  benefitsCard: {
    backgroundColor: '#E8F5E9',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    marginTop: 0,
    marginBottom: 30,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitCheck: {
    color: '#4CAF50',
    fontSize: 16,
    marginRight: 8,
    fontWeight: 'bold',
  },
  benefitText: {
    fontSize: 14,
    color: '#555',
  },
});
