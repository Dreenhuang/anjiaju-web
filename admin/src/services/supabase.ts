/**
 * Supabase 客户端配置 - 后台管理
 */

import { createClient } from '@supabase/supabase-js'

// Supabase 配置
const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM'

// 创建 Supabase 客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// 导出配置
export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey
}

// JWT 密钥（与后端一致）
const JWT_SECRET = 'anjiaju-secret-key-2024'

// 手动签名 JWT（用于 Supabase 认证）
export function signToken(userId: number, username: string): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({
    sub: userId,
    username,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400 // 24小时
  }))
  const signature = btoa(`${header}.${payload}.${JWT_SECRET}`)
  return `${header}.${payload}.${signature}`
}

// 验证 JWT
export function verifyToken(token: string): { id: number; username: string } | null {
  try {
    const [header, payload, signature] = token.split('.')
    const expectedSig = btoa(`${header}.${payload}.${JWT_SECRET}`)
    if (signature !== expectedSig) return null
    
    const decoded = JSON.parse(atob(payload))
    if (decoded.exp < Math.floor(Date.now() / 1000)) return null
    
    return { id: decoded.sub, username: decoded.username }
  } catch {
    return null
  }
}

export default supabase