# 佛山安嘉居家居企业官网 - 产品需求规划文档

**文档编号**: PRD-AJJ-M001-20260423  
**版本**: V1.0  
**创建日期**: 2026年4月23日  
**产品经理**: 产品经理  

---

## 一、项目概述

### 1.1 项目背景
佛山安嘉居家居（佛山市安嘉居家具有限公司）成立于2022年7月，注册资本50万，位于佛山市南海区狮山镇。主营佛山工厂全屋定制家具，品牌理念"芯无醛·材健康·佛山源头工厂高端全屋定制家居"。

### 1.2 核心目标
1. 打造轻奢简约家居风格官网，突出佛山源头工厂优势
2. 实现中英文双语无缝切换，适配国内外客户
3. 搭建可视化零代码管理后台，支持自主运维
4. 1个月内完成开发上线，PC首页加载速度≤2秒

---

## 二、功能模块清单

### 2.1 前台官网功能模块（用户端）

| 模块 | 功能点 | 优先级 | 说明 |
|------|--------|--------|------|
| **通用功能** | 中英文双语切换 | P0 | 全站一键切换，内容同步对应 |
| | 响应式导航栏 | P0 | 固定顶部，下拉菜单，双语栏目 |
| | 页脚信息展示 | P0 | 企业信息、联系方式、版权信息 |
| | 全局搜索 | P1 | 支持产品/案例/文章搜索 |
| | 响应式适配 | P0 | PC/平板/手机全终端适配 |
| **首页** | Banner轮播 | P0 | 3-5组高清轮播，双语slogan |
| | 品牌核心理念区 | P0 | 环保无醛、源头工厂、一站式定制 |
| | 核心系列推荐 | P0 | 爆款定制系列展示，支持排序 |
| | 核心优势展示 | P0 | 8大优势图标+文案展示 |
| | 案例/新闻预览 | P1 | 最新内容预览，后台可控数量 |
| | 咨询入口 | P0 | 悬浮咨询按钮，一键联系 |
| **关于我们** | 企业简介 | P0 | 品牌介绍+工厂实景图 |
| | 发展历程 | P1 | 时间轴展示 |
| | 工厂实力 | P1 | 团队、设备、产能展示 |
| | 资质认证 | P1 | 环保/生产/外贸资质展示 |
| **全屋定制中心** | 分类导航 | P0 | 左侧多级分类，后台可配置 |
| | 产品列表 | P0 | 网格布局，分页排序 |
| | 产品详情 | P0 | 轮播图+参数+报价+咨询 |
| **新闻动态** | 资讯列表 | P1 | 分类筛选，分页展示 |
| | 文章详情 | P1 | 富文本展示，相关推荐 |
| **联系我们** | 联系信息 | P0 | 地址/电话/邮箱/地图 |
| | 咨询表单 | P0 | 姓名/电话/需求/留言 |
| | 合作留言 | P2 | 留言板功能 |

### 2.2 后台管理功能模块（管理端）

| 模块 | 功能点 | 优先级 | 说明 |
|------|--------|--------|------|
| **登录权限** | 管理员登录 | P0 | 账号+密码+验证码 |
| | 角色分权 | P0 | 超级管理员/内容编辑/产品管理员 |
| | 操作日志 | P1 | 全操作留痕追溯 |
| **内容管理** | 首页内容管理 | P0 | Banner/理念/系列/优势/案例/咨询 |
| | 页面元素管理 | P0 | 导航/页脚/LOGO/配色/字体 |
| | 文章管理 | P0 | 发布/编辑/删除/置顶，富文本编辑 |
| | 草稿箱 | P1 | 自动保存草稿 |
| **产品管理** | 分类管理 | P0 | 多级分类，双语配置 |
| | 产品管理 | P0 | 增删改查，上下架，批量操作 |
| | 双语同步 | P0 | 中英文独立编辑，一键关联 |
| **双语管理** | 语言包管理 | P0 | 全站文案管理，Excel导入导出 |
| | 翻译辅助 | P1 | 智能翻译，术语预设 |
| | 同步管控 | P1 | 自动/手动同步配置 |
| **系统设置** | 基础设置 | P0 | 站点名称/LOGO/联系信息 |
| | SEO设置 | P0 | 全站+单页面SEO配置 |
| | 安全备份 | P1 | 密码规则/自动备份 |
| | 通用参数 | P1 | 轮播速度/分页数量等 |
| **数据统计** | 访问数据 | P1 | PV/UV/来源/终端分布 |
| | 产品数据 | P1 | 浏览/咨询/转化统计 |
| | 表单数据 | P1 | 咨询量统计，Excel导出 |

