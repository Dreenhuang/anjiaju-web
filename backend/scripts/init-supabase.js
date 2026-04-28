/**
 * 佛山安嘉居家居企业官网 - Supabase 数据库初始化脚本
 */

const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM'

const supabase = createClient(supabaseUrl, supabaseKey)

async function initDatabase() {
  console.log('开始初始化 Supabase 数据库...')

  // 创建 banners 表
  const { error: bannersError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS banners (
        id SERIAL PRIMARY KEY,
        title VARCHAR(500) NOT NULL DEFAULT '',
        title_en VARCHAR(500) DEFAULT '',
        image VARCHAR(1000) NOT NULL DEFAULT '',
        link VARCHAR(500) DEFAULT '',
        sort_order INTEGER DEFAULT 0,
        status INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (bannersError) {
    console.log('banners 表创建/检查:', bannersError.message)
  } else {
    console.log('✓ banners 表就绪')
  }

  // 创建 categories 表
  const { error: categoriesError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL DEFAULT '',
        name_en VARCHAR(200) DEFAULT '',
        description TEXT DEFAULT '',
        description_en TEXT DEFAULT '',
        icon VARCHAR(500) DEFAULT '',
        sort_order INTEGER DEFAULT 0,
        status INTEGER DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (categoriesError) {
    console.log('categories 表创建/检查:', categoriesError.message)
  } else {
    console.log('✓ categories 表就绪')
  }

  // 创建 products 表
  const { error: productsError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL DEFAULT '',
        name_en VARCHAR(200) DEFAULT '',
        category_id INTEGER DEFAULT 0,
        description TEXT DEFAULT '',
        description_en TEXT DEFAULT '',
        price VARCHAR(100) DEFAULT '',
        price_en VARCHAR(100) DEFAULT '',
        material VARCHAR(200) DEFAULT '',
        material_en VARCHAR(200) DEFAULT '',
        style VARCHAR(100) DEFAULT '',
        style_en VARCHAR(100) DEFAULT '',
        cover_image VARCHAR(1000) DEFAULT '',
        status INTEGER DEFAULT 1,
        sort_order INTEGER DEFAULT 0,
        view_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (productsError) {
    console.log('products 表创建/检查:', productsError.message)
  } else {
    console.log('✓ products 表就绪')
  }

  // 创建 articles 表
  const { error: articlesError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS articles (
        id SERIAL PRIMARY KEY,
        title VARCHAR(500) NOT NULL DEFAULT '',
        title_en VARCHAR(500) DEFAULT '',
        summary TEXT DEFAULT '',
        summary_en TEXT DEFAULT '',
        content TEXT DEFAULT '',
        content_en TEXT DEFAULT '',
        cover_image VARCHAR(1000) DEFAULT '',
        type VARCHAR(50) DEFAULT 'news',
        category VARCHAR(100) DEFAULT '',
        is_top INTEGER DEFAULT 0,
        status INTEGER DEFAULT 1,
        view_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (articlesError) {
    console.log('articles 表创建/检查:', articlesError.message)
  } else {
    console.log('✓ articles 表就绪')
  }

  // 创建 inquiries 表
  const { error: inquiriesError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS inquiries (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL DEFAULT '',
        phone VARCHAR(50) NOT NULL DEFAULT '',
        email VARCHAR(200) DEFAULT '',
        content TEXT DEFAULT '',
        type VARCHAR(50) DEFAULT 'consult',
        status INTEGER DEFAULT 0,
        remark TEXT DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (inquiriesError) {
    console.log('inquiries 表创建/检查:', inquiriesError.message)
  } else {
    console.log('✓ inquiries 表就绪')
  }

  // 创建 settings 表
  const { error: settingsError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS settings (
        id SERIAL PRIMARY KEY,
        key VARCHAR(100) UNIQUE NOT NULL,
        value TEXT DEFAULT ''
      );
    `
  })
  if (settingsError) {
    console.log('settings 表创建/检查:', settingsError.message)
  } else {
    console.log('✓ settings 表就绪')
  }

  // 创建 admins 表
  const { error: adminsError } = await supabase.rpc('exec', {
    sql: `
      CREATE TABLE IF NOT EXISTS admins (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        nickname VARCHAR(100) DEFAULT '',
        role VARCHAR(50) DEFAULT 'admin',
        avatar VARCHAR(500) DEFAULT '',
        email VARCHAR(200) DEFAULT '',
        phone VARCHAR(50) DEFAULT '',
        status INTEGER DEFAULT 1,
        last_login TIMESTAMP,
        login_count INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `
  })
  if (adminsError) {
    console.log('admins 表创建/检查:', adminsError.message)
  } else {
    console.log('✓ admins 表就绪')
  }

  console.log('\n数据库初始化完成!')
}

initDatabase().catch(console.error)
