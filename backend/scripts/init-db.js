/**
 * 数据库初始化脚本
 * 创建所有必要的表结构和初始数据
 */

const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'anjiaju',
  multipleStatements: true
};

async function initDatabase() {
  let connection;

  try {
    // 先连接不指定数据库，创建数据库
    const tempConfig = { ...dbConfig };
    delete tempConfig.database;
    connection = await mysql.createConnection(tempConfig);

    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbConfig.database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log('数据库创建成功');

    await connection.end();

    // 重新连接指定数据库
    connection = await mysql.createConnection(dbConfig);

    // 创建管理员表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        nickname VARCHAR(50),
        email VARCHAR(100),
        phone VARCHAR(20),
        avatar VARCHAR(255),
        role ENUM('superadmin', 'admin', 'editor') DEFAULT 'editor',
        status TINYINT DEFAULT 1,
        last_login DATETIME,
        login_count INT DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('admins表创建成功');

    // 创建Banner表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS banners (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(200),
        title_en VARCHAR(200),
        image VARCHAR(500) NOT NULL,
        link VARCHAR(500),
        sort_order INT DEFAULT 0,
        status TINYINT DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('banners表创建成功');

    // 创建分类表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(100) NOT NULL,
        name_en VARCHAR(100),
        description TEXT,
        description_en TEXT,
        icon VARCHAR(100),
        sort_order INT DEFAULT 0,
        status TINYINT DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('categories表创建成功');

    // 创建产品表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(200) NOT NULL,
        name_en VARCHAR(200),
        category_id INT,
        description TEXT,
        description_en TEXT,
        price VARCHAR(50),
        price_en VARCHAR(50),
        material VARCHAR(200),
        material_en VARCHAR(200),
        style VARCHAR(100),
        style_en VARCHAR(100),
        cover_image VARCHAR(500),
        status TINYINT DEFAULT 1,
        sort_order INT DEFAULT 0,
        view_count INT DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('products表创建成功');

    // 创建产品图片表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS product_images (
        id INT PRIMARY KEY AUTO_INCREMENT,
        product_id INT NOT NULL,
        image_url VARCHAR(500) NOT NULL,
        sort_order INT DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('product_images表创建成功');

    // 创建文章表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS articles (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(300) NOT NULL,
        title_en VARCHAR(300),
        summary TEXT,
        summary_en TEXT,
        content LONGTEXT,
        content_en LONGTEXT,
        cover_image VARCHAR(500),
        type ENUM('news', 'case', 'knowledge') DEFAULT 'news',
        category VARCHAR(100),
        is_top TINYINT DEFAULT 0,
        status TINYINT DEFAULT 1,
        view_count INT DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('articles表创建成功');

    // 创建页面表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS pages (
        id INT PRIMARY KEY AUTO_INCREMENT,
        page_key VARCHAR(50) NOT NULL UNIQUE,
        title VARCHAR(200),
        title_en VARCHAR(200),
        content LONGTEXT,
        content_en LONGTEXT,
        meta_keywords VARCHAR(500),
        meta_description VARCHAR(500),
        status TINYINT DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('pages表创建成功');

    // 创建咨询表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        name VARCHAR(50) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(100),
        content TEXT NOT NULL,
        type ENUM('consult', 'cooperation', 'aftersale') DEFAULT 'consult',
        status TINYINT DEFAULT 0,
        remark TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('inquiries表创建成功');

    // 创建设置表
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS settings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        key VARCHAR(100) NOT NULL UNIQUE,
        value TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('settings表创建成功');

    // 插入默认管理员
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await connection.execute(`
      INSERT IGNORE INTO admins (username, password, nickname, role, status) 
      VALUES (?, ?, ?, ?, ?)
    `, ['admin', hashedPassword, '超级管理员', 'superadmin', 1]);
    console.log('默认管理员创建成功');

    // 插入默认设置
    const defaultSettings = [
      ['site_name', '佛山安嘉居家居'],
      ['site_name_en', 'Foshan Anjiaju Furniture'],
      ['site_description', '芯无醛·材健康·佛山源头工厂高端全屋定制家居'],
      ['site_description_en', 'Eco-Friendly Healthy Materials, One-Stop Whole House Custom Furniture from Foshan Factory'],
      ['company_name', '佛山市安嘉居家具有限公司'],
      ['company_name_en', 'Foshan Anjiaju Furniture Co., Ltd.'],
      ['company_intro', '佛山市安嘉居家具有限公司是一家专注于高端全屋定制家居的企业，致力于为客户提供环保、健康、个性化的家居解决方案。'],
      ['company_intro_en', 'Foshan Anjiaju Furniture Co., Ltd. is a company focusing on high-end whole house custom furniture, committed to providing eco-friendly, healthy and personalized home solutions.'],
      ['credit_code', '91440605MABQJ2UT82'],
      ['established_date', '2022-07-02'],
      ['registered_capital', '50万元'],
      ['legal_representative', '吴昊'],
      ['contact_address', '佛山市南海区狮山镇大涡塘工业区兴业北路自编4号B3栋之九9卡'],
      ['contact_address_en', 'No. 9, B3 Building, No. 4 Xingye North Road, Dawotang Industrial Zone, Shishan Town, Nanhai District, Foshan City'],
      ['contact_phone', '0757-88888888'],
      ['contact_mobile', '13794628888'],
      ['contact_email', 'info@anjiaju.com'],
      ['work_hours', '周一至周六 8:30-18:00'],
      ['work_hours_en', 'Mon-Sat 8:30-18:00'],
      ['wechat', 'anjiaju2022'],
      ['wechat_official', '安嘉居家居'],
      ['douyin', '@anjiaju'],
      ['xiaohongshu', '安嘉居家居'],
      ['weibo', '@安嘉居家居'],
      ['video_channel', '安嘉居家居'],
      ['fax', '0757-88888889'],
      ['qq', '123456789'],
      ['copyright', '2024 佛山市安嘉居家具有限公司 版权所有'],
      ['icp', '粤ICP备XXXXXXXX号'],
      ['seo_title', '佛山安嘉居家居-全屋定制家具源头工厂'],
      ['seo_keywords', '佛山全屋定制,家具工厂,全屋定制家具,定制衣柜,定制橱柜,佛山家具'],
      ['seo_description', '佛山安嘉居家居，专注全屋定制家具，佛山源头工厂直供，环保无醛板材，一站式设计生产安装服务']
    ];

    for (const [key, value] of defaultSettings) {
      await connection.execute(
        'INSERT IGNORE INTO settings (key, value) VALUES (?, ?)',
        [key, value]
      );
    }
    console.log('默认设置创建成功');

    // 插入默认页面
    const defaultPages = [
      ['home', '首页', 'Home', '', ''],
      ['about', '关于我们', 'About Us', '', ''],
      ['contact', '联系我们', 'Contact Us', '', '']
    ];

    for (const [key, title, titleEn] of defaultPages) {
      await connection.execute(
        'INSERT IGNORE INTO pages (page_key, title, title_en) VALUES (?, ?, ?)',
        [key, title, titleEn]
      );
    }
    console.log('默认页面创建成功');

    // 插入示例分类
    const defaultCategories = [
      ['整体衣柜定制', 'Whole Wardrobe Customization', '全屋定制衣柜、衣帽间', 'Custom wardrobes and cloakrooms', '', 1],
      ['橱柜定制', 'Kitchen Cabinet Customization', '整体橱柜、厨房定制', 'Custom kitchen cabinets', '', 2],
      ['玄关柜', 'Entryway Cabinet', '入户玄关柜定制', 'Custom entryway cabinets', '', 3],
      ['电视柜', 'TV Cabinet', '客厅电视柜定制', 'Custom TV cabinets', '', 4],
      ['榻榻米', 'Tatami', '日式榻榻米定制', 'Custom tatami rooms', '', 5],
      ['全屋整装', 'Whole House Decoration', '全屋整装定制服务', 'Whole house decoration service', '', 6]
    ];

    for (const [name, nameEn, desc, descEn, icon, sort] of defaultCategories) {
      await connection.execute(
        'INSERT IGNORE INTO categories (name, name_en, description, description_en, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?)',
        [name, nameEn, desc, descEn, icon, sort]
      );
    }
    console.log('示例分类创建成功');

    console.log('\n=================================');
    console.log('数据库初始化完成！');
    console.log('=================================');
    console.log('默认管理员账号: admin');
    console.log('默认管理员密码: admin123');
    console.log('=================================');

  } catch (error) {
    console.error('数据库初始化错误:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDatabase();
