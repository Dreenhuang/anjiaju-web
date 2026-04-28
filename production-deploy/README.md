# 佛山安嘉居家居 - 生产环境部署包

## 构建信息
- 构建时间: 2026-04-27 17:36
- 前端版本: v1.0.0 (base: /)
- 后台版本: v1.0.0 (base: /)

## 文件夹结构
```
production-deploy/
├── frontend/          # 前端网站静态文件
│   ├── index.html     # 首页 (资源路径: /assets/...)
│   └── assets/        # 21个文件 (20 JS + 1 CSS)
├── admin/             # 后台管理系统静态文件
│   ├── index.html     # 管理后台首页 (资源路径: /assets/...)
│   ├── assets/        # 2个文件 (1 JS + 1 CSS)
│   ├── favicon.svg
│   └── icons.svg
├── nginx/
│   └── anjiaju.conf   # Nginx 配置文件
├── deploy.sh          # 部署脚本
└── README.md           # 本文件
```

## 技术架构
- **数据层**: Supabase (PostgreSQL) - 前端直连，无需后端 API
- **前端**: React + TypeScript + Vite + Tailwind CSS
- **后台**: React + Ant Design + Supabase
- **部署**: Nginx 静态文件托管

## 部署步骤

### 1. 上传文件到服务器
```bash
scp -r production-deploy/frontend root@117.72.211.93:/www/wwwroot/anjiaju/
scp -r production-deploy/admin root@117.72.211.93:/www/wwwroot/anjiaju/
scp production-deploy/nginx/anjiaju.conf root@117.72.211.93:/etc/nginx/sites-enabled/
```

### 2. 在服务器上执行
```bash
# 验证 nginx 配置
/usr/sbin/nginx -t

# 重载 nginx
/usr/sbin/nginx -s reload

# 设置权限
chown -R www:www /www/wwwroot/anjiaju
chmod -R 755 /www/wwwroot/anjiaju
```

### 3. 验证部署
```bash
curl http://anjiaju.renrenup.cn/
curl http://anjiaju.renrenup.cn/admin/
```

## 访问地址
- 前端网站: http://anjiaju.renrenup.cn/
- 后台管理: http://anjiaju.renrenup.cn/admin/

## 目录权限
```bash
chown -R www:www /www/wwwroot/anjiaju
chmod -R 755 /www/wwwroot/anjiaju
```

## 关键修复记录
1. vite.config.ts base 从 `/frontend/` 改为 `/` (前端)
2. vite.config.ts base 从 `/admin/` 改为 `/` (后台)
3. 资源路径从 `/frontend/assets/...` 改为 `/assets/...`
4. nginx 配置简化，无需 API 代理 (Supabase 直连)
