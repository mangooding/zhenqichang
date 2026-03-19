// lib/storage.ts - 本地存储方案（无需Supabase即可运行）
import AsyncStorage from '@react-native-async-storage/async-storage';

// 修炼记录类型
export interface PracticeRecord {
  id: string;
  durationSeconds: number;
  qiValue: number;
  createdAt: string;
}

// 用户数据类型
export interface UserStats {
  totalSessions: number;
  totalMinutes: number;
  currentStreak: number;
  maxStreak: number;
  lastPracticeDate: string | null;
  qiValue: number;
}

const STORAGE_KEYS = {
  RECORDS: 'zhenqichang_records',
  STATS: 'zhenqichang_stats',
};

// 生成唯一ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 获取今天日期字符串
function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

// 计算连续打卡天数
function calculateStreak(lastDate: string | null): number {
  if (!lastDate) return 0;
  
  const last = new Date(lastDate);
  const today = new Date();
  const diffTime = today.getTime() - last.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return -1; // 今天已经修炼过
  if (diffDays === 1) return 1; // 连续打卡
  return 0; // 断卡了
}

// 获取所有修炼记录
export async function getRecords(): Promise<PracticeRecord[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.RECORDS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting records:', error);
    return [];
  }
}

// 添加修炼记录
export async function addRecord(durationSeconds: number): Promise<void> {
  try {
    const records = await getRecords();
    const stats = await getStats();
    
    const newRecord: PracticeRecord = {
      id: generateId(),
      durationSeconds,
      qiValue: 10 + (stats.currentStreak > 0 ? 5 : 0), // 基础10点+连续打卡奖励
      createdAt: new Date().toISOString(),
    };
    
    records.push(newRecord);
    await AsyncStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
    
    // 更新统计数据
    await updateStats();
  } catch (error) {
    console.error('Error adding record:', error);
  }
}

// 获取统计数据
export async function getStats(): Promise<UserStats> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.STATS);
    if (data) {
      return JSON.parse(data);
    }
    return {
      totalSessions: 0,
      totalMinutes: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastPracticeDate: null,
      qiValue: 0,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      totalSessions: 0,
      totalMinutes: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastPracticeDate: null,
      qiValue: 0,
    };
  }
}

// 更新统计数据
export async function updateStats(): Promise<void> {
  try {
    const records = await getRecords();
    const currentStats = await getStats();
    
    const today = getTodayString();
    const streakResult = calculateStreak(currentStats.lastPracticeDate);
    
    let newStreak = currentStats.currentStreak;
    if (streakResult === 1) {
      newStreak += 1;
    } else if (streakResult === 0) {
      newStreak = 1;
    }
    // streakResult === -1 表示今天已经修炼过，不更新
    
    const totalQi = records.reduce((sum, r) => sum + r.qiValue, 0);
    
    const newStats: UserStats = {
      totalSessions: records.length,
      totalMinutes: Math.floor(records.reduce((sum, r) => sum + r.durationSeconds, 0) / 60),
      currentStreak: newStreak,
      maxStreak: Math.max(currentStats.maxStreak, newStreak),
      lastPracticeDate: today,
      qiValue: totalQi,
    };
    
    await AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(newStats));
  } catch (error) {
    console.error('Error updating stats:', error);
  }
}

// 获取本周数据（用于图表）
export async function getWeeklyData(): Promise<number[]> {
  try {
    const records = await getRecords();
    const today = new Date();
    const weekData = [0, 0, 0, 0, 0, 0, 0]; // 周一到周日
    
    records.forEach(record => {
      const date = new Date(record.createdAt);
      const diffTime = today.getTime() - date.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays < 7) {
        const dayIndex = date.getDay(); // 0=周日, 1=周一...
        const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1; // 转为 0=周一, 6=周日
        weekData[adjustedIndex] += 1;
      }
    });
    
    return weekData;
  } catch (error) {
    console.error('Error getting weekly data:', error);
    return [0, 0, 0, 0, 0, 0, 0];
  }
}

// 清除所有数据（调试用）
export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.RECORDS);
    await AsyncStorage.removeItem(STORAGE_KEYS.STATS);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
}
