# 安嘉居网站部署问题记录（2026-04-27）

## 问题现象
访问 http://anjiaju.renrenup.cn/ 只显示浏览器标签页标题，页面内容空白（白屏）。

---

## 技术架构

```
用户浏览器
    ↓
nginx 反向代理（京东云 117.72.211.93，端口 80）
    ↓
├── /           → CloudBase 静态托管 /frontend
├── /assets/    → CloudBase 静态托管 /frontend/assets/
├── /frontend/assets/ → CloudBase 静态托管 /frontend/assets/
├── /vite.svg   → CloudBase 静态托管 /frontend/vite.svg
├── /admin      → CloudBase 静态托管 /frontend/admin
└── /api/      → CloudBase 云托管 API
```

**相关地址：**
- 前端域名：http://anjiaju.renrenup.cn/
- CloudBase 静态托管：https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com
- CloudBase 云托管 API：https://anjiaju-api-250488-6-1365487831.sh.run.tcloudbase.com
- 服务器 IP：117.72.211.93
- SSH 密钥：c:/Users/Administrator/Documents/anjiaju-web/buddy.pem

---

## 已完成的修复操作

### 1. 403 Forbidden 问题（已解决）
- **原因**：nginx 配置中 `location /` 使用 `alias` 指令，缺少 `try_files`，导致目录访问返回 403
- **修复**：改为 `root` + `try_files $uri $uri/ /index.html`

### 2. 资源路径重叠问题（已解决）
- **原因**：`vite.config.ts` 中 `base: '/frontend/'`，导致构建产物 HTML 中引用 `/frontend/assets/xxx.js`，与 nginx 的 `root /www/wwwroot/anjiaju/frontend` 叠加，实际路径变成 `/www/wwwroot/anjiaju/frontend/frontend/assets/`
- **修复**：将 `vite.config.ts` 中 `base` 改为 `'/'`，重新构建，上传到 CloudBase

### 3. 切换为反向代理模式（已解决）
- **原因**：本地 nginx 直接服务静态文件，但 base 路径配置复杂，难以维护
- **修复**：改用 nginx 反向代理到 CloudBase 静态托管，所有静态资源由 CloudBase CDN 加速

---

## 当前状态

### 已确认正常的部分
- `curl http://anjiaju.renrenup.cn/` → 返回 200，HTML 内容正确（新构建版本）
- `curl http://anjiaju.renrenup.cn/assets/index-da-wUHLo.js` → 返回 200（JS 文件）
- `curl http://anjiaju.renrenup.cn/assets/index-C9H5fU7O.css` → 返回 200（CSS 文件）
- CloudBase COS 上的 `frontend/index.html` 已更新为新构建版本
- CloudBase CDN 上的 JS/CSS 文件（`/frontend/assets/` 下）已上传新构建的文件

### 仍然存在的核心问题
**页面仍然白屏**，curl 测试全部通过但浏览器访问无效。

**可能原因（按优先级）：**

1. **CDN 多层缓存**：curl 走服务端路径，可能 CDN 边缘节点仍缓存着旧的 `index.html`（旧构建版本，带 `src="/frontend/assets/index-D_M9xm6i.js"`）。需要清除 CloudBase CDN 边缘缓存。

2. **React Router basename 配置问题**：旧构建的 JS 文件中 React Router 使用 `basename: '/frontend/'`，新构建使用 `basename: '/'`。需要确认前端源码中 `BrowserRouter` 的 `basename` 配置。

3. **旧 chunk 文件名冲突**：CloudBase CDN 上 `/frontend/assets/` 下同时存在新旧两个版本的 JS 文件（hash 不同），代理可能返回旧文件。

---

## 待排查步骤

### 步骤 1：清除 CloudBase CDN 边缘缓存（最可能）
在 CloudBase 控制台操作：
1. 进入静态网站托管设置
2. 找到"缓存刷新"或"CDN 刷新"功能
3. 刷新 `/frontend/index.html` 和 `/frontend/assets/` 路径

或通过 API/CLI 刷新 CDN 缓存。

### 步骤 2：检查 React Router basename
检查文件：`c:\Users\Administrator\Documents\anjiaju-web\frontend\src\App.tsx` 或路由配置文件
- 确认 `BrowserRouter` 或 `HashRouter` 的 `basename` 属性
- 如果是 `basename="/frontend"`，需要改为 `basename="/"` 或删除该属性

### 步骤 3：确认构建产物
检查 `dist/index.html` 中的资源引用路径是否为 `/assets/xxx.js`（不是 `/frontend/assets/`）

---

## 关键文件路径

| 用途 | 路径 |
|------|------|
| 前端源码 | `c:\Users\Administrator\Documents\anjiaju-web\frontend\` |
| Vite 配置 | `c:\Users\Administrator\Documents\anjiaju-web\frontend\vite.config.ts` |
| 构建产物 | `c:\Users\Administrator\Documents\anjiaju-web\frontend\dist\` |
| nginx 配置（服务器） | `/etc/nginx/sites-enabled/anjiaju.renrenup.cn.conf` |
| 本地 nginx 配置备份 | `c:\Users\Administrator\Documents\anjiaju-web\deploy\anjiaju.renrenup.cn.conf` |
| 服务器文件根目录 | `/www/wwwroot/anjiaju/` |

---

## nginx 当前配置（反向代理模式）

```nginx
server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # /frontend/assets/ → CloudBase /frontend/assets/（旧构建资源）
    location /frontend/assets/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/assets/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }

    # /assets/ → CloudBase /frontend/assets/（新构建资源）
    location /assets/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/assets/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }

    location /vite.svg {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/vite.svg;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }

    # 首页 → CloudBase /frontend
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }

    # 管理后台
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }

    # API 代理
    location /api/ {
        proxy_pass https://anjiaju-api-250488-6-1365487831.sh.run.tcloudbase.com/;
        proxy_set_header Host anjiaju-api-250488-6-1365487831.sh.run.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_ssl_server_name on;
    }
}
```

---

## vite.config.ts 当前配置

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/',  // 已修改（原来是 '/frontend/'）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3007,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
```

---

## 历史经验（来自记忆）

1. **宝塔 nginx 与系统 nginx 不兼容**：宝塔的站点配置在 `/www/server/panel/vhost/nginx/`，但系统 nginx 读取 `/etc/nginx/sites-enabled/`。配置应放在系统路径。

2. **CloudBase 静态托管路径重写**：CloudBase 部署在 `/frontend` 路径下，HTML 中的资源路径是 `/assets/...`，没有 `/frontend` 前缀，nginx 需要处理路径映射。

3. **浏览器缓存导致误判**：修改 nginx 配置后要 Ctrl+Shift+R 强制刷新。

4. **vite base 配置影响所有资源路径**：`base` 会同时影响 HTML 中的资源引用路径和 React Router 的 basename，必须与部署路径一致。
