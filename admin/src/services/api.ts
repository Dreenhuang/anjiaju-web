/**
 * 后台管理 API - 基于 Supabase
 */

import { supabase, signToken, verifyToken } from './supabase'
import type { banners, categories, products, articles, inquiries, settings, admins } from './supabase-types'

// 模拟用户（用于本地认证）
const MOCK_ADMIN = {
  id: 1,
  username: 'admin',
  password: 'admin888',
  nickname: '管理员',
  role: 'superadmin'
}

// ============ 认证 API ============

// 管理员登录
export async function login(username: string, password: string) {
  // 使用 mock 管理员验证（与原后端一致）
  if (username === MOCK_ADMIN.username && password === MOCK_ADMIN.password) {
    const token = signToken(MOCK_ADMIN.id, MOCK_ADMIN.username)
    return {
      success: true,
      data: {
        token,
        user: {
          id: MOCK_ADMIN.id,
          username: MOCK_ADMIN.username,
          nickname: MOCK_ADMIN.nickname,
          role: MOCK_ADMIN.role,
          avatar: null
        }
      }
    }
  }

  // 尝试从数据库验证
  const { data, error } = await supabase
    .from('admins')
    .select('*')
    .eq('username', username)
    .eq('status', 1)
    .single()

  if (error || !data) {
    throw new Error('用户名或密码错误')
  }

  // 简单密码验证（实际应该用 bcrypt）
  if (data.password !== password) {
    throw new Error('用户名或密码错误')
  }

  const token = signToken(data.id, data.username)
  
  // 更新登录信息
  await supabase
    .from('admins')
    .update({ last_login: new Date().toISOString(), login_count: (data.login_count || 0) + 1 })
    .eq('id', data.id)

  return {
    success: true,
    data: {
      token,
      user: {
        id: data.id,
        username: data.username,
        nickname: data.nickname,
        role: data.role,
        avatar: data.avatar
      }
    }
  }
}

// 获取当前用户
export async function getCurrentUser(token: string) {
  const user = verifyToken(token)
  if (!user) {
    throw new Error('令牌无效或已过期')
  }

  return {
    success: true,
    data: {
      id: user.id,
      username: user.username,
      nickname: '管理员',
      role: 'superadmin',
      avatar: null
    }
  }
}

// 修改密码
export async function changePassword(token: string, oldPassword: string, newPassword: string) {
  const user = verifyToken(token)
  if (!user) {
    throw new Error('令牌无效或已过期')
  }

  // 使用 mock 验证
  if (user.username === 'admin') {
    if (oldPassword !== 'admin888') {
      throw new Error('原密码错误')
    }
    return { success: true, message: '密码修改成功' }
  }

  // 数据库验证
  const { data } = await supabase
    .from('admins')
    .select('password')
    .eq('id', user.id)
    .single()

  if (!data || data.password !== oldPassword) {
    throw new Error('原密码错误')
  }

  await supabase
    .from('admins')
    .update({ password: newPassword })
    .eq('id', user.id)

  return { success: true, message: '密码修改成功' }
}

// ============ 仪表盘 API ============

export async function getDashboard() {
  const { count: productCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })

  const { count: articleCount } = await supabase
    .from('articles')
    .select('*', { count: 'exact', head: true })

  const { count: inquiryCount } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true })
    .eq('status', 0)

  const { data: articles } = await supabase
    .from('articles')
    .select('view_count')

  const totalViews = articles?.reduce((sum, a) => sum + (a.view_count || 0), 0) || 0

  // 获取最近咨询
  const { data: recentInquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5)

  // 生成访问统计（模拟数据）
  const visitStats = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    visitStats.push({
      date: date.toISOString().split('T')[0],
      visits: Math.floor(Math.random() * 500) + 100
    })
  }

  return {
    success: true,
    data: {
      stats: {
        products: productCount || 0,
        articles: articleCount || 0,
        pendingInquiries: inquiryCount || 0,
        totalViews
      },
      visitStats,
      recentInquiries: recentInquiries || []
    }
  }
}

// ============ Banner 管理 ============

export async function getBanners() {
  const { data, error } = await supabase
    .from('banners')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return { success: true, data: data || [] }
}

export async function createBanner(banner: Partial<banners>) {
  const { data, error } = await supabase
    .from('banners')
    .insert([banner])
    .select('id')
    .single()

  if (error) throw error
  return { success: true, data: { id: data.id }, message: '创建成功' }
}

