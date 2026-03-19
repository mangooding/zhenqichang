// lib/supabase.ts - Supabase 配置
import { createClient } from '@supabase/supabase-js';

// TODO: 彬哥需要在这里填入自己的 Supabase 配置
// 1. 访问 https://supabase.com 创建项目
// 2. 在 Project Settings -> API 中找到以下信息
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // 例如: https://abcdefgh12345678.supabase.co
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // 例如: eyJhbGciOiJIUzI1NiIs...

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 数据库表结构（需要在 Supabase SQL Editor 中创建）
/*
-- 修炼记录表
CREATE TABLE practice_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  duration_seconds INTEGER NOT NULL,
  qi_value INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户 streak 表
CREATE TABLE user_streaks (
  user_id UUID REFERENCES auth.users(id) PRIMARY KEY,
  current_streak INTEGER DEFAULT 0,
  max_streak INTEGER DEFAULT 0,
  last_practice_date DATE
);

-- 启用 RLS (Row Level Security)
ALTER TABLE practice_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_streaks ENABLE ROW LEVEL SECURITY;

-- 创建策略
CREATE POLICY "Users can only see their own records" ON practice_records
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can only see their own streaks" ON user_streaks
  FOR ALL USING (auth.uid() = user_id);
*/