---

## 三、数据库ER图设计

### 3.1 数据库表结构总览

```
┌─────────────────────────────────────────────────────────────────┐
│                        用户权限模块                              │
├─────────────────────────────────────────────────────────────────┤
│  admins          - 管理员表                                      │
│  admin_roles     - 管理员角色表                                  │
│  roles           - 角色表                                        │
│  permissions     - 权限表                                        │
│  role_permissions - 角色权限关联表                               │
│  operation_logs  - 操作日志表                                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        内容管理模块                              │
├─────────────────────────────────────────────────────────────────┤
│  pages           - 页面配置表                                    │
│  page_sections   - 页面区块表                                    │
│  banners         - 轮播图表                                      │
│  articles        - 文章表                                        │
│  article_categories - 文章分类表                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        产品管理模块                              │
├─────────────────────────────────────────────────────────────────┤
│  products        - 产品表                                        │
│  product_categories - 产品分类表                                 │
│  product_images  - 产品图片表                                    │
│  product_specs   - 产品规格表                                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        多语言模块                                │
├─────────────────────────────────────────────────────────────────┤
│  languages       - 语言表                                        │
│  translations    - 翻译表                                        │
│  translation_groups - 翻译分组表                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        系统配置模块                              │
├─────────────────────────────────────────────────────────────────┤
│  settings        - 系统设置表                                    │
│  seo_settings    - SEO设置表                                     │
│  contacts        - 联系信息表                                    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        数据统计模块                              │
├─────────────────────────────────────────────────────────────────┤
│  visit_logs      - 访问日志表                                    │
│  inquiries       - 咨询表单表                                    │
│  statistics      - 统计数据表                                    │
└─────────────────────────────────────────────────────────────────┘
```

### 3.2 详细表结构设计

#### 3.2.1 用户权限模块

```sql
-- 管理员表
CREATE TABLE admins (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    username        VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password        VARCHAR(255) NOT NULL COMMENT '加密密码',
    nickname        VARCHAR(50) COMMENT '昵称',
    avatar          VARCHAR(500) COMMENT '头像URL',
    email           VARCHAR(100) COMMENT '邮箱',
    phone           VARCHAR(20) COMMENT '手机号',
    status          TINYINT DEFAULT 1 COMMENT '状态:0禁用1启用',
    last_login_at   DATETIME COMMENT '最后登录时间',
    last_login_ip   VARCHAR(50) COMMENT '最后登录IP',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at      DATETIME COMMENT '软删除时间'
);

-- 角色表
CREATE TABLE roles (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '角色名称',
    code            VARCHAR(50) NOT NULL UNIQUE COMMENT '角色编码',
    description     VARCHAR(255) COMMENT '角色描述',
    status          TINYINT DEFAULT 1 COMMENT '状态:0禁用1启用',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 管理员角色关联表
CREATE TABLE admin_roles (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    admin_id        BIGINT NOT NULL COMMENT '管理员ID',
    role_id         BIGINT NOT NULL COMMENT '角色ID',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_admin_role (admin_id, role_id)
);

-- 权限表
CREATE TABLE permissions (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '权限名称',
    code            VARCHAR(100) NOT NULL UNIQUE COMMENT '权限编码',
    type            VARCHAR(20) COMMENT '类型:menu/button/api',
    parent_id       BIGINT DEFAULT 0 COMMENT '父级ID',
    path            VARCHAR(255) COMMENT '路由路径',
    icon            VARCHAR(50) COMMENT '图标',
    sort_order      INT DEFAULT 0 COMMENT '排序',
    status          TINYINT DEFAULT 1,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 角色权限关联表
CREATE TABLE role_permissions (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    role_id         BIGINT NOT NULL,
    permission_id   BIGINT NOT NULL,
    UNIQUE KEY uk_role_permission (role_id, permission_id)
);

-- 操作日志表
CREATE TABLE operation_logs (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    admin_id        BIGINT COMMENT '操作人ID',
    admin_name      VARCHAR(50) COMMENT '操作人名称',
    module          VARCHAR(50) COMMENT '操作模块',
    action          VARCHAR(50) COMMENT '操作动作',
    description     TEXT COMMENT '操作描述',
    request_data    JSON COMMENT '请求数据',
    response_data   JSON COMMENT '响应数据',
    ip_address      VARCHAR(50) COMMENT 'IP地址',
    user_agent      VARCHAR(500) COMMENT '浏览器信息',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admin_id (admin_id),
    INDEX idx_created_at (created_at)
);
```

