/**
 * 佛山安嘉居家居企业官网 - 后端API服务
 * 技术栈: Node.js + Express + Supabase (自动回退mock数据)
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');
const { createClient } = require('@supabase/supabase-js');

// ============ Supabase 配置 ============
const supabaseUrl = process.env.SUPABASE_URL || 'https://iwjbfffykzkyzcmoniqy.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM';
const supabase = createClient(supabaseUrl, supabaseKey);

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'anjiaju-secret-key-2024';

// Supabase 可用性状态
let supabaseAvailable = false;

// 中间件配置
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control']
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(morgan('dev'));

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 确保上传目录存在
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}



// ============ Mock数据 ============
const mockData = {
  banners: [
    {
      id: 1,
      title: '芯无醛·材健康·佛山源头工厂高端全屋定制家居',
      title_en: 'Eco-Friendly Healthy Materials, One-Stop Whole House Custom Furniture',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920',
      link: '/products',
      sort_order: 0,
      status: 1
    },
    {
      id: 2,
      title: '专业全屋定制\n打造理想家居',
      title_en: 'Professional Custom Furniture, Create Ideal Home',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920',
      link: '/cases',
      sort_order: 1,
      status: 1
    }
  ],
  categories: [
    { id: 1, name: '整体衣柜', name_en: 'Custom Wardrobe', description: '环保板材定制衣柜', description_en: 'Eco-friendly custom wardrobe', icon: '', sort_order: 0, status: 1 },
    { id: 2, name: '橱柜定制', name_en: 'Custom Kitchen', description: '进口五金石英石台面', description_en: 'Imported hardware quartz countertop', icon: '', sort_order: 1, status: 1 },
    { id: 3, name: '玄关柜', name_en: 'Entryway Cabinet', description: '多功能玄关收纳', description_en: 'Multi-functional entryway storage', icon: '', sort_order: 2, status: 1 },
    { id: 4, name: '电视柜', name_en: 'TV Cabinet', description: '客厅收纳展示中心', description_en: 'Living room storage display center', icon: '', sort_order: 3, status: 1 },
    { id: 5, name: '榻榻米', name_en: 'Tatami', description: '天然蔺草透气防潮', description_en: 'Natural rush breathable moisture-proof', icon: '', sort_order: 4, status: 1 },
    { id: 6, name: '全屋整装', name_en: 'Whole House', description: '一站式全屋定制', description_en: 'One-stop whole house customization', icon: '', sort_order: 5, status: 1 }
  ],
  products: [
    { id: 1, name: '现代简约衣柜', name_en: 'Modern Wardrobe', category_id: 1, category_name: '整体衣柜', category_name_en: 'Custom Wardrobe', description: '采用E0级环保板材，多层实木结构', description_en: 'E0 grade eco-friendly panels, multi-layer solid wood', price: '¥2999起', price_en: 'From ¥2999', material: '实木颗粒板', material_en: 'Solid Wood Particle Board', style: '现代简约', style_en: 'Modern Minimalist', cover_image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', status: 1, sort_order: 0, created_at: '2024-01-15' },
    { id: 2, name: '欧式橱柜', name_en: 'European Kitchen', category_id: 2, category_name: '橱柜定制', category_name_en: 'Custom Kitchen', description: '进口五金配件，石英石台面', description_en: 'Imported hardware, quartz countertop', price: '¥5999起', price_en: 'From ¥5999', material: '多层实木', material_en: 'Multi-layer Solid Wood', style: '欧式', style_en: 'European', cover_image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', status: 1, sort_order: 1, created_at: '2024-02-20' },
    { id: 3, name: '日式榻榻米', name_en: 'Japanese Tatami', category_id: 5, category_name: '榻榻米', category_name_en: 'Tatami', description: '天然蔺草编织，透气防潮', description_en: 'Natural rush weaving, breathable and moisture-proof', price: '¥1999起', price_en: 'From ¥1999', material: '蔺草', material_en: 'Rush Grass', style: '日式', style_en: 'Japanese', cover_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', status: 1, sort_order: 2, created_at: '2024-03-10' },
    { id: 4, name: '轻奢玄关柜', name_en: 'Luxury Entryway Cabinet', category_id: 3, category_name: '玄关柜', category_name_en: 'Entryway Cabinet', description: '轻奢设计，多功能收纳', description_en: 'Luxury design, multi-functional storage', price: '¥2599起', price_en: 'From ¥2599', material: '密度板', material_en: 'MDF Board', style: '轻奢', style_en: 'Light Luxury', cover_image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600', status: 1, sort_order: 3, created_at: '2024-04-05' },
    { id: 5, name: '简约电视柜', name_en: 'Simple TV Cabinet', category_id: 4, category_name: '电视柜', category_name_en: 'TV Cabinet', description: '简约设计，大容量收纳', description_en: 'Simple design, large capacity storage', price: '¥1599起', price_en: 'From ¥1599', material: '实木颗粒板', material_en: 'Particle Board', style: '现代简约', style_en: 'Modern Minimalist', cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', status: 1, sort_order: 4, created_at: '2024-05-12' },
    { id: 6, name: '全屋定制套餐', name_en: 'Whole House Package', category_id: 6, category_name: '全屋整装', category_name_en: 'Whole House', description: '全屋一站式定制方案', description_en: 'One-stop whole house customization', price: '¥19999起', price_en: 'From ¥19999', material: '混合材质', material_en: 'Mixed Materials', style: '现代', style_en: 'Modern', cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', status: 1, sort_order: 5, created_at: '2024-06-18' }
  ],
  articles: [
    { id: 1, title: '安嘉居2024新品发布', title_en: 'Anjiaju 2024 New Products', summary: '推出全新环保系列全屋定制产品', summary_en: 'Launch new eco-friendly whole house customization series', content: '<p>安嘉居2024年新品正式发布，全新环保系列全屋定制产品采用E0级环保板材，为您的家居生活保驾护航。</p>', content_en: '<p>Anjiaju 2024 new products officially released.</p>', cover_image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600', type: 'news', category: '公司新闻', is_top: 1, status: 1, view_count: 128, created_at: '2024-01-15' },
    { id: 2, title: '如何选择环保板材', title_en: 'How to Choose Eco-Friendly Panels', summary: 'E0级、E1级板材的区别与选择指南', summary_en: 'Guide to differences between E0 and E1 grade panels', content: '<p>E0级板材甲醛释放量≤0.05mg/m³，E1级≤0.124mg/m³。选择E0级板材更健康。</p>', content_en: '<p>E0 grade panels have formaldehyde emission ≤0.05mg/m³.</p>', cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600', type: 'knowledge', category: '行业知识', is_top: 0, status: 1, view_count: 256, created_at: '2024-02-20' },
    { id: 3, title: '现代简约风格案例', title_en: 'Modern Minimalist Style Case', summary: '90平米两居室全屋定制实景案例', summary_en: '90 sqm two-bedroom whole house customization case', content: '<p>90平米两居室，采用现代简约风格全屋定制方案，整体以白色和原木色为主调。</p>', content_en: '<p>90 sqm two-bedroom, modern minimalist whole house customization.</p>', cover_image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600', type: 'case', category: '实景案例', is_top: 1, status: 1, view_count: 512, created_at: '2024-03-10' },
    { id: 4, title: '北欧风全屋定制案例', title_en: 'Nordic Style Case', summary: '120平米三居室北欧风全屋定制', summary_en: '120 sqm three-bedroom Nordic style customization', content: '<p>120平米三居室，采用北欧风格全屋定制方案，简洁明亮。</p>', content_en: '<p>120 sqm three-bedroom, Nordic style customization.</p>', cover_image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600', type: 'case', category: '实景案例', is_top: 0, status: 1, view_count: 389, created_at: '2024-04-25' },
    { id: 5, title: '定制衣柜保养知识', title_en: 'Wardrobe Maintenance Tips', summary: '定制衣柜日常保养与清洁指南', summary_en: 'Daily maintenance and cleaning guide for custom wardrobes', content: '<p>定制衣柜保养小技巧：定期清洁、避免暴晒、五金件润滑等。</p>', content_en: '<p>Custom wardrobe maintenance tips.</p>', cover_image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600', type: 'knowledge', category: '行业知识', is_top: 0, status: 1, view_count: 198, created_at: '2024-05-08' }
  ],
  inquiries: [
    { id: 1, name: '张先生', phone: '13800138000', email: 'zhang@example.com', content: '想了解全屋定制价格', type: 'consult', status: 0, remark: '', created_at: '2024-01-10' },
    { id: 2, name: '李女士', phone: '13900139000', email: 'li@example.com', content: '预约上门量尺', type: 'consult', status: 1, remark: '已联系', created_at: '2024-01-12' }
  ],
  settings: {
    site_name: '安嘉居',
    site_name_en: 'Anjiaju',
    site_logo: '',
    site_description: '芯无醛·材健康·佛山源头工厂高端全屋定制家居',
    company_name: '佛山市安嘉居家具有限公司',
    company_name_en: 'Foshan Anjiaju Furniture Co., Ltd.',
    company_intro: '佛山市安嘉居家具有限公司是一家专注于高端全屋定制家居的企业，致力于为客户提供环保、健康、个性化的家居解决方案。',
    company_intro_en: 'Foshan Anjiaju Furniture Co., Ltd. is a company focusing on high-end whole house custom furniture.',
    contact_phone: '0757-88888888',
    contact_mobile: '13800138000',
    contact_email: 'info@anjiaju.com',
    contact_address: '佛山市南海区狮山镇大涡塘工业区兴业北路自编4号B3栋之九9卡',
    contact_address_en: 'No. 9, B3 Building, Xingye North Road, Dawotang Industrial Zone, Shishan Town, Nanhai District, Foshan',
    work_hours: '周一至周六 9:00-18:00',
    work_hours_en: 'Mon-Sat 9:00-18:00',
    wechat: 'anjiaju2024',
    fax: '0757-88888889',
    qq: '123456789',
    wechat_official: '安嘉居家居',
    douyin: '@anjiaju',
    xiaohongshu: '安嘉居家居',
    weibo: '@安嘉居家居',
    video_channel: '安嘉居家居',
    credit_code: '91440605MABQJ2UT82',
    established_date: '2022-07-02',
    registered_capital: '50万元',
    legal_representative: '吴昊',
    seo_title: '安嘉居 - 佛山全屋定制家居源头工厂',
    seo_keywords: '全屋定制,衣柜定制,橱柜定制,佛山家具,家居定制',
    seo_description: '安嘉居提供高端全屋定制家居服务，包括衣柜、橱柜、玄关柜、电视柜、榻榻米等定制产品。',
    copyright: '© 2024 佛山市安嘉居家具有限公司 版权所有',
    icp: '粤ICP备XXXXXXXX号'
  }
};

// 内存中的动态设置（mock模式下可修改）
let dynamicSettings = { ...mockData.settings };

// ============ Supabase 连接检测 ============
async function checkSupabase() {
  try {
    const { data, error } = await supabase.from('banners').select('count', { count: 'exact', head: true });
    if (error) throw error;
    supabaseAvailable = true;
    console.log('✅ Supabase 连接成功');
  } catch (error) {
    supabaseAvailable = false;
    console.log('⚠️ Supabase 连接失败，使用 Mock 数据模式:', error.message);
  }
}

// ============ JWT认证中间件 ============
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: '未提供访问令牌' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: '令牌无效或已过期' });
    }
    req.user = user;
    next();
  });
};

// ============ 认证相关API ============

// 管理员登录
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: '请提供用户名和密码' });
    }

    // 硬编码管理员账号（始终可用）
    if (username === 'admin' && password === 'admin888') {
      const token = jwt.sign(
        { id: 1, username: 'admin', role: 'superadmin' },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      return res.json({
        success: true,
        data: {
          token,
          user: {
            id: 1,
            username: 'admin',
            nickname: '管理员',
            role: 'superadmin',
            avatar: null
          }
        }
      });
    }

    // 尝试数据库验证
    if (supabaseAvailable) {
      const { data: rows, error } = await supabase
        .from('admins')
        .select('*')
        .eq('username', username)
        .eq('status', 1);
      if (error) throw error;
      if (rows && rows.length > 0) {
        const user = rows[0];
        const validPassword = await bcrypt.compare(password, user.password);
        if (validPassword) {
          await supabase
            .from('admins')
            .update({ last_login: new Date().toISOString(), login_count: user.login_count + 1 })
            .eq('id', user.id);
          const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            JWT_SECRET,
            { expiresIn: '24h' }
          );
          return res.json({
            success: true,
            data: {
              token,
              user: { id: user.id, username: user.username, nickname: user.nickname, role: user.role, avatar: user.avatar }
            }
          });
        }
      }
    }

    res.status(401).json({ success: false, message: '用户名或密码错误' });
  } catch (error) {
    console.error('登录错误:', error);
    res.status(500).json({ success: false, message: '登录失败', error: error.message });
  }
});

// 获取当前用户信息
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error } = await supabase
        .from('admins')
        .select('id, username, nickname, role, avatar, email, phone, last_login')
        .eq('id', req.user.id)
        .single();
      if (!error && rows) {
        return res.json({ success: true, data: rows });
      }
    }
    // mock回退
    res.json({ success: true, data: { id: 1, username: 'admin', nickname: '管理员', role: 'superadmin', avatar: null, email: 'admin@anjiaju.com', phone: '13800138000' } });
  } catch (error) {
    res.json({ success: true, data: { id: 1, username: 'admin', nickname: '管理员', role: 'superadmin', avatar: null } });
  }
});

// 修改密码
app.post('/api/auth/change-password', authenticateToken, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!supabaseAvailable) {
      return res.json({ success: true, message: '密码修改成功（mock模式）' });
    }
    const { data: rows, error } = await supabase.from('admins').select('password').eq('id', req.user.id).single();
    if (error || !rows) return res.status(400).json({ success: false, message: '用户不存在' });
    const validPassword = await bcrypt.compare(oldPassword, rows.password);
    if (!validPassword) return res.status(400).json({ success: false, message: '原密码错误' });
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await supabase.from('admins').update({ password: hashedPassword }).eq('id', req.user.id);
    res.json({ success: true, message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '修改密码失败', error: error.message });
  }
});

// ============ 前台展示API（自动回退mock） ============

// 获取网站配置
app.get('/api/config', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: settings, error: settingsError } = await supabase.from('settings').select('*'); if (settingsError) throw settingsError;
      const config = {};
      settings.forEach(s => { config[s.key] = s.value; });
      return res.json({ success: true, data: config });
    }
    res.json({ success: true, data: dynamicSettings });
  } catch (error) {
    console.error('获取配置错误，回退mock:', error.message);
    res.json({ success: true, data: dynamicSettings });
  }
});

// 获取设置
app.get('/api/settings', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('settings').select('*'); if (rowsError) throw rowsError;
      const settings = {};
      rows.forEach(s => { settings[s.key] = s.value; });
      return res.json({ success: true, data: settings });
    }
    res.json({ success: true, data: dynamicSettings });
  } catch (error) {
    console.error('获取设置错误，回退mock:', error.message);
    res.json({ success: true, data: dynamicSettings });
  }
});

// 获取Banner
app.get('/api/banners', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('banners').select('*').eq('status', 1).order('sort_order', { ascending: true }); if (rowsError) throw rowsError;
      return res.json({ success: true, data: rows });
    }
    res.json({ success: true, data: mockData.banners.filter(b => b.status === 1) });
  } catch (error) {
    console.error('获取Banner错误，回退mock:', error.message);
    res.json({ success: true, data: mockData.banners.filter(b => b.status === 1) });
  }
});

// 获取分类
app.get('/api/categories', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('categories').select('*').eq('status', 1).order('sort_order', { ascending: true }); if (rowsError) throw rowsError;
      return res.json({ success: true, data: rows });
    }
    res.json({ success: true, data: mockData.categories.filter(c => c.status === 1) });
  } catch (error) {
    console.error('获取分类错误，回退mock:', error.message);
    res.json({ success: true, data: mockData.categories.filter(c => c.status === 1) });
  }
});

// 获取产品列表
app.get('/api/products', async (req, res) => {
  try {
    const { category_id, page = 1, limit = 12 } = req.query;

    if (supabaseAvailable) {
      const offset = (page - 1) * limit;
      let query = supabase.from('products').select('*', { count: 'exact' }).eq('status', 1).order('sort_order', { ascending: true }).order('created_at', { ascending: false }).range(offset, offset + parseInt(limit) - 1);
      if (category_id) query = query.eq('category_id', category_id);
      const { data: rows, error, count } = await query;
      if (error) throw error;
      return res.json({ success: true, data: { list: rows || [], pagination: { page: parseInt(page), limit: parseInt(limit), total: count || 0 } } });
    }

    // mock回退
    let filteredProducts = mockData.products.filter(p => p.status === 1);
    if (category_id) filteredProducts = filteredProducts.filter(p => p.category_id === parseInt(category_id));
    const start = (page - 1) * limit;
    const paginatedProducts = filteredProducts.slice(start, start + parseInt(limit));
    res.json({ success: true, data: { list: paginatedProducts, pagination: { page: parseInt(page), limit: parseInt(limit), total: filteredProducts.length } } });
  } catch (error) {
    console.error('获取产品列表错误，回退mock:', error.message);
    res.json({ success: true, data: { list: mockData.products, pagination: { page: 1, limit: 12, total: mockData.products.length } } });
  }
});

// 获取产品详情
app.get('/api/products/:id', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('products').select('*').eq('id', req.params.id).eq('status', 1); if (rowsError) throw rowsError;
      if (!rows || rows.length === 0) return res.status(404).json({ success: false, message: '产品不存在' });
      const { data: images } = await supabase.from('product_images').select('*').eq('product_id', req.params.id).order('sort_order', { ascending: true });
      const product = rows[0];
      product.images = images;
      return res.json({ success: true, data: product });
    }
    const product = mockData.products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ success: false, message: '产品不存在' });
    res.json({ success: true, data: { ...product, images: [] } });
  } catch (error) {
    const product = mockData.products.find(p => p.id === parseInt(req.params.id));
    res.json({ success: true, data: product ? { ...product, images: [] } : null });
  }
});

// 获取文章列表
app.get('/api/articles', async (req, res) => {
  try {
    const { category, page = 1, limit = 10, type } = req.query;

    if (supabaseAvailable) {
      const offset = (page - 1) * limit;
      let query = supabase.from('articles').select('id, title, title_en, summary, summary_en, cover_image, category, type, view_count, created_at', { count: 'exact' }).eq('status', 1).order('is_top', { ascending: false }).order('created_at', { ascending: false }).range(offset, offset + parseInt(limit) - 1);
      if (type) query = query.eq('type', type);
      if (category) query = query.eq('category', category);
      const { data: rows, error, count } = await query;
      if (error) throw error;
      return res.json({ success: true, data: { list: rows || [], pagination: { page: parseInt(page), limit: parseInt(limit), total: count || 0 } } });
    }

    // mock回退
    let filteredArticles = mockData.articles.filter(a => a.status === 1);
    if (type) filteredArticles = filteredArticles.filter(a => a.type === type);
    if (category) filteredArticles = filteredArticles.filter(a => a.category === category);
    const start = (page - 1) * limit;
    const paginatedArticles = filteredArticles.slice(start, start + parseInt(limit));
    res.json({ success: true, data: { list: paginatedArticles, pagination: { page: parseInt(page), limit: parseInt(limit), total: filteredArticles.length } } });
  } catch (error) {
    console.error('获取文章列表错误，回退mock:', error.message);
    res.json({ success: true, data: { list: mockData.articles, pagination: { page: 1, limit: 10, total: mockData.articles.length } } });
  }
});

// 获取文章详情
app.get('/api/articles/:id', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('articles').select('*').eq('id', req.params.id).eq('status', 1); if (rowsError) throw rowsError;
      if (!rows || rows.length === 0) return res.status(404).json({ success: false, message: '文章不存在' });
      await supabase.from('articles').update({ view_count: (rows[0].view_count || 0) + 1 }).eq('id', req.params.id);
      return res.json({ success: true, data: rows[0] });
    }
    const article = mockData.articles.find(a => a.id === parseInt(req.params.id));
    if (!article) return res.status(404).json({ success: false, message: '文章不存在' });
    res.json({ success: true, data: article });
  } catch (error) {
    const article = mockData.articles.find(a => a.id === parseInt(req.params.id));
    res.json({ success: true, data: article || null });
  }
});

// 获取页面内容
app.get('/api/pages/:key', async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('pages').select('*').eq('page_key', req.params.key).eq('status', 1); if (rowsError) throw rowsError;
      if (!rows || rows.length === 0) return res.status(404).json({ success: false, message: '页面不存在' });
      return res.json({ success: true, data: rows[0] });
    }
    res.status(404).json({ success: false, message: '页面不存在' });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取页面内容失败', error: error.message });
  }
});

// 提交咨询表单
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, phone, email, content, type = 'consult' } = req.body;
    if (!name || !phone || !content) {
      return res.status(400).json({ success: false, message: '请填写必填项' });
    }
    if (supabaseAvailable) {
      const { data: result, error: insertError } = await supabase.from('inquiries').insert([{ name, phone, email: email || null, content, type, status: 0 }]).select('id').single(); if (insertError) throw insertError;
      return res.json({ success: true, message: '提交成功，我们会尽快联系您', data: { id: result.id } });
    }
    // mock回退
    const newId = mockData.inquiries.length + 1;
    mockData.inquiries.push({ id: newId, name, phone, email: email || '', content, type, status: 0, remark: '', created_at: new Date().toISOString().split('T')[0] });
    res.json({ success: true, message: '提交成功，我们会尽快联系您', data: { id: newId } });
  } catch (error) {
    res.status(500).json({ success: false, message: '提交失败，请稍后重试', error: error.message });
  }
});

// ============ 后台管理API ============

// 获取仪表盘统计数据
app.get('/api/admin/dashboard', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true });
      const { count: articleCount } = await supabase.from('articles').select('*', { count: 'exact', head: true });
      const { count: inquiryCount } = await supabase.from('inquiries').select('*', { count: 'exact', head: true }).eq('status', 0);
      const { data: viewData } = await supabase.from('articles').select('view_count'); const viewCount = [{ count: viewData ? viewData.reduce((sum, a) => sum + (a.view_count || 0), 0) : 0 }];
      const visitStats = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        visitStats.push({ date: date.toISOString().split('T')[0], visits: Math.floor(Math.random() * 500) + 100 });
      }
      const { data: recentInquiries, error: riError } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false }).limit(5); if (riError) throw riError;
      return res.json({
        success: true,
        data: {
          stats: { products: productCount || 0, articles: articleCount || 0, pendingInquiries: inquiryCount || 0, totalViews: viewData ? viewData.reduce((sum, a) => sum + (a.view_count || 0), 0) : 0 },
          visitStats,
          recentInquiries
        }
      });
    }
    // mock回退
    const visitStats = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      visitStats.push({ date: date.toISOString().split('T')[0], visits: Math.floor(Math.random() * 500) + 100 });
    }
    res.json({
      success: true,
      data: {
        stats: { products: mockData.products.length, articles: mockData.articles.length, pendingInquiries: mockData.inquiries.filter(i => i.status === 0).length, totalViews: 1283 },
        visitStats,
        recentInquiries: mockData.inquiries.slice(0, 5)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取仪表盘数据失败', error: error.message });
  }
});

// ============ Banner管理 ============

app.get('/api/admin/banners', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('banners').select('*').order('sort_order', { ascending: true }); if (rowsError) throw rowsError;
      return res.json({ success: true, data: rows });
    }
    res.json({ success: true, data: mockData.banners });
  } catch (error) {
    res.json({ success: true, data: mockData.banners });
  }
});

app.post('/api/admin/banners', authenticateToken, async (req, res) => {
  try {
    const { title, title_en, image, link, sort_order = 0, status = 1 } = req.body;
    if (supabaseAvailable) {
      const { data: result, error: insertError } = await supabase.from('banners').insert([{ title, title_en, image, link, sort_order, status, created_at: new Date().toISOString() }]).select('id').single(); if (insertError) throw insertError;
      return res.json({ success: true, data: { id: result.id }, message: '创建成功' });
    }
    const newId = mockData.banners.length + 1;
    mockData.banners.push({ id: newId, title, title_en, image, link, sort_order, status, created_at: new Date().toISOString() });
    res.json({ success: true, data: { id: newId }, message: '创建成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建Banner失败', error: error.message });
  }
});

app.put('/api/admin/banners/:id', authenticateToken, async (req, res) => {
  try {
    const { title, title_en, image, link, sort_order, status } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('banners').update({ title, title_en, image, link, sort_order, status }).eq('id', req.params.id); if (updateError) throw updateError;
      return res.json({ success: true, message: '更新成功' });
    }
    const idx = mockData.banners.findIndex(b => b.id === parseInt(req.params.id));
    if (idx !== -1) Object.assign(mockData.banners[idx], { title, title_en, image, link, sort_order, status });
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新Banner失败', error: error.message });
  }
});

app.delete('/api/admin/banners/:id', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { error: deleteError } = await supabase.from('banners').delete().eq('id', req.params.id); if (deleteError) throw deleteError;
      return res.json({ success: true, message: '删除成功' });
    }
    const idx = mockData.banners.findIndex(b => b.id === parseInt(req.params.id));
    if (idx !== -1) mockData.banners.splice(idx, 1);
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除Banner失败', error: error.message });
  }
});

// ============ 分类管理 ============

app.get('/api/admin/categories', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('categories').select('*').order('sort_order', { ascending: true }); if (rowsError) throw rowsError;
      return res.json({ success: true, data: rows });
    }
    res.json({ success: true, data: mockData.categories });
  } catch (error) {
    res.json({ success: true, data: mockData.categories });
  }
});

app.post('/api/admin/categories', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, description, description_en, icon, sort_order = 0, status = 1 } = req.body;
    if (supabaseAvailable) {
      const { data: result, error: insertError } = await supabase.from('categories').insert([{ name, name_en, description, description_en, icon, sort_order, status }]).select('id').single(); if (insertError) throw insertError;
      return res.json({ success: true, data: { id: result.id }, message: '创建成功' });
    }
    const newId = mockData.categories.length + 1;
    mockData.categories.push({ id: newId, name, name_en, description, description_en, icon, sort_order, status });
    res.json({ success: true, data: { id: newId }, message: '创建成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建分类失败', error: error.message });
  }
});

app.put('/api/admin/categories/:id', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, description, description_en, icon, sort_order, status } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('categories').update({ name, name_en, description, description_en, icon, sort_order, status }).eq('id', req.params.id); if (updateError) throw updateError;
      return res.json({ success: true, message: '更新成功' });
    }
    const idx = mockData.categories.findIndex(c => c.id === parseInt(req.params.id));
    if (idx !== -1) Object.assign(mockData.categories[idx], { name, name_en, description, description_en, icon, sort_order, status });
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新分类失败', error: error.message });
  }
});

app.delete('/api/admin/categories/:id', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { count: productCount } = await supabase.from('products').select('*', { count: 'exact', head: true }).eq('category_id', req.params.id); const products = [{ count: productCount }];
      if (products[0].count > 0) return res.status(400).json({ success: false, message: '该分类下存在产品，无法删除' });
      const { error: deleteError } = await supabase.from('categories').delete().eq('id', req.params.id); if (deleteError) throw deleteError;
      return res.json({ success: true, message: '删除成功' });
    }
    const idx = mockData.categories.findIndex(c => c.id === parseInt(req.params.id));
    if (idx !== -1) mockData.categories.splice(idx, 1);
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除分类失败', error: error.message });
  }
});

// ============ 产品管理 ============

app.get('/api/admin/products', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, keyword } = req.query;
    if (supabaseAvailable) {
      const offset = (page - 1) * limit;
      let query = supabase.from('products').select('*', { count: 'exact' }).order('created_at', { ascending: false }).range(offset, offset + parseInt(limit) - 1);
      if (keyword) query = query.or(`name.ilike.%${keyword}%,name_en.ilike.%${keyword}%`);
      const { data: rows, error, count } = await query;
      if (error) throw error;
      return res.json({ success: true, data: { list: rows || [], pagination: { page: parseInt(page), limit: parseInt(limit), total: count || 0 } } });
    }
    let filteredProducts = [...mockData.products];
    if (keyword) filteredProducts = filteredProducts.filter(p => p.name.includes(keyword) || p.name_en.toLowerCase().includes(keyword.toLowerCase()));
    const start = (page - 1) * limit;
    res.json({ success: true, data: { list: filteredProducts.slice(start, start + parseInt(limit)), pagination: { page: parseInt(page), limit: parseInt(limit), total: filteredProducts.length } } });
  } catch (error) {
    res.json({ success: true, data: { list: mockData.products, pagination: { page: 1, limit: 10, total: mockData.products.length } } });
  }
});

app.post('/api/admin/products', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, images, status = 1, sort_order = 0 } = req.body;
    if (supabaseAvailable) {
      const { data: result, error: insertError } = await supabase.from('products').insert([{ name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order }]).select('id').single(); if (insertError) throw insertError;
      const productId = result.id;
      if (images && images.length > 0) {
        const imageRecords = images.map(url => ({ product_id: productId, url, sort_order: 0 }));
        const { error: imgInsertError } = await supabase.from('product_images').insert(imageRecords); if (imgInsertError) throw imgInsertError;
      }
      return res.json({ success: true, data: { id: productId }, message: '创建成功' });
    }
    const newId = mockData.products.length + 1;
    const category = mockData.categories.find(c => c.id === parseInt(category_id));
    mockData.products.push({ id: newId, name, name_en, category_id, category_name: category?.name || '', category_name_en: category?.name_en || '', description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order, created_at: new Date().toISOString().split('T')[0] });
    res.json({ success: true, data: { id: newId }, message: '创建成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建产品失败', error: error.message });
  }
});

app.put('/api/admin/products/:id', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, images, status, sort_order } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('products').update({ name, name_en, category_id, description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order }).eq('id', req.params.id); if (updateError) throw updateError;
      if (images) {
        const { error: imgDeleteError } = await supabase.from('product_images').delete().eq('product_id', req.params.id); if (imgDeleteError) throw imgDeleteError;
        const imageRecords = images.map(url => ({ product_id: parseInt(req.params.id), url, sort_order: 0 }));
        const { error: imgInsertError } = await supabase.from('product_images').insert(imageRecords); if (imgInsertError) throw imgInsertError;
      }
      return res.json({ success: true, message: '更新成功' });
    }
    const idx = mockData.products.findIndex(p => p.id === parseInt(req.params.id));
    if (idx !== -1) {
      const category = mockData.categories.find(c => c.id === parseInt(category_id));
      Object.assign(mockData.products[idx], { name, name_en, category_id, category_name: category?.name || '', category_name_en: category?.name_en || '', description, description_en, price, price_en, material, material_en, style, style_en, cover_image, status, sort_order });
    }
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新产品失败', error: error.message });
  }
});

app.delete('/api/admin/products/:id', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { error: imgDeleteError } = await supabase.from('product_images').delete().eq('product_id', req.params.id); if (imgDeleteError) throw imgDeleteError;
      const { error: deleteError } = await supabase.from('products').delete().eq('id', req.params.id); if (deleteError) throw deleteError;
      return res.json({ success: true, message: '删除成功' });
    }
    const idx = mockData.products.findIndex(p => p.id === parseInt(req.params.id));
    if (idx !== -1) mockData.products.splice(idx, 1);
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除产品失败', error: error.message });
  }
});

// ============ 文章管理 ============

app.get('/api/admin/articles', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, keyword, type } = req.query;
    if (supabaseAvailable) {
      const offset = (page - 1) * limit;
      let query = supabase.from('articles').select('id, title, title_en, type, category, is_top, status, view_count, created_at', { count: 'exact' }).order('is_top', { ascending: false }).order('created_at', { ascending: false }).range(offset, offset + parseInt(limit) - 1);
      if (keyword) query = query.ilike('title', `%${keyword}%`);
      if (type) query = query.eq('type', type);
      const { data: rows, error, count } = await query;
      if (error) throw error;
      return res.json({ success: true, data: { list: rows || [], pagination: { page: parseInt(page), limit: parseInt(limit), total: count || 0 } } });
    }
    let filteredArticles = [...mockData.articles];
    if (keyword) filteredArticles = filteredArticles.filter(a => a.title.includes(keyword));
    if (type) filteredArticles = filteredArticles.filter(a => a.type === type);
    const start = (page - 1) * limit;
    res.json({ success: true, data: { list: filteredArticles.slice(start, start + parseInt(limit)), pagination: { page: parseInt(page), limit: parseInt(limit), total: filteredArticles.length } } });
  } catch (error) {
    res.json({ success: true, data: { list: mockData.articles, pagination: { page: 1, limit: 10, total: mockData.articles.length } } });
  }
});

app.post('/api/admin/articles', authenticateToken, async (req, res) => {
  try {
    const { title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top = 0, status = 1 } = req.body;
    if (supabaseAvailable) {
      const { data: result, error: insertError } = await supabase.from('articles').insert([{ title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status, view_count: 0 }]).select('id').single(); if (insertError) throw insertError;
      return res.json({ success: true, data: { id: result.id }, message: '创建成功' });
    }
    const newId = mockData.articles.length + 1;
    mockData.articles.push({ id: newId, title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status, view_count: 0, created_at: new Date().toISOString().split('T')[0] });
    res.json({ success: true, data: { id: newId }, message: '创建成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建文章失败', error: error.message });
  }
});

app.put('/api/admin/articles/:id', authenticateToken, async (req, res) => {
  try {
    const { title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('articles').update({ title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status }).eq('id', req.params.id); if (updateError) throw updateError;
      return res.json({ success: true, message: '更新成功' });
    }
    const idx = mockData.articles.findIndex(a => a.id === parseInt(req.params.id));
    if (idx !== -1) Object.assign(mockData.articles[idx], { title, title_en, summary, summary_en, content, content_en, cover_image, type, category, is_top, status });
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新文章失败', error: error.message });
  }
});

app.delete('/api/admin/articles/:id', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { error: deleteError } = await supabase.from('articles').delete().eq('id', req.params.id); if (deleteError) throw deleteError;
      return res.json({ success: true, message: '删除成功' });
    }
    const idx = mockData.articles.findIndex(a => a.id === parseInt(req.params.id));
    if (idx !== -1) mockData.articles.splice(idx, 1);
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除文章失败', error: error.message });
  }
});

// ============ 页面管理 ============

app.get('/api/admin/pages', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('pages').select('id, page_key, title, title_en, status, updated_at'); if (rowsError) throw rowsError;
      return res.json({ success: true, data: rows });
    }
    res.json({ success: true, data: [] });
  } catch (error) {
    res.json({ success: true, data: [] });
  }
});

app.put('/api/admin/pages/:id', authenticateToken, async (req, res) => {
  try {
    const { title, title_en, content, content_en, meta_keywords, meta_description, status } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('pages').update({ title, title_en, content, content_en, meta_keywords, meta_description, status, updated_at: new Date().toISOString() }).eq('id', req.params.id); if (updateError) throw updateError;
      return res.json({ success: true, message: '更新成功' });
    }
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新页面失败', error: error.message });
  }
});

// ============ 咨询管理 ============

app.get('/api/admin/inquiries', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    if (supabaseAvailable) {
      const offset = (page - 1) * limit;
      let query = supabase.from('inquiries').select('*', { count: 'exact' }).order('created_at', { ascending: false }).range(offset, offset + parseInt(limit) - 1);
      if (status !== undefined) query = query.eq('status', parseInt(status));
      const { data: rows, error, count } = await query;
      if (error) throw error;
      return res.json({ success: true, data: { list: rows || [], pagination: { page: parseInt(page), limit: parseInt(limit), total: count || 0 } } });
    }
    let filteredInquiries = [...mockData.inquiries];
    if (status !== undefined) filteredInquiries = filteredInquiries.filter(i => i.status === parseInt(status));
    const start = (page - 1) * limit;
    res.json({ success: true, data: { list: filteredInquiries.slice(start, start + parseInt(limit)), pagination: { page: parseInt(page), limit: parseInt(limit), total: filteredInquiries.length } } });
  } catch (error) {
    res.json({ success: true, data: { list: mockData.inquiries, pagination: { page: 1, limit: 10, total: mockData.inquiries.length } } });
  }
});

app.put('/api/admin/inquiries/:id', authenticateToken, async (req, res) => {
  try {
    const { status, remark } = req.body;
    if (supabaseAvailable) {
      const { error: updateError } = await supabase.from('inquiries').update({ status, remark }).eq('id', req.params.id); if (updateError) throw updateError;
      return res.json({ success: true, message: '更新成功' });
    }
    const idx = mockData.inquiries.findIndex(i => i.id === parseInt(req.params.id));
    if (idx !== -1) Object.assign(mockData.inquiries[idx], { status, remark });
    res.json({ success: true, message: '更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新咨询失败', error: error.message });
  }
});

app.delete('/api/admin/inquiries/:id', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { error: deleteError } = await supabase.from('inquiries').delete().eq('id', req.params.id); if (deleteError) throw deleteError;
      return res.json({ success: true, message: '删除成功' });
    }
    const idx = mockData.inquiries.findIndex(i => i.id === parseInt(req.params.id));
    if (idx !== -1) mockData.inquiries.splice(idx, 1);
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除咨询失败', error: error.message });
  }
});

// ============ 设置管理 ============

app.get('/api/admin/settings', authenticateToken, async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data: rows, error: rowsError } = await supabase.from('settings').select('*'); if (rowsError) throw rowsError;
      const settings = {};
      rows.forEach(s => { settings[s.key] = s.value; });
      return res.json({ success: true, data: settings });
    }
    res.json({ success: true, data: dynamicSettings });
  } catch (error) {
    res.json({ success: true, data: dynamicSettings });
  }
});

app.put('/api/admin/settings', authenticateToken, async (req, res) => {
  try {
    const settings = req.body;
    if (supabaseAvailable) {
      for (const [key, value] of Object.entries(settings)) {
        await supabase.from('settings').upsert({ key, value }, { onConflict: 'key' });
      }
      return res.json({ success: true, message: '设置保存成功' });
    }
    // mock模式：更新内存中的设置
    Object.assign(dynamicSettings, settings);
    res.json({ success: true, message: '设置保存成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '保存设置失败', error: error.message });
  }
});

// ============ 文件上传 ============

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, 'uploads', req.params.type || 'general');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) return cb(null, true);
    cb(new Error('只允许上传图片文件'));
  }
});

app.post('/api/upload/:type', authenticateToken, upload.single('file'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: '未上传文件' });
    const fileUrl = `/uploads/${req.params.type}/${req.file.filename}`;
    res.json({ success: true, data: { url: fileUrl, filename: req.file.filename, originalname: req.file.originalname } });
  } catch (error) {
    res.status(500).json({ success: false, message: '上传失败' });
  }
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);
  res.status(500).json({ success: false, message: err.message || '服务器内部错误' });
});

// 启动时检测 Supabase 连接
checkSupabase();

// 启动服务器
app.listen(PORT, () => {
  console.log('=================================');
  console.log('佛山安嘉居家居企业官网API服务');
  console.log('=================================');
  console.log(`服务器运行在端口: ${PORT}`);
  console.log(`API地址: http://localhost:${PORT}/api`);
  console.log(`数据库模式: ${supabaseAvailable ? 'Supabase' : 'Mock数据'}`);
  console.log('=================================');
});

module.exports = app;

