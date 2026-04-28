# 佛山安嘉居家居企业官网 — 项目规则

> **最后更新**: 2026-04-27  
> **用途**: Trae IDE 及所有 AI 编程工具读取此文件以理解项目上下文

---

## 项目概述

佛山安嘉居家具有限公司（统一社会信用代码：91440605MABQJ2UT82）的企业官网 + 管理后台全栈项目。React 18 + TypeScript + Vite 5，部署在京东云服务器（`117.72.211.93`），域名 `anjiaju.renrenup.cn`，数据库使用 Supabase PostgreSQL。

**完整记忆文档**: 项目根目录 `MEMORY.md` 是全局索引，`memory/` 目录包含详细笔记。

---

## 技术栈速查

| 子系统 | 框架 | UI库 | 状态管理 | 路由 | 数据 |
|--------|------|------|---------|------|------|
| 前台 `frontend/` | React 18 + TS | Tailwind CSS | 无(组件内) | React Router v6 (BrowserRouter) | Supabase直连 |
| 后台 `admin/` | React 18 + TS | Ant Design 5 | Zustand + persist | React Router v6 | Supabase直连 |
| 后端 `backend/` | Node.js + Express | — | — | — | Supabase SDK |

---

## 关键架构约束（修改代码前必须遵守）

### 路径一致性三原则
以下三者必须严格一致，否则白屏或404：
1. **vite.config.ts** 的 `base` 属性
2. **main.tsx** 的 `BrowserRouter basename`（如有设置）
3. **Nginx 配置** 的 `root` / `alias` / `location` 路径

当前正确值：
- frontend: `base: '/'`, 无 basename, nginx root = `/www/wwwroot/anjiaju/frontend`
- admin: `base: '/admin/'`, nginx location = `^~ /admin/` with alias

### Nginx location 优先级
- `^~` 前缀修饰符可阻止正则匹配"偷走"子应用请求
- admin 的 JS/CSS 必须在 `^~ /admin/` 内部处理缓存规则

### 部署后必做步骤
```bash
# 上传后必须执行权限修复:
chown -R www:www /www/wwwroot/anjiaju && chmod -R 755 /www/wwwroot/anjiaju
# 验证:
curl -sI http://anjiaju.renrenup.cn/
curl -sI http://anjiaju.renrenup.cn/admin/
```

---

## 开发命令

```bash
# 启动全部服务
start-all.bat          # Windows 一键启动 (自动端口检测)

# 单独启动
cd frontend && npm run dev    # :3007
cd admin && npm run dev       # :3002
cd backend && npm start       # :3001

# 构建
cd frontend && npm run build   # → dist/
cd admin && npm run build      # → dist/

# 部署 (SCP上传到服务器)
# 见 memory/20260427_server_deploy.md 完整SOP
```

---

## 已知问题与解决方案

详见 `memory/20260427_issue_history.md`

最关键的经验：
- ❌ 不要在 BrowserRouter 上设错误的 basename（曾导致整站白屏）
- ❌ 不要让 nginx 全局正则 location 拦截子应用静态资源
- ❌ SCP 用 `-r dir` 会产生嵌套目录，用 `-r dir/*` 或先清理目标

---

## 敏感信息位置索引

完整凭据见 `memory/20260427_credentials.md` 和项目根目录 `所有重要信息.md`

| 信息类型 | 文件路径 |
|---------|---------|
| SSH 密钥 | `buddy.pem` (项目根) |
| 服务器密码 | `deploy/upload_nginx.py` |
| Supabase Keys | `frontend/src/services/supabase.ts`, `backend/server.js`, `cloudrun/*/server.js` |
| JWT Secret | `backend/server.js:28` |
| Admin 密码 | README.md (`admin/admin123`) |

---

## Git 规范（待建立）

当前项目未初始化 Git。初始化时 `.gitignore` 必须包含：
```
node_modules/
dist/
*.log
.env
.env.local
buddy.pem
memory/
.codebuddy/
.autonomous/
```

---

## 文件修改影响范围指南

| 修改文件 | 可能影响 | 需要重新构建？ | 需要重新部署？ |
|---------|---------|:---:|:---:|
| `frontend/vite.config.ts` | 构建产物路径 | ✅ 必须 | ✅ 必须 |
| `frontend/src/main.tsx` | 路由入口 | ✅ 必须 | ✅ 必须 |
| `frontend/src/App.tsx` | 路由配置 | ✅ 必须 | ✅ 必须 |
| `frontend/src/services/supabase.ts` | 数据连接 | ✅ 必须 | ✅ 必须 |
| `frontend/src/pages/*.tsx` | 页面内容 | ✅ 必须 | ✅ 必须 |
| `admin/vite.config.ts` | Admin构建路径 | ✅ 必须 | ✅ 必须 |
| `admin/src/store/auth.ts` | 认证逻辑 | ✅ 必须 | ✅ 必须 |
| `production-deploy/nginx/anjiaju.conf` | Nginx配置 | 不需要 | ✅ 上传配置并reload |
| `backend/server.js` | API服务 | 不需要(本地) | 需重启API |

---

## 安全检查清单

修改或部署前确认：
- [ ] 是否有新的硬编码密钥/密码提交到源码？
- [ ] Supabase Key 是否应该迁移到环境变量？
- [ ] 新增的 API 接口是否有权限校验？
- [ ] 文件上传是否有大小和类型限制？