#### 3.2.2 内容管理模块

```sql
-- 页面配置表
CREATE TABLE pages (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '页面名称',
    code            VARCHAR(50) NOT NULL UNIQUE COMMENT '页面编码',
    title_zh        VARCHAR(100) COMMENT '中文标题',
    title_en        VARCHAR(100) COMMENT '英文标题',
    description_zh  TEXT COMMENT '中文描述',
    description_en  TEXT COMMENT '英文描述',
    keywords_zh     VARCHAR(255) COMMENT '中文关键词',
    keywords_en     VARCHAR(255) COMMENT '英文关键词',
    status          TINYINT DEFAULT 1,
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 页面区块表（用于存储首页各区块配置）
CREATE TABLE page_sections (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    page_id         BIGINT NOT NULL COMMENT '所属页面',
    section_key     VARCHAR(50) NOT NULL COMMENT '区块标识',
    section_name    VARCHAR(50) COMMENT '区块名称',
    content_zh      JSON COMMENT '中文内容配置',
    content_en      JSON COMMENT '英文内容配置',
    style_config    JSON COMMENT '样式配置',
    status          TINYINT DEFAULT 1,
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 轮播图表
CREATE TABLE banners (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    title_zh        VARCHAR(100) COMMENT '中文标题',
    title_en        VARCHAR(100) COMMENT '英文标题',
    subtitle_zh     VARCHAR(255) COMMENT '中文副标题',
    subtitle_en     VARCHAR(255) COMMENT '英文副标题',
    image_url       VARCHAR(500) NOT NULL COMMENT '图片URL',
    link_url        VARCHAR(500) COMMENT '跳转链接',
    position        VARCHAR(50) DEFAULT 'home' COMMENT '位置:home首页',
    status          TINYINT DEFAULT 1,
    sort_order      INT DEFAULT 0,
    start_time      DATETIME COMMENT '开始时间',
    end_time        DATETIME COMMENT '结束时间',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 文章分类表
CREATE TABLE article_categories (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name_zh         VARCHAR(50) NOT NULL COMMENT '中文名称',
    name_en         VARCHAR(50) COMMENT '英文名称',
    description_zh  TEXT COMMENT '中文描述',
    description_en  TEXT COMMENT '英文描述',
    parent_id       BIGINT DEFAULT 0 COMMENT '父级ID',
    level           INT DEFAULT 1 COMMENT '层级',
    path            VARCHAR(255) COMMENT '路径',
    status          TINYINT DEFAULT 1,
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 文章表
CREATE TABLE articles (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    category_id     BIGINT COMMENT '分类ID',
    title_zh        VARCHAR(200) NOT NULL COMMENT '中文标题',
    title_en        VARCHAR(200) COMMENT '英文标题',
    summary_zh      TEXT COMMENT '中文摘要',
    summary_en      TEXT COMMENT '英文摘要',
    content_zh      LONGTEXT COMMENT '中文内容',
    content_en      LONGTEXT COMMENT '英文内容',
    cover_image     VARCHAR(500) COMMENT '封面图',
    author          VARCHAR(50) COMMENT '作者',
    view_count      INT DEFAULT 0 COMMENT '浏览量',
    is_top          TINYINT DEFAULT 0 COMMENT '是否置顶',
    status          TINYINT DEFAULT 1 COMMENT '状态:0草稿1发布2下架',
    published_at    DATETIME COMMENT '发布时间',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at      DATETIME COMMENT '软删除时间',
    INDEX idx_category (category_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);
```

#### 3.2.3 产品管理模块

