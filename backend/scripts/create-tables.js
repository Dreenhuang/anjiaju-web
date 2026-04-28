/**
 * 自动创建 Supabase 数据库表
 */

const axios = require('axios');

const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM';

const tables = [
  {
    name: 'banners',
    sql: `CREATE TABLE IF NOT EXISTS banners (
      id SERIAL PRIMARY KEY,
      title VARCHAR(500) NOT NULL DEFAULT '',
      title_en VARCHAR(500) DEFAULT '',
      image VARCHAR(1000) NOT NULL DEFAULT '',
      link VARCHAR(500) DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      status INTEGER DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  },
  {
    name: 'categories',
    sql: `CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL DEFAULT '',
      name_en VARCHAR(200) DEFAULT '',
      description TEXT DEFAULT '',
      description_en TEXT DEFAULT '',
      icon VARCHAR(500) DEFAULT '',
      sort_order INTEGER DEFAULT 0,
      status INTEGER DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  },
  {
    name: 'products',
    sql: `CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(200) NOT NULL DEFAULT '',
      name_en VARCHAR(200) DEFAULT '',
      category_id INTEGER DEFAULT 0,
      category_name VARCHAR(200) DEFAULT '',
      category_name_en VARCHAR(200) DEFAULT '',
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
    )`
  },
  {
    name: 'articles',
    sql: `CREATE TABLE IF NOT EXISTS articles (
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
      category_en VARCHAR(100) DEFAULT '',
      is_top INTEGER DEFAULT 0,
      status INTEGER DEFAULT 1,
      view_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  },
  {
    name: 'inquiries',
    sql: `CREATE TABLE IF NOT EXISTS inquiries (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL DEFAULT '',
      phone VARCHAR(50) NOT NULL DEFAULT '',
      email VARCHAR(200) DEFAULT '',
      content TEXT DEFAULT '',
      type VARCHAR(50) DEFAULT 'consult',
      status INTEGER DEFAULT 0,
      remark TEXT DEFAULT '',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`
  },
  {
    name: 'settings',
    sql: `CREATE TABLE IF NOT EXISTS settings (
      id SERIAL PRIMARY KEY,
      key VARCHAR(100) UNIQUE NOT NULL,
      value TEXT DEFAULT ''
    )`
  },
  {
    name: 'admins',
    sql: `CREATE TABLE IF NOT EXISTS admins (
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
    )`
  }
];

async function createTable(tableName, sql) {
  try {
    const response = await axios.post(
      `${supabaseUrl}/rest/v1/`,
      { query: sql },
      {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        }
      }
    );
    console.log(`✓ ${tableName} 表创建成功`);
  } catch (error) {
    console.log(`✗ ${tableName} 表创建失败: ${error.response?.data?.message || error.message}`);
  }
}

async function init() {
  console.log('开始创建 Supabase 数据库表...\n');
  
  for (const table of tables) {
    await createTable(table.name, table.sql);
  }
  
  console.log('\n数据库初始化完成!');
}

init();
