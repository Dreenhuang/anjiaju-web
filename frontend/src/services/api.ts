/**
 * API 服务 - 基于 Supabase
 * 替代原来的后端 API，直接对接 Supabase 数据库
 */

import { supabase } from './supabase'
import type { banners, categories, products, articles, inquiries, settings } from './supabase-types'

// ============ 前台展示 API ============

// 获取 Banner 列表
export async function getBanners() {
  const { data, error } = await supabase
    .from('banners')
    .select('*')
    .eq('status', 1)
    .order('sort_order', { ascending: true })
  
  if (error) throw error
  return data || []
}

// 获取分类列表
export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('status', 1)
    .order('sort_order', { ascending: true })
  
  if (error) throw error
  return data || []
}

// 获取产品列表
export async function getProducts(categoryId?: number, page = 1, limit = 12) {
  let query = supabase
    .from('products')
    .select('*', { count: 'exact' })
    .eq('status', 1)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)
  
  if (categoryId) {
    query = query.eq('category_id', categoryId)
  }
  
  const { data, error } = await query
  
  if (error) throw error
  return { list: data || [], total: data?.length || 0 }
}

// 获取产品详情
export async function getProductDetail(id: number) {
  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('status', 1)
    .single()
  
  if (error) throw error
  
  // 获取产品图片
  const { data: images } = await supabase
    .from('product_images')
    .select('*')
    .eq('product_id', id)
    .order('sort_order', { ascending: true })
  
  return { ...product, images: images || [] }
}

// 获取文章列表
export async function getArticles(options: {
  category?: string
  type?: string
  page?: number
  limit?: number
} = {}) {
  const { category, type, page = 1, limit = 10 } = options
  
  let query = supabase
    .from('articles')
    .select('id, title, title_en, summary, summary_en, cover_image, category, type, view_count, created_at', { count: 'exact' })
    .eq('status', 1)
    .order('is_top', { ascending: false })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)
  
  if (type) query = query.eq('type', type)
  if (category) query = query.eq('category', category)
  
  const { data, error } = await query
  
  if (error) throw error
  return { list: data || [], total: data?.length || 0 }
}

// 获取文章详情
export async function getArticleDetail(id: number) {
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .eq('status', 1)
    .single()
  
  if (error) throw error
  
  // 增加浏览量
  await supabase
    .from('articles')
    .update({ view_count: (data.view_count || 0) + 1 })
    .eq('id', id)
  
  return data
}

// 获取网站设置
export async function getSettings() {
  const { data, error } = await supabase
    .from('settings')
    .select('key, value')
  
  if (error) throw error
  
  // 转换为对象
  const settingsObj: Record<string, string> = {}
  data?.forEach(item => {
    settingsObj[item.key] = item.value
  })
  
  return settingsObj
}

// 提交咨询
export async function submitInquiry(data: {
  name: string
  phone: string
  email?: string
  content: string
  type?: string
}) {
  const { error } = await supabase
    .from('inquiries')
    .insert([{
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      content: data.content,
      type: data.type || 'consult',
      status: 0
    }])
  
  if (error) throw error
  return { success: true }
}

// ============ 后台管理 API ============

// 获取仪表盘数据
export async function getDashboardData() {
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
  
  return {
    products: productCount || 0,
    articles: articleCount || 0,
    pendingInquiries: inquiryCount || 0,
    totalViews
  }
}

// Banner 管理
export async function getAdminBanners() {
  const { data, error } = await supabase
    .from('banners')
    .select('*')
    .order('sort_order', { ascending: true })
  
  if (error) throw error
  return data || []
}

export async function createBanner(banner: Partial<banners>) {
  const { data, error } = await supabase
    .from('banners')
    .insert([banner])
    .select('id')
    .single()
  
  if (error) throw error
  return data
}

export async function updateBanner(id: number, banner: Partial<banners>) {
  const { error } = await supabase
    .from('banners')
    .update(banner)
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

export async function deleteBanner(id: number) {
  const { error } = await supabase
    .from('banners')
    .delete()
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

// 分类管理
export async function getAdminCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
  
  if (error) throw error
  return data || []
}

export async function createCategory(category: Partial<categories>) {
  const { data, error } = await supabase
    .from('categories')
    .insert([category])
    .select('id')
    .single()
  
  if (error) throw error
  return data
}

export async function updateCategory(id: number, category: Partial<categories>) {
  const { error } = await supabase
    .from('categories')
    .update(category)
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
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
  return { success: true }
}

// 产品管理
export async function getAdminProducts(options: {
  page?: number
  limit?: number
  keyword?: string
} = {}) {
  const { page = 1, limit = 10, keyword } = options
  
  let query = supabase
    .from('products')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)
  
  if (keyword) {
    query = query.or(`name.ilike.%${keyword}%,name_en.ilike.%${keyword}%`)
  }
  
  const { data, error } = await query
  
  if (error) throw error
  return { list: data || [], total: data?.length || 0 }
}

export async function createProduct(product: Partial<products>) {
  const { data, error } = await supabase
    .from('products')
    .insert([product])
    .select('id')
    .single()
  
  if (error) throw error
  return data
}

export async function updateProduct(id: number, product: Partial<products>) {
  const { error } = await supabase
    .from('products')
    .update(product)
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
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
  return { success: true }
}

// 文章管理
export async function getAdminArticles(options: {
  page?: number
  limit?: number
  keyword?: string
  type?: string
} = {}) {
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
  
  const { data, error } = await query
  
  if (error) throw error
  return { list: data || [], total: data?.length || 0 }
}

export async function createArticle(article: Partial<articles>) {
  const { data, error } = await supabase
    .from('articles')
    .insert([{ ...article, view_count: 0 }])
    .select('id')
    .single()
  
  if (error) throw error
  return data
}

export async function updateArticle(id: number, article: Partial<articles>) {
  const { error } = await supabase
    .from('articles')
    .update(article)
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

export async function deleteArticle(id: number) {
  const { error } = await supabase
    .from('articles')
    .delete()
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

// 咨询管理
export async function getAdminInquiries(options: {
  page?: number
  limit?: number
  status?: number
} = {}) {
  const { page = 1, limit = 10, status } = options
  
  let query = supabase
    .from('inquiries')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page - 1) * limit, page * limit - 1)
  
  if (status !== undefined) {
    query = query.eq('status', status)
  }
  
  const { data, error } = await query
  
  if (error) throw error
  return { list: data || [], total: data?.length || 0 }
}

export async function updateInquiry(id: number, data: { status?: number; remark?: string }) {
  const { error } = await supabase
    .from('inquiries')
    .update(data)
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

export async function deleteInquiry(id: number) {
  const { error } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id)
  
  if (error) throw error
  return { success: true }
}

// 设置管理
export async function getAdminSettings() {
  const { data, error } = await supabase
    .from('settings')
    .select('key, value')
  
  if (error) throw error
  
  const settingsObj: Record<string, string> = {}
  data?.forEach(item => {
    settingsObj[item.key] = item.value
  })
  
  return settingsObj
}

export async function saveSettings(settings: Record<string, string>) {
  // 使用 upsert 更新每个设置
  for (const [key, value] of Object.entries(settings)) {
    const { error } = await supabase
      .from('settings')
      .upsert({ key, value }, { onConflict: 'key' })
    
    if (error) throw error
  }
  
  return { success: true }
}