```sql
-- 产品分类表
CREATE TABLE product_categories (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name_zh         VARCHAR(50) NOT NULL COMMENT '中文名称',
    name_en         VARCHAR(50) COMMENT '英文名称',
    description_zh  TEXT COMMENT '中文描述',
    description_en  TEXT COMMENT '英文描述',
    icon            VARCHAR(255) COMMENT '图标',
    image_url       VARCHAR(500) COMMENT '分类图片',
    parent_id       BIGINT DEFAULT 0 COMMENT '父级ID',
    level           INT DEFAULT 1 COMMENT '层级',
    path            VARCHAR(255) COMMENT '路径',
    status          TINYINT DEFAULT 1,
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 产品表
CREATE TABLE products (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    category_id     BIGINT NOT NULL COMMENT '分类ID',
    name_zh         VARCHAR(100) NOT NULL COMMENT '中文名称',
    name_en         VARCHAR(100) COMMENT '英文名称',
    subtitle_zh     VARCHAR(255) COMMENT '中文副标题',
    subtitle_en     VARCHAR(255) COMMENT '英文副标题',
    description_zh  TEXT COMMENT '中文描述',
    description_en  TEXT COMMENT '英文描述',
    material_zh     VARCHAR(255) COMMENT '中文材质',
    material_en     VARCHAR(255) COMMENT '英文材质',
    style_zh        VARCHAR(50) COMMENT '中文风格',
    style_en        VARCHAR(50) COMMENT '英文风格',
    price_zh        VARCHAR(50) COMMENT '中文价格显示',
    price_en        VARCHAR(50) COMMENT '英文价格显示',
    moq             VARCHAR(50) COMMENT '最小起订量',
    suitable_room   VARCHAR(100) COMMENT '适用户型',
    environmental_level VARCHAR(50) COMMENT '环保等级',
    features_zh     JSON COMMENT '中文特点',
    features_en     JSON COMMENT '英文特点',
    specifications  JSON COMMENT '规格参数',
    main_image      VARCHAR(500) COMMENT '主图',
    view_count      INT DEFAULT 0,
    inquiry_count   INT DEFAULT 0,
    is_hot          TINYINT DEFAULT 0 COMMENT '是否热销',
    is_new          TINYINT DEFAULT 0 COMMENT '是否新品',
    status          TINYINT DEFAULT 1 COMMENT '状态:0下架1上架',
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at      DATETIME COMMENT '软删除时间',
    INDEX idx_category (category_id),
    INDEX idx_status (status),
    INDEX idx_is_hot (is_hot),
    INDEX idx_is_new (is_new)
);

-- 产品图片表
CREATE TABLE product_images (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    product_id      BIGINT NOT NULL COMMENT '产品ID',
    image_url       VARCHAR(500) NOT NULL COMMENT '图片URL',
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_product (product_id)
);
```

#### 3.2.4 多语言模块

```sql
-- 语言表
CREATE TABLE languages (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '语言名称',
    code            VARCHAR(10) NOT NULL UNIQUE COMMENT '语言编码:zh/en',
    locale          VARCHAR(20) COMMENT '区域:zh-CN/en-US',
    is_default      TINYINT DEFAULT 0 COMMENT '是否默认',
    is_active       TINYINT DEFAULT 1 COMMENT '是否启用',
    sort_order      INT DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 翻译分组表
CREATE TABLE translation_groups (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '分组名称',
    code            VARCHAR(50) NOT NULL UNIQUE COMMENT '分组编码',
    description     VARCHAR(255) COMMENT '描述',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 翻译表
CREATE TABLE translations (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    group_id        BIGINT COMMENT '分组ID',
    key_name        VARCHAR(100) NOT NULL COMMENT '翻译键',
    value_zh        TEXT COMMENT '中文值',
    value_en        TEXT COMMENT '英文值',
    description     VARCHAR(255) COMMENT '说明',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_group_key (group_id, key_name)
);
```

#### 3.2.5 系统配置模块

