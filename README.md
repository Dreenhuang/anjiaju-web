# 佛山安嘉居家居企业官网

## 项目概述

佛山安嘉居家居企业官网 - 一个精致美观的可切换中英双语的企业官网，具备完整的后台管理系统。

## 企业信息

- **企业名称**: 佛山市安嘉居家具有限公司
- **统一社会信用代码**: 91440605MABQJ2UT82
- **成立时间**: 2022年07月02日
- **注册资本**: 50万元
- **法定代表人**: 吴昊
- **地址**: 佛山市南海区狮山镇大涡塘工业区兴业北路自编4号B3栋之九9卡
- **品牌理念**: 芯无醛·材健康·佛山源头工厂高端全屋定制家居

## 技术架构

### 前端官网 (frontend/)
- **技术栈**: React 18 + TypeScript + Vite + Tailwind CSS
- **功能特性**:
  - 响应式设计，适配PC/平板/手机
  - 中英双语切换
  - 首页Banner轮播
  - 产品展示与分类
  - 案例展示
  - 新闻资讯
  - 联系我们/在线咨询表单
  - 流畅的动画效果

### 后台管理 (admin/)
- **技术栈**: React 18 + TypeScript + Vite + Ant Design
- **功能模块**:
  - 仪表盘统计
  - Banner管理
  - 分类管理
  - 产品管理
  - 文章管理
  - 咨询管理
  - 系统设置

### 后端API (backend/)
- **技术栈**: Node.js + Express + MySQL
- **功能模块**:
  - 用户认证 (JWT)
  - Banner管理API
  - 分类管理API
  - 产品管理API
  - 文章管理API
  - 咨询管理API
  - 系统设置API
  - 文件上传

## 项目结构

```
anjiaju-web/
├── frontend/          # 前端官网
│   ├── src/
│   │   ├── components/    # 公共组件
│   │   ├── pages/         # 页面组件
│   │   ├── i18n.ts        # 多语言配置
│   │   └── App.tsx        # 主应用
│   └── package.json
├── admin/             # 后台管理系统
│   ├── src/
│   │   ├── components/    # 公共组件
│   │   ├── pages/         # 页面组件
│   │   ├── store/         # 状态管理
│   │   └── App.tsx        # 主应用
│   └── package.json
├── backend/           # 后端API服务
│   ├── server.js          # 主服务
│   ├── scripts/
│   │   └── init-db.js     # 数据库初始化
│   └── package.json
└── README.md
```

## 快速开始

### 方式一：一键启动（推荐）

双击运行 `start-all.bat` (Windows批处理) 或 `start-all.ps1` (PowerShell)，脚本会自动：
- **智能端口检测**: 自动扫描默认端口(3001/5173/3002)，如被占用则自动切换到下一个可用端口
- **启动后端API服务**: 默认端口3001
- **启动前端官网**: 默认端口5173
- **启动后台管理系统**: 默认端口3002
- **自动打开浏览器**: 服务启动后自动在浏览器中打开前端官网，无需手动操作

**特点**:
- 无需手动检查端口占用情况
- 无需按键确认，全自动流程
- 端口被占用时自动切换，避免冲突
- 所有服务在独立窗口运行，便于调试查看日志

### 方式二：手动启动

#### 1. 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install

# 安装后台依赖
cd ../admin
npm install
```

#### 2. 配置数据库

1. 确保MySQL已安装并运行
2. 创建数据库 `anjiaju`
3. 运行初始化脚本:

```bash
cd backend
npm run init-db
```

#### 3. 启动服务

```bash
# 启动后端API (端口3001)
cd backend
npm start

# 启动前端官网 (端口5173)
cd frontend
npm run dev

# 启动后台管理 (端口3002)
cd admin
npm run dev
```

### 4. 访问

- 前端官网: http://localhost:5173
- 后台管理: http://localhost:3002
- 默认账号: admin / admin123

## 功能特性

### 前台官网
- [x] 响应式设计
- [x] 中英双语切换
- [x] 首页Banner轮播
- [x] 产品分类展示
- [x] 案例展示
- [x] 新闻资讯
- [x] 在线咨询表单
- [x] 流畅动画效果

### 后台管理
- [x] 仪表盘统计
- [x] Banner管理
- [x] 分类管理
- [x] 产品管理
- [x] 文章管理
- [x] 咨询管理
- [x] 系统设置

## 部署说明

### 云开发 CloudBase 部署

> **最后更新时间**: 2026-04-27 17:53

#### 静态网站托管

| 项目 | 访问地址 | 状态 |
|------|---------|
| 前端官网 | https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/ |
| 后台管理 | https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin/ |

#### 环境信息
- **云环境ID**: cloud1-0gyv0zosc9e430c3
- **静态托管域名**: cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com
- **Cloud Run API**: https://anjiaju-api-250488-6-1365487831.sh.run.tcloudbase.com
- **数据库**: Supabase (PostgreSQL)
- **对象存储**: 腾讯云COS

#### 部署更新步骤

1. 构建前端项目:
```bash
cd frontend
npm run build
```

2. 上传到静态托管:
使用 CloudBase CLI 或手动上传 dist 目录到 `frontend/` 路径

3. 构建后台项目:
```bash
cd admin
npm run build
```

4. 上传后台到静态托管:
使用 CloudBase CLI 或手动上传 dist 目录到 `admin/` 路径

#### 技术架构更新

- **前端官网**: React + TypeScript + Vite + Tailwind CSS (直接连接 Supabase)
- **后台管理**: React + TypeScript + Vite + Ant Design (直接连接 Supabase)
- **后端API**: Node.js + Express (可选，用于第三方集成)

### 生产环境部署（传统方式）

1. 构建前端项目:
```bash
cd frontend
npm run build
```

2. 构建后台项目:
```bash
cd admin
npm run build
```

3. 配置Nginx反向代理
4. 配置MySQL数据库
5. 启动Node.js服务

## 开发团队

- 项目负责人: AI开发助手
- 技术栈: React + TypeScript + Node.js + MySQL

## 许可证

MIT License
