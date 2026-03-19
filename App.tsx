// App.tsx - 真气场主应用（本地存储版本，无需Supabase）
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { HomeView } from './components/HomeView';
import { PracticeTimer } from './components/PracticeTimer';
import { StatsView } from './components/StatsView';
import { getStats, addRecord, UserStats } from './lib/storage';

type Screen = 'home' | 'practice' | 'stats';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [stats, setStats] = useState<UserStats>({
    totalSessions: 0,
    totalMinutes: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastPracticeDate: null,
    qiValue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // 加载统计数据
  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const userStats = await getStats();
      setStats(userStats);
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 开始修炼
  const handleStartPractice = () => {
    setCurrentScreen('practice');
  };

  // 修炼完成
  const handlePracticeComplete = async (duration: number) => {
    try {
      // 保存记录
      await addRecord(duration);
      // 重新加载统计数据
      await loadStats();
    } catch (error) {
      console.error('Error completing practice:', error);
    }
    
    // 返回首页
    setCurrentScreen('home');
  };

  // 取消修炼
  const handlePracticeCancel = () => {
    setCurrentScreen('home');
  };

  // 渲染当前页面
  const renderScreen = () => {
    switch (currentScreen) {
      case 'practice':
        return (
          <PracticeTimer
            onComplete={handlePracticeComplete}
            onCancel={handlePracticeCancel}
          />
        );
      case 'stats':
        return <StatsView />;
      case 'home':
      default:
        return (
          <HomeView
            onStartPractice={handleStartPractice}
            currentStreak={stats.currentStreak}
            qiValue={stats.qiValue}
          />
        );
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>真气场加载中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      
      {/* 主内容区 */}
      <View style={styles.content}>
        {renderScreen()}
      </View>

      {/* 底部导航 */}
      {currentScreen !== 'practice' && (
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, currentScreen === 'home' && styles.tabActive]}
            onPress={() => setCurrentScreen('home')}
          >
            <Text style={[styles.tabText, currentScreen === 'home' && styles.tabTextActive]}>
              首页
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, currentScreen === 'stats' && styles.tabActive]}
            onPress={() => setCurrentScreen('stats')}
          >
            <Text style={[styles.tabText, currentScreen === 'stats' && styles.tabTextActive]}>
              数据
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingBottom: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 15,
  },
  tabActive: {
    borderTopWidth: 2,
    borderTopColor: '#4CAF50',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  tabTextActive: {
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
