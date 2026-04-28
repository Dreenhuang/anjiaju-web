/**
 * 自动初始化 Supabase 数据库
 */

const axios = require('axios');

const supabaseUrl = 'https://iwjbfffykzkyzcmoniqy.supabase.co';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SUPABASE_SERVICE_ROLE_KEY_HERE';

const headers = {
  'apikey': serviceRoleKey,
  'Authorization': `Bearer ${serviceRoleKey}`,
  'Content-Type': 'application/json',
  'Prefer': 'resolution=merge-duplicates'
};

async function executeSQL(sql, description) {
  try {
    console.log(`正在执行: ${description}...`);
    
    // 使用 Supabase REST API 执行 SQL
    const response = await axios.post(
      `${supabaseUrl}/rest/v1/rpc/exec_sql`,
      { sql },
      { headers }
    );
    
    console.log(`  ✓ ${description} 成功`);
    return true;
  } catch (error) {
    // 如果 exec_sql 函数不存在，尝试直接查询
    if (error.response?.status === 404) {
      console.log(`  ⚠ ${description} 需要手动执行（exec_sql 函数不存在）`);
      return false;
    }
    console.log(`  ✗ ${description} 失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

async function createTable(tableName, columns) {
  const sql = `CREATE TABLE IF NOT EXISTS ${tableName} (${columns})`;
  return await executeSQL(sql, `创建 ${tableName} 表`);
}

async function insertData(tableName, columns, values) {
  try {
    const response = await axios.post(
      `${supabaseUrl}/rest/v1/${tableName}`,
      values,
      { 
        headers: {
          ...headers,
          'Prefer': 'resolution=merge-duplicates'
        }
      }
    );
    console.log(`  ✓ ${tableName} 数据插入成功`);
    return true;
  } catch (error) {
    console.log(`  ✗ ${tableName} 数据插入失败: ${error.response?.data?.message || error.message}`);
    return false;
  }
}

async function initDatabase() {
  console.log('========================================');
  console.log('开始自动初始化 Supabase 数据库');
  console.log('========================================\n');

  // 1. 创建 banners 表
  await createTable('banners', `
    id SERIAL PRIMARY KEY,
    title VARCHAR(500) NOT NULL DEFAULT '',
    title_en VARCHAR(500) DEFAULT '',
    image VARCHAR(1000) NOT NULL DEFAULT '',
    link VARCHAR(500) DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  `);

  // 2. 创建 categories 表
  await createTable('categories', `
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL DEFAULT '',
    name_en VARCHAR(200) DEFAULT '',
    description TEXT DEFAULT '',
    description_en TEXT DEFAULT '',
    icon VARCHAR(500) DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  `);

  // 3. 创建 products 表
  await createTable('products', `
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
  `);

  // 4. 创建 articles 表
  await createTable('articles', `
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
  `);

  // 5. 创建 inquiries 表
  await createTable('inquiries', `
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL DEFAULT '',
    phone VARCHAR(50) NOT NULL DEFAULT '',
    email VARCHAR(200) DEFAULT '',
    content TEXT DEFAULT '',
    type VARCHAR(50) DEFAULT 'consult',
    status INTEGER DEFAULT 0,
    remark TEXT DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  `);

  // 6. 创建 settings 表
  await createTable('settings', `
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT DEFAULT ''
  `);

  // 7. 创建 admins 表
  await createTable('admins', `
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
  `);

  console.log('\n========================================');
  console.log('数据库表创建完成！');
  console.log('========================================\n');

  // 插入初始数据
  console.log('开始插入初始数据...\n');

  // 插入 banners
  await insertData('banners', null, [
    { title: '芯无醛·材健康·佛山源头工厂高端全屋定制家居', title_en: 'Eco-Friendly Healthy Materials, One-Stop Whole House Custom Furniture', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920', link: '/products', sort_order: 0, status: 1 },
    { title: '专业全屋定制，打造理想家居', title_en: 'Professional Custom Furniture, Create Ideal Home', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920', link: '/cases', sort_order: 1, status: 1 }
  ]);

  // 插入 categories
  await insertData('categories', null, [
    { name: '整体衣柜', name_en: 'Custom Wardrobe', description: '环保板材定制衣柜', description_en: 'Eco-friendly custom wardrobe', sort_order: 0, status: 1 },
    { name: '橱柜定制', name_en: 'Custom Kitchen', description: '进口五金石英石台面', description_en: 'Imported hardware quartz countertop', sort_order: 1, status: 1 },
    { name: '玄关柜', name_en: 'Entryway Cabinet', description: '多功能玄关收纳', description_en: 'Multi-functional entryway storage', sort_order: 2, status: 1 },
    { name: '电视柜', name_en: 'TV Cabinet', description: '客厅收纳展示中心', description_en: 'Living room storage display center', sort_order: 3, status: 1 },
    { name: '榻榻米', name_en: 'Tatami', description: '天然蔺草透气防潮', description_en: 'Natural rush breathable moisture-proof', sort_order: 4, status: 1 },
    { name: '全屋整装', name_en: 'Whole House', description: '一站式全屋定制', description_en: 'One-stop whole house customization', sort_order: 5, status: 1 }
  ]);

  // 插入 products
  await insertData('products', null, [
    { name: '现代简约衣柜', name_en: 'Modern Wardrobe', category_id: 1, category_name: '整体衣柜', description: '采用E0级环保板材，多层实木结构', price: '¥2999起', cover_image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', status: 1, sort_order: 0 },
    { name: '欧式橱柜', name_en: 'European Kitchen', category_id: 2, category_name: '橱柜定制', description: '进口五金配件，石英石台面', price: '¥5999起', cover_image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', status: 1, sort_order: 1 },
    { name: '日式榻榻米', name_en: 'Japanese Tatami', category_id: 5, category_name: '榻榻米', description: '天然蔺草编织，透气防潮', price: '¥1999起', cover_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', status: 1, sort_order: 2 }
  ]);

  // 插入 articles
  await insertData('articles', null, [
    { title: '安嘉居2024新品发布', title_en: 'Anjiaju 2024 New Products', summary: '推出全新环保系列全屋定制产品', cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', type: 'news', category: '公司新闻', is_top: 1, status: 1, view_count: 128 },
    { title: '如何选择环保板材', title_en: 'How to Choose Eco-Friendly Panels', summary: 'E0级、E1级板材的区别与选择指南', cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', type: 'knowledge', category: '行业知识', is_top: 0, status: 1, view_count: 256 }
  ]);

  // 插入 settings
  await insertData('settings', null, [
    { key: 'site_name', value: '安嘉居' },
    { key: 'site_name_en', value: 'Anjiaju' },
    { key: 'site_description', value: '芯无醛·材健康·佛山源头工厂高端全屋定制家居' },
    { key: 'company_name', value: '佛山市安嘉居家具有限公司' },
    { key: 'contact_phone', value: '0757-88888888' },
    { key: 'contact_email', value: 'info@anjiaju.com' }
  ]);

  // 插入 admin
  await insertData('admins', null, [
    { username: 'admin', password: '$2a$10$8K1p/a0dR1/xkRlC4JJO/.JGH7uqNuGLxC4.j5Hqi8Gq5vS8q6W', nickname: '管理员', role: 'superadmin', status: 1 }
  ]);

  console.log('\n========================================');
  console.log('数据库初始化完成！');
  console.log('========================================');
}

initDatabase().catch(console.error);
