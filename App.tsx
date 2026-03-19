// App.tsx - 真气场主应用
import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { HomeView } from './components/HomeView';
import { PracticeTimer } from './components/PracticeTimer';
import { StatsView } from './components/StatsView';

type Screen = 'home' | 'practice' | 'stats';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [currentStreak, setCurrentStreak] = useState(0);
  const [qiValue, setQiValue] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);

  // 开始修炼
  const handleStartPractice = () => {
    setCurrentScreen('practice');
  };

  // 修炼完成
  const handlePracticeComplete = (duration: number) => {
    // 更新统计数据
    setTotalSessions(prev => prev + 1);
    setQiValue(prev => prev + 10);
    // TODO: 这里应该检查是否是连续打卡
    setCurrentStreak(prev => prev + 1);
    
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
            currentStreak={currentStreak}
            qiValue={qiValue}
          />
        );
    }
  };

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
