# 安嘉居家居官网部署指南

## 一、接口地址说明

### 1. 前端官网
- **开发环境**: http://localhost:5173
- **生产环境**: https://anjiaju.renrenup.cn
- **部署目录**: `/www/wwwroot/anjiaju/frontend/dist`

### 2. 后台管理系统
- **开发环境**: http://localhost:3002
- **生产环境**: https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin
- **反向代理地址**: https://anjiaju.renrenup.cn/admin

### 3. 后端API接口
- **开发环境**: http://localhost:3001
- **生产环境**: https://anjiaju.renrenup.cn/api

## 二、服务器部署步骤

### 1. 构建前端项目

```bash
cd /www/wwwroot/anjiaju/frontend
npm install
npm run build
```

### 2. 启动后端服务

```bash
cd /www/wwwroot/anjiaju/backend
npm install
npm start
```

### 3. 配置Nginx

将 `nginx-anjiaju.conf` 复制到Nginx配置目录：

```bash
cp deploy/nginx-anjiaju.conf /www/server/panel/vhost/nginx/anjiaju.renrenup.cn.conf
nginx -s reload
```

### 4. 后台管理已部署

后台管理已部署到 CloudBase 静态托管：
- 地址: https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin
- 通过 Nginx 反向代理映射到: https://anjiaju.renrenup.cn/admin

## 三、动态管理入口配置

### 配置方式

后台管理入口链接通过后端配置动态控制，支持以下方式：

1. **通过后端API配置** (推荐)
   - 调用 `PUT /api/admin/settings` 接口
   - 设置 `admin_url` 字段为后台管理地址
   - 前端会自动读取并显示

2. **默认行为**
   - 如果未配置 `admin_url`，默认跳转到 `/admin`
   - Nginx 会将 `/admin` 反向代理到 CloudBase 托管地址

### 配置示例

```javascript
// 在后台管理 - 系统设置中配置
{
  "admin_url": "https://anjiaju.renrenup.cn/admin"
}
```

### 自动同步机制

- 前端每5秒轮询一次配置
- 页面重新可见时自动刷新
- 修改配置后无需重启服务，自动生效

## 四、访问地址汇总

| 功能 | 地址 |
|------|------|
| 前端官网 | https://anjiaju.renrenup.cn |
| 后台管理 | https://anjiaju.renrenup.cn/admin |
| API接口 | https://anjiaju.renrenup.cn/api |
| 后台登录 | https://anjiaju.renrenup.cn/admin/login |

## 五、更新部署

### 更新前端

```bash
cd /www/wwwroot/anjiaju/frontend
git pull
npm run build
```

### 更新后端

```bash
cd /www/wwwroot/anjiaju/backend
git pull
npm install
pm2 restart anjiaju-api
```

### 更新后台管理

后台管理已部署到 CloudBase，本地修改后执行：

```bash
cd /www/wwwroot/anjiaju/admin
npm run build
# 然后通过 CloudBase 控制台上传 dist 目录
```

## 六、注意事项

1. **后端服务必须运行**: 确保 Node.js 服务在 3001 端口正常运行
2. **Nginx配置检查**: 每次修改配置后执行 `nginx -t` 检查语法
3. **防火墙设置**: 确保 80/443 端口开放
4. **后台管理地址**: 如需修改后台管理地址，更新 `admin_url` 配置即可
