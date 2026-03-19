// components/StatsView.tsx - 统计页面
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { supabase } from '../lib/supabase';

interface Stats {
  totalSessions: number;
  totalMinutes: number;
  currentStreak: number;
  maxStreak: number;
  weeklySessions: number[]; // 最近7天
}

export function StatsView() {
  const [stats, setStats] = useState<Stats>({
    totalSessions: 0,
    totalMinutes: 0,
    currentStreak: 0,
    maxStreak: 0,
    weeklySessions: [0, 0, 0, 0, 0, 0, 0],
  });

  // 加载统计数据（本地存储版本，不依赖Supabase）
  useEffect(() => {
    // TODO: 后续接入Supabase后，从云端获取真实数据
    // 目前使用模拟数据展示界面
  }, []);

  // 计算真气值（游戏化积分）
  const qiValue = stats.totalSessions * 10 + stats.currentStreak * 5;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>修炼数据</Text>
        <View style={styles.qiBadge}>
          <Text style={styles.qiLabel}>真气值</Text>
          <Text style={styles.qiValue}>{qiValue}</Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalSessions}</Text>
          <Text style={styles.statLabel}>总修炼次数</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalMinutes}</Text>
          <Text style={styles.statLabel}>总修炼分钟</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.currentStreak}</Text>
          <Text style={styles.statLabel}>连续打卡</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.maxStreak}</Text>
          <Text style={styles.statLabel}>最高连续</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>近7天修炼</Text>
        <View style={styles.weekChart}>
          {['一', '二', '三', '四', '五', '六', '日'].map((day, index) => (
            <View key={day} style={styles.dayColumn}>
              <View
                style={[
                  styles.dayBar,
                  { height: Math.max(20, stats.weeklySessions[index] * 20) },
                  stats.weeklySessions[index] > 0 && styles.dayBarActive,
                ]}
              />
              <Text style={styles.dayLabel}>{day}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 修炼小贴士</Text>
        <Text style={styles.tipText}>
          每天坚持3分钟，7天即可打通基础经脉。坚持21天，形成稳定习惯。
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  qiBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  qiLabel: {
    color: 'white',
    fontSize: 12,
    opacity: 0.9,
  },
  qiValue: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    gap: 10,
  },
  statCard: {
    width: '47%',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  section: {
    backgroundColor: 'white',
    margin: 10,
    padding: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  weekChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 100,
  },
  dayColumn: {
    alignItems: 'center',
  },
  dayBar: {
    width: 20,
    backgroundColor: '#eee',
    borderRadius: 4,
  },
  dayBarActive: {
    backgroundColor: '#4CAF50',
  },
  dayLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  tipCard: {
    backgroundColor: '#E8F5E9',
    margin: 10,
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