export async function updateBanner(id: number, banner: Partial<banners>) {
  const { error } = await supabase
    .from('banners')
    .update(banner)
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '更新成功' }
}

export async function deleteBanner(id: number) {
  const { error } = await supabase
    .from('banners')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '删除成功' }
}

// ============ 分类管理 ============

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })

  if (error) throw error
  return { success: true, data: data || [] }
}

export async function createCategory(category: Partial<categories>) {
  const { data, error } = await supabase
    .from('categories')
    .insert([category])
    .select('id')
    .single()

  if (error) throw error
  return { success: true, data: { id: data.id }, message: '创建成功' }
}

export async function updateCategory(id: number, category: Partial<categories>) {
  const { error } = await supabase
    .from('categories')
    .update(category)
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '更新成功' }
}

export async function deleteCategory(id: number) {
  // 检查是否有产品使用此分类
  const { count } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })
    .eq('category_id', id)

  if (count && count > 0) {
    throw new Error('该分类下存在产品，无法删除')
  }

  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '删除成功' }
}

// ============ 产品管理 ============

export async function getProducts(options: { page?: number; limit?: number; keyword?: string } = {}) {
  const { page = 1, limit = 10, keyword } = options

  let query = supabase
    .from('products')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (keyword) {
    query = query.or(`name.ilike.%${keyword}%,name_en.ilike.%${keyword}%`)
  }

  const { data, error, count } = await query

  if (error) throw error
  return { success: true, data: { list: data || [], pagination: { page, limit, total: count || 0 } } }
}

export async function createProduct(product: Partial<products>) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select('id')
    .single()

  if (error) throw error
  return { success: true, data: { id: data.id }, message: '创建成功' }
}

export async function updateProduct(id: number, product: Partial<products>) {
  const { error } = await supabase
    .from('products')
    .update(product)
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '更新成功' }
}

export async function deleteProduct(id: number) {
  // 删除产品图片
  await supabase
    .from('product_images')
    .delete()
    .eq('product_id', id)

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '删除成功' }
}

// ============ 文章管理 ============

export async function getArticles(options: { page?: number; limit?: number; keyword?: string; type?: string } = {}) {
  const { page = 1, limit = 10, keyword, type } = options

  let query = supabase
    .from('articles')
    .select('id, title, title_en, type, category, is_top, status, view_count, created_at', { count: 'exact' })
    .order('is_top', { ascending: false })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (keyword) {
    query = query.ilike('title', `%${keyword}%`)
  }
  if (type) {
    query = query.eq('type', type)
  }

  const { data, error, count } = await query

  if (error) throw error
  return { success: true, data: { list: data || [], pagination: { page, limit, total: count || 0 } } }
}

export async function createArticle(article: Partial<articles>) {
  const { data, error } = await supabase
    .from('articles')
    .insert([{ ...article, view_count: 0 }])
    .select('id')
    .single()

  if (error) throw error
  return { success: true, data: { id: data.id }, message: '创建成功' }
}

export async function updateArticle(id: number, article: Partial<articles>) {
  const { error } = await supabase
    .from('articles')
    .update(article)
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '更新成功' }
}

export async function deleteArticle(id: number) {
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '删除成功' }
}

// ============ 咨询管理 ============

export async function getInquiries(options: { page?: number; limit?: number; status?: number } = {}) {
  const { page = 1, limit = 10, status } = options

  let query = supabase
    .from('inquiries')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)

  if (status !== undefined) {
    query = query.eq('status', status)
  }

  const { data, error, count } = await query

  if (error) throw error
  return { success: true, data: { list: data || [], pagination: { page, limit, total: count || 0 } } }
}

export async function updateInquiry(id: number, data: { status?: number; remark?: string }) {
  const { error } = await supabase
    .from('inquiries')
    .update(data)
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '更新成功' }
}

export async function deleteInquiry(id: number) {
  const { error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id)

  if (error) throw error
  return { success: true, message: '删除成功' }
}

// ============ 设置管理 ============

export async function getSettings() {
  const { data, error } = await supabase
    .from('settings')
    .select('key, value')

  if (error) throw error

  const settingsObj: Record<string, string> = {}
  data?.forEach(item => {
    settingsObj[item.key] = item.value
  })

  return { success: true, data: settingsObj }
}

export async function saveSettings(settings: Record<string, string>) {
  for (const [key, value] of Object.entries(settings)) {
    const { error } = await supabase
      .from('settings')
      .upsert({ key, value }, { onConflict: 'key' })

    if (error) throw error
  }

  return { success: true, message: '设置保存成功' }
}