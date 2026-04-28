/**
 * Supabase 数据库类型定义 - 后台管理
 */

export interface banners {
  id: number
  title: string
  title_en: string | null
  image: string
  link: string | null
  sort_order: number | null
  status: number | null
  created_at: string | null
}

export interface categories {
  id: number
  name: string
  name_en: string | null
  description: string | null
  description_en: string | null
  icon: string | null
  sort_order: number | null
  status: number | null
  created_at: string | null
}

export interface products {
  id: number
  name: string
  name_en: string | null
  category_id: number | null
  category_name: string | null
  category_name_en: string | null
  description: string | null
  description_en: string | null
  price: string | null
  price_en: string | null
  material: string | null
  material_en: string | null
  style: string | null
  style_en: string | null
  cover_image: string | null
  status: number | null
  sort_order: number | null
  view_count: number | null
  created_at: string | null
}

export interface articles {
  id: number
  title: string
  title_en: string | null
  summary: string | null
  summary_en: string | null
  content: string | null
  content_en: string | null
  cover_image: string | null
  type: string | null
  category: string | null
  category_en: string | null
  is_top: number | null
  status: number | null
  view_count: number | null
  created_at: string | null
}

export interface inquiries {
  id: number
  name: string
  phone: string
  email: string | null
  content: string | null
  type: string | null
  status: number | null
  remark: string | null
  created_at: string | null
}

export interface settings {
  id: number
  key: string
  value: string | null
}

export interface admins {
  id: number
  username: string
  password: string
  nickname: string | null
  role: string | null
  avatar: string | null
  email: string | null
  phone: string | null
  status: number | null
  last_login: string | null
  login_count: number | null
  created_at: string | null
}

export interface product_images {
  id: number
  product_id: number
  image_url: string
  sort_order: number | null
  created_at: string | null
}

export interface pages {
  id: number
  page_key: string
  title: string | null
  title_en: string | null
  content: string | null
  content_en: string | null
  meta_keywords: string | null
  meta_description: string | null
  status: number | null
  updated_at: string | null
}