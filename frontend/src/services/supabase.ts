/**
 * Supabase 客户端配置
 * 用于前端直接对接 Supabase 数据库
 */

import { createClient } from '@supabase/supabase-js'

// Supabase 配置
const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM'

// 创建 Supabase 客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 导出数据库配置（供其他模块使用）
export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey
}

// 默认导出
export default supabase