```sql
-- 系统设置表
CREATE TABLE settings (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    setting_key     VARCHAR(100) NOT NULL UNIQUE COMMENT '设置键',
    setting_value   TEXT COMMENT '设置值',
    setting_type    VARCHAR(20) DEFAULT 'string' COMMENT '类型:string/json',
    description     VARCHAR(255) COMMENT '描述',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- SEO设置表
CREATE TABLE seo_settings (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    page_type       VARCHAR(50) NOT NULL COMMENT '页面类型:home/product/article',
    page_id         BIGINT DEFAULT 0 COMMENT '页面ID',
    title_zh        VARCHAR(100) COMMENT '中文SEO标题',
    title_en        VARCHAR(100) COMMENT '英文SEO标题',
    keywords_zh     VARCHAR(255) COMMENT '中文关键词',
    keywords_en     VARCHAR(255) COMMENT '英文关键词',
    description_zh  TEXT COMMENT '中文描述',
    description_en  TEXT COMMENT '英文描述',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_page (page_type, page_id)
);

-- 联系信息表
CREATE TABLE contacts (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    type            VARCHAR(50) NOT NULL COMMENT '类型:phone/email/address/wechat',
    label_zh        VARCHAR(50) COMMENT '中文标签',
    label_en        VARCHAR(50) COMMENT '英文标签',
    value           VARCHAR(255) NOT NULL COMMENT '值',
    is_primary      TINYINT DEFAULT 0 COMMENT '是否主要',
    sort_order      INT DEFAULT 0,
    status          TINYINT DEFAULT 1,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### 3.2.6 数据统计模块

```sql
-- 访问日志表
CREATE TABLE visit_logs (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    ip_address      VARCHAR(50) COMMENT 'IP地址',
    user_agent      VARCHAR(500) COMMENT '浏览器信息',
    page_url        VARCHAR(500) COMMENT '访问页面',
    referrer        VARCHAR(500) COMMENT '来源页面',
    language        VARCHAR(10) COMMENT '语言',
    device_type     VARCHAR(20) COMMENT '设备类型:pc/mobile/tablet',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at),
    INDEX idx_page_url (page_url)
);

-- 咨询表单表
CREATE TABLE inquiries (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    name            VARCHAR(50) NOT NULL COMMENT '姓名',
    phone           VARCHAR(20) COMMENT '电话',
    email           VARCHAR(100) COMMENT '邮箱',
    company         VARCHAR(100) COMMENT '公司',
    inquiry_type    VARCHAR(50) COMMENT '咨询类型:custom/export/cooperation',
    content         TEXT NOT NULL COMMENT '咨询内容',
    status          TINYINT DEFAULT 0 COMMENT '状态:0待处理1已处理2已跟进',
    remark          TEXT COMMENT '备注',
    ip_address      VARCHAR(50) COMMENT 'IP地址',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- 统计数据表（按天统计）
CREATE TABLE statistics (
    id              BIGINT PRIMARY KEY AUTO_INCREMENT,
    stat_date       DATE NOT NULL COMMENT '统计日期',
    pv_count        INT DEFAULT 0 COMMENT '页面浏览量',
    uv_count        INT DEFAULT 0 COMMENT '独立访客',
    inquiry_count   INT DEFAULT 0 COMMENT '咨询量',
    product_view_count INT DEFAULT 0 COMMENT '产品浏览量',
    article_view_count INT DEFAULT 0 COMMENT '文章浏览量',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_date (stat_date)
);
```

---

## 四、API接口规划

### 4.1 接口概览

| 模块 | 接口数量 | 说明 |
|------|----------|------|
| 认证模块 | 4 | 登录/登出/刷新token/获取用户信息 |
| 前台展示 | 15 | 首页/产品/文章/页面/联系信息 |
| 后台管理 | 40 | CRUD操作、配置管理、数据统计 |
| 文件上传 | 2 | 图片上传/删除 |
| 总计 | 61 | RESTful API设计 |

### 4.2 详细接口列表

#### 4.2.1 认证模块

```
POST   /api/auth/login              # 管理员登录
POST   /api/auth/logout             # 登出
POST   /api/auth/refresh            # 刷新token
GET    /api/auth/profile            # 获取当前用户信息
PUT    /api/auth/password           # 修改密码
```

#### 4.2.2 前台展示接口

```
# 首页
GET    /api/home/banners            # 获取轮播图
GET    /api/home/sections           # 获取首页区块
GET    /api/home/recommendations    # 获取推荐产品
GET    /api/home/statistics         # 获取统计数据

# 产品
GET    /api/products                # 产品列表（分页）
GET    /api/products/:id            # 产品详情
GET    /api/products/categories     # 产品分类
GET    /api/products/hot            # 热销产品
GET    /api/products/new            # 新品推荐

# 文章
GET    /api/articles                # 文章列表（分页）
GET    /api/articles/:id            # 文章详情
GET    /api/articles/categories     # 文章分类
GET    /api/articles/recommended    # 推荐文章

# 页面
GET    /api/pages/:code             # 获取页面配置
GET    /api/pages/sections/:code    # 获取页面区块

# 联系
GET    /api/contacts                # 获取联系信息
POST   /api/inquiries               # 提交咨询表单

# 多语言
GET    /api/translations            # 获取翻译列表
GET    /api/translations/:group     # 获取分组翻译
```

#### 4.2.3 后台管理接口

```
# 管理员管理
GET    /api/admin/admins            # 管理员列表
POST   /api/admin/admins            # 创建管理员
PUT    /api/admin/admins/:id        # 更新管理员
DELETE /api/admin/admins/:id        # 删除管理员

# 角色权限
GET    /api/admin/roles             # 角色列表
POST   /api/admin/roles             # 创建角色
PUT    /api/admin/roles/:id         # 更新角色
DELETE /api/admin/roles/:id         # 删除角色
GET    /api/admin/permissions       # 权限列表

# 内容管理
GET    /api/admin/banners           # 轮播图列表
POST   /api/admin/banners           # 创建轮播图
PUT    /api/admin/banners/:id       # 更新轮播图
DELETE /api/admin/banners/:id       # 删除轮播图

GET    /api/admin/pages             # 页面列表
POST   /api/admin/pages             # 创建页面
PUT    /api/admin/pages/:id         # 更新页面
DELETE /api/admin/pages/:id         # 删除页面

GET    /api/admin/page-sections     # 页面区块列表
PUT    /api/admin/page-sections/:id # 更新页面区块

GET    /api/admin/articles          # 文章列表
POST   /api/admin/articles          # 创建文章
PUT    /api/admin/articles/:id      # 更新文章
DELETE /api/admin/articles/:id      # 删除文章

GET    /api/admin/article-categories    # 文章分类列表
POST   /api/admin/article-categories    # 创建分类
PUT    /api/admin/article-categories/:id # 更新分类
DELETE /api/admin/article-categories/:id # 删除分类

# 产品管理
GET    /api/admin/products          # 产品列表
POST   /api/admin/products          # 创建产品
PUT    /api/admin/products/:id      # 更新产品
DELETE /api/admin/products/:id      # 删除产品
PUT    /api/admin/products/:id/status # 更新产品状态

GET    /api/admin/product-categories    # 产品分类列表
POST   /api/admin/product-categories    # 创建分类
PUT    /api/admin/product-categories/:id # 更新分类
DELETE /api/admin/product-categories/:id # 删除分类

# 多语言管理
GET    /api/admin/languages         # 语言列表
PUT    /api/admin/languages/:id     # 更新语言

GET    /api/admin/translations      # 翻译列表
POST   /api/admin/translations      # 创建翻译
PUT    /api/admin/translations/:id  # 更新翻译
DELETE /api/admin/translations/:id  # 删除翻译
POST   /api/admin/translations/import # 导入翻译
GET    /api/admin/translations/export # 导出翻译

# 系统设置
GET    /api/admin/settings          # 获取设置
PUT    /api/admin/settings          # 更新设置

GET    /api/admin/seo-settings      # SEO设置列表
PUT    /api/admin/seo-settings/:id  # 更新SEO设置

GET    /api/admin/contacts          # 联系信息列表
PUT    /api/admin/contacts/:id      # 更新联系信息

# 数据统计
GET    /api/admin/dashboard         # 仪表盘数据
GET    /api/admin/statistics        # 统计数据
GET    /api/admin/visit-logs        # 访问日志
GET    /api/admin/inquiries         # 咨询列表
PUT    /api/admin/inquiries/:id     # 更新咨询状态
GET    /api/admin/operation-logs    # 操作日志

# 文件上传
POST   /api/admin/upload            # 上传图片
DELETE /api/admin/upload            # 删除图片
```

---

## 五、技术架构建议

### 5.1 整体架构

```
┌─────────────────────────────────────────────────────────────────┐
│                         前端层                                   │
├─────────────────────────────────────────────────────────────────┤
│  前台官网 (React + TypeScript + Vite + Tailwind CSS)            │
│  └── 响应式设计 / 多语言切换 / 静态页面生成                      │
│                                                                 │
│  后台管理 (React + Ant Design + TypeScript)                     │
│  └── 可视化编辑 / 富文本编辑器 / 数据图表                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                         API网关层                                │
├─────────────────────────────────────────────────────────────────┤
│  Nginx (反向代理 / 负载均衡 / SSL / 静态资源缓存)               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         后端服务层                               │
├─────────────────────────────────────────────────────────────────┤
│  Node.js + Express / NestJS                                     │
│  ├── 认证中间件 (JWT)                                           │
│  ├── 权限控制 (RBAC)                                            │
│  ├── 请求校验 (Joi/Yup)                                         │
│  ├── 日志记录 (Winston)                                         │
│  └── API路由管理                                                │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         数据层                                   │
├─────────────────────────────────────────────────────────────────┤
│  MySQL 8.0 (主数据库)                                           │
│  ├── 用户数据 / 内容数据 / 产品数据                             │
│  └── 主从复制 / 定期备份                                        │
│                                                                 │
│  Redis (缓存层)                                                 │
│  ├── 会话缓存 / 热点数据缓存                                    │
│  └── 页面缓存 / 计数器                                          │
│                                                                 │
│  阿里云OSS / 腾讯云COS (文件存储)                               │
│  └── 图片资源 / 静态文件                                        │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 技术选型

| 层级 | 技术 | 版本 | 说明 |
|------|------|------|------|
| 前端框架 | React | 18.x | 组件化开发 |
| 前端语言 | TypeScript | 5.x | 类型安全 |
| 构建工具 | Vite | 5.x | 快速构建 |
| CSS框架 | Tailwind CSS | 3.x | 原子化CSS |
| UI组件库 | Ant Design | 5.x | 后台管理界面 |
| 后端框架 | NestJS | 10.x | 企业级Node框架 |
| 数据库 | MySQL | 8.0 | 关系型数据库 |
| 缓存 | Redis | 7.x | 内存缓存 |
| ORM | TypeORM | 0.3.x | 数据库ORM |
| 对象存储 | 阿里云OSS | - | 图片存储 |
| 部署 | Docker + Nginx | - | 容器化部署 |

### 5.3 目录结构建议

```
anjiaju-website/
├── frontend/                    # 前台官网
│   ├── public/
│   ├── src/
│   │   ├── components/         # 公共组件
│   │   ├── pages/              # 页面组件
│   │   ├── hooks/              # 自定义Hooks
│   │   ├── utils/              # 工具函数
│   │   ├── services/           # API服务
│   │   ├── stores/             # 状态管理
│   │   ├── i18n/               # 多语言配置
│   │   └── styles/             # 样式文件
│   ├── package.json
│   └── vite.config.ts
│
├── admin/                       # 后台管理
│   ├── public/
│   ├── src/
│   │   ├── components/         # 公共组件
│   │   ├── pages/              # 页面组件
│   │   ├── layouts/            # 布局组件
│   │   ├── services/           # API服务
│   │   ├── stores/             # 状态管理
│   │   └── utils/              # 工具函数
│   ├── package.json
│   └── vite.config.ts
│
├── backend/                     # 后端服务
│   ├── src/
│   │   ├── modules/            # 业务模块
│   │   │   ├── auth/           # 认证模块
│   │   │   ├── admin/          # 管理员模块
│   │   │   ├── product/        # 产品模块
│   │   │   ├── article/        # 文章模块
│   │   │   ├── page/           # 页面模块
│   │   │   ├── translation/    # 多语言模块
│   │   │   ├── setting/        # 设置模块
│   │   │   └── statistics/     # 统计模块
│   │   ├── common/             # 公共模块
│   │   ├── config/             # 配置文件
│   │   └── main.ts             # 入口文件
│   ├── package.json
│   └── nest-cli.json
│
├── database/                    # 数据库
│   ├── migrations/             # 迁移文件
│   ├── seeds/                  # 种子数据
│   └── docker-compose.yml
│
├── docker/                      # Docker配置
│   ├── Dockerfile.frontend
│   ├── Dockerfile.admin
│   ├── Dockerfile.backend
│   └── nginx.conf
│
└── docs/                        # 文档
    ├── api/                    # API文档
    └── deploy/                 # 部署文档
```

---

## 六、开发阶段划分

### 6.1 项目里程碑

```
M001: 需求分析与设计 (5天)
├── 产品需求文档完成
├── 数据库设计完成
├── 接口设计完成
└── UI原型设计完成

M002: 后端开发 (10天)
├── 数据库搭建与迁移
├── 认证与权限模块
├── 内容管理模块
├── 产品管理模块
├── 多语言模块
├── 系统设置模块
└── API接口联调

M003: 前台开发 (8天)
├── 项目搭建与配置
├── 公共组件开发
├── 首页开发
├── 产品中心开发
├── 文章资讯开发
├── 其他页面开发
└── 多语言适配

M004: 后台开发 (8天)
├── 项目搭建与配置
├── 登录与权限
├── 仪表盘
├── 内容管理
├── 产品管理
├── 多语言管理
├── 系统设置
└── 数据统计

M005: 测试与上线 (5天)
├── 功能测试
├── 性能优化
├── 安全测试
├── 部署上线
└── 文档交付
```

### 6.2 详细开发计划

| 阶段 | 任务 | 工期 | 负责人 | 产出物 |
|------|------|------|--------|--------|
| **M001** | 需求分析与设计 | 5天 | 产品经理 | 本文档 |
| | 数据库设计 | 2天 | 后端开发 | ER图、建表SQL |
| | 接口设计 | 2天 | 后端开发 | API文档 |
| | UI原型设计 | 3天 | UI设计 | 设计稿 |
| **M002** | 后端开发 | 10天 | 后端开发 | 后端服务 |
| | 环境搭建 | 1天 | 后端开发 | 开发环境 |
| | 数据库实现 | 1天 | 后端开发 | 数据库 |
| | 认证模块 | 2天 | 后端开发 | 登录/权限API |
| | 内容模块 | 2天 | 后端开发 | 文章/页面API |
| | 产品模块 | 2天 | 后端开发 | 产品API |
| | 多语言模块 | 1天 | 后端开发 | 翻译API |
| | 统计模块 | 1天 | 后端开发 | 统计API |
| **M003** | 前台开发 | 8天 | 前端开发 | 前台官网 |
| | 项目搭建 | 1天 | 前端开发 | 项目框架 |
| | 公共组件 | 1天 | 前端开发 | 组件库 |
| | 首页开发 | 2天 | 前端开发 | 首页 |
| | 产品中心 | 2天 | 前端开发 | 产品相关页 |
| | 文章资讯 | 1天 | 前端开发 | 文章相关页 |
| | 其他页面 | 1天 | 前端开发 | 关于/联系页 |
| **M004** | 后台开发 | 8天 | 前端开发 | 后台管理 |
| | 项目搭建 | 1天 | 前端开发 | 项目框架 |
| | 登录权限 | 1天 | 前端开发 | 登录页 |
| | 仪表盘 | 1天 | 前端开发 | 首页 |
| | 内容管理 | 2天 | 前端开发 | 文章/页面管理 |
| | 产品管理 | 2天 | 前端开发 | 产品/分类管理 |
| | 系统设置 | 1天 | 前端开发 | 设置/多语言 |
| **M005** | 测试上线 | 5天 | 测试/运维 | 上线版本 |
| | 功能测试 | 2天 | 测试 | 测试报告 |
| | 性能优化 | 1天 | 前端/后端 | 优化报告 |
| | 部署上线 | 2天 | 运维 | 生产环境 |

### 6.3 关键时间节点

| 里程碑 | 计划日期 | 交付物 |
|--------|----------|--------|
| M001完成 | 2026-04-28 | 需求文档、设计稿 |
| M002完成 | 2026-05-08 | 后端API服务 |
| M003完成 | 2026-05-16 | 前台官网 |
| M004完成 | 2026-05-24 | 后台管理系统 |
| M005完成 | 2026-05-29 | 上线版本 |

---

## 七、风险评估与应对

| 风险 | 影响 | 概率 | 应对措施 |
|------|------|------|----------|
| 多语言实现复杂 | 高 | 中 | 提前设计翻译表结构，使用i18n框架 |
| 可视化编辑开发周期长 | 高 | 中 | 选用成熟富文本编辑器，分阶段实现 |
| 图片加载性能 | 中 | 高 | 使用OSS+CDN，实现图片懒加载 |
| 浏览器兼容性 | 中 | 中 | 使用Polyfill，测试主流浏览器 |
| 数据库性能瓶颈 | 中 | 低 | 设计索引，使用Redis缓存 |

---

## 八、附录

### 8.1 术语表

| 术语 | 说明 |
|------|------|
| P0 | 最高优先级，必须实现 |
| P1 | 高优先级，建议实现 |
| P2 | 中优先级，可选实现 |
| RBAC | 基于角色的访问控制 |
| i18n | 国际化（多语言） |
| SEO | 搜索引擎优化 |
| OSS | 对象存储服务 |

### 8.2 参考文档

- PRD文档: 佛山安嘉居家居企业官网PRD（产品需求文档）.md
- 技术栈官方文档
- UI设计规范

---

**文档结束**
