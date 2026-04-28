-- =============================================
-- 佛山安嘉居家居企业官网 - Supabase 数据库结构
-- =============================================

-- 1. Banners 表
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

-- 2. Categories 表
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

-- 3. Products 表
CREATE TABLE IF NOT EXISTS products (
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
);

-- 4. Articles 表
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
    category_en VARCHAR(100) DEFAULT '',
    is_top INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    view_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Inquiries 表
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

-- 6. Settings 表
CREATE TABLE IF NOT EXISTS settings (
    id SERIAL PRIMARY KEY,
    key VARCHAR(100) UNIQUE NOT NULL,
    value TEXT DEFAULT ''
);

-- 7. Admins 表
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

-- =============================================
-- 初始化数据
-- =============================================

-- 插入默认管理员 (密码: admin123)
INSERT INTO admins (username, password, nickname, role) 
VALUES ('admin', '$2a$10$1234567890', '管理员', 'superadmin')
ON CONFLICT (username) DO NOTHING;

-- 插入默认 Banner 数据
INSERT INTO banners (title, title_en, image, link, sort_order, status) VALUES
('芯无醛·材健康·佛山源头工厂高端全屋定制家居', 'Eco-Friendly Healthy Materials, One-Stop Whole House Custom Furniture', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920', '/products', 0, 1),
('专业全屋定制，打造理想家居', 'Professional Custom Furniture, Create Ideal Home', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920', '/cases', 1, 1)
ON CONFLICT DO NOTHING;

-- 插入默认分类数据
INSERT INTO categories (name, name_en, description, description_en, sort_order, status) VALUES
('整体衣柜', 'Custom Wardrobe', '环保板材定制衣柜', 'Eco-friendly custom wardrobe', 0, 1),
('橱柜定制', 'Custom Kitchen', '进口五金石英石台面', 'Imported hardware quartz countertop', 1, 1),
('玄关柜', 'Entryway Cabinet', '多功能玄关收纳', 'Multi-functional entryway storage', 2, 1),
('电视柜', 'TV Cabinet', '客厅收纳展示中心', 'Living room storage display center', 3, 1),
('榻榻米', 'Tatami', '天然蔺草透气防潮', 'Natural rush breathable moisture-proof', 4, 1),
('全屋整装', 'Whole House', '一站式全屋定制', 'One-stop whole house customization', 5, 1)
ON CONFLICT DO NOTHING;

-- 插入默认产品数据
INSERT INTO products (name, name_en, category_id, category_name, description, price, cover_image, status, sort_order) VALUES
('现代简约衣柜', 'Modern Wardrobe', 1, '整体衣柜', '采用E0级环保板材，多层实木结构', '¥2999起', 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', 1, 0),
('欧式橱柜', 'European Kitchen', 2, '橱柜定制', '进口五金配件，石英石台面', '¥5999起', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', 1, 1),
('日式榻榻米', 'Japanese Tatami', 5, '榻榻米', '天然蔺草编织，透气防潮', '¥1999起', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', 1, 2),
('轻奢玄关柜', 'Luxury Entryway Cabinet', 3, '玄关柜', '轻奢设计，多功能收纳', '¥2599起', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600', 1, 3),
('简约电视柜', 'Simple TV Cabinet', 4, '电视柜', '简约设计，大容量收纳', '¥1599起', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', 1, 4),
('全屋定制套餐', 'Whole House Package', 6, '全屋整装', '全屋一站式定制方案', '¥19999起', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', 1, 5)
ON CONFLICT DO NOTHING;

-- 插入默认文章数据
INSERT INTO articles (title, title_en, summary, cover_image, type, category, is_top, status, view_count) VALUES
('安嘉居2024新品发布', 'Anjiaju 2024 New Products', '推出全新环保系列全屋定制产品', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', 'news', '公司新闻', 1, 1, 128),
('如何选择环保板材', 'How to Choose Eco-Friendly Panels', 'E0级、E1级板材的区别与选择指南', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', 'knowledge', '行业知识', 0, 1, 256),
('现代简约风格案例', 'Modern Minimalist Style Case', '90平米两居室全屋定制实景案例', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600', 'case', '实景案例', 1, 1, 512),
('北欧风全屋定制案例', 'Nordic Style Case', '120平米三居室北欧风全屋定制', 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', 'case', '实景案例', 0, 1, 389),
('定制衣柜保养知识', 'Wardrobe Maintenance Tips', '定制衣柜日常保养与清洁指南', 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', 'knowledge', '行业知识', 0, 1, 198)
ON CONFLICT DO NOTHING;

-- 插入默认设置数据
INSERT INTO settings (key, value) VALUES
('site_name', '安嘉居'),
('site_name_en', 'Anjiaju'),
('site_description', '芯无醛·材健康·佛山源头工厂高端全屋定制家居'),
('company_name', '佛山市安嘉居家具有限公司'),
('contact_phone', '0757-88888888'),
('contact_email', 'info@anjiaju.com'),
('contact_address', '佛山市南海区狮山镇大涡塘工业区兴业北路自编4号B3栋之九9卡')
ON CONFLICT (key) DO NOTHING;
