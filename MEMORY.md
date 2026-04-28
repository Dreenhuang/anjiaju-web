# 佛山安嘉居家居企业官网 — 全局记忆索引 (MEMORY.md)

> **最后更新**: 2026-04-27  
> **项目路径**: `c:\Users\Administrator\Documents\anjiaju-web`  
> **用途**: 跨 AI 编程工具共享的项目知识库入口，所有工具读取此文件即可获取项目全貌

---

## 快速导航

| 记忆笔记 | 文件路径 | 核心内容 |
|---------|---------|---------|
| **服务器与部署** | `memory/20260427_server_deploy.md` | 京东云服务器、Nginx配置、SSH凭据、域名 |
| **数据库与服务凭据** | `memory/20260427_credentials.md` | Supabase Keys、密码列表、JWT Secret |
| **项目架构与技术栈** | `memory/20260427_architecture.md` | 三大子系统、技术依赖版本、目录结构 |
| **问题历史与解决方案** | `memory/20260427_issue_history.md` | 12个已修复问题、根因分析、部署SOP |

---

## 一句话项目概况

佛山安嘉居家居（佛山市安嘉居家具有限公司）的企业官网 + 管理后台，React 全栈项目，部署在京东云服务器（`117.72.211.93`），通过域名 `anjiaju.renrenup.cn` 访问，使用 Supabase PostgreSQL 作为主数据库。P0 功能 100% 完成，当前生产环境正常运行。

---

## 关键速查

### 访问地址
- 前台: http://anjiaju.renrenup.cn/
- 后台: http://anjiaju.renrenup.cn/admin/ (账号: `admin` / `admin123`)

### 服务器
- IP: `117.72.211.93` | 用户: `root` | 密码: `Woshiboss666`
- SSH: `ssh -i buddy.pem root@117.72.211.93`

### 数据库
- Supabase URL: `https://iwjbfffykzkyzcmoniqy.supabase.co`
- Anon Key: `eyJhbGci...rdULzDM` (完整值见 credentials 笔记)
- Service Role Key: `YOUR_SUPABASE_SERVICE_ROLE_KEY_HERE`

### 开发端口
- 后端 API: `3001` | 前端 Dev: `3007` | Admin Dev: `3002`
- 一键启动: `start-all.bat`

### 部署流程
```
本地构建 → SCP上传 → 权限chown → nginx reload → curl验证
详细步骤见: memory/20260427_server_deploy.md
```

---

## 已知问题与解决方案索引

| # | 问题 | 状态 | 详情位置 |
|---|------|:----:|---------|
| P1 | 前端白屏(Router basename) | ✅ 已修 | issue_history → P1 |
| P2 | Admin白屏(nginx location优先级) | ✅ 已修 | issue_history → P2 |
| P6 | Nginx配置文件丢失(反向代理失效) | ✅ 已修 | issue_history → P6 |
| B1 | pool.execute未定义崩溃 | ✅ 已修 | issue_history → B1 |
| D1-D2 | SCP嵌套目录+权限403 | ✅ 已修 | issue_history → D1,D2 |

完整记录见: `memory/20260427_issue_history.md`

---

## 安全风险清单

- [ ] 服务器root密码为弱密码 → 建议改强密码或仅密钥登录
- [ ] Service Role Key硬编码在源码中 → 应迁移至环境变量
- [ ] JWT Secret为默认值 → 生产环境应使用随机字符串
- [x] ✅ 未配置HTTPS → **已完成** (Let's Encrypt证书)
- [ ] 未启用Supabase RLS → 匿名Key可读写全部数据
- [ ] 项目未初始化Git → 无法追踪变更历史

---

## 文件敏感度索引

| 敏感级别 | 文件 | 说明 |
|:-------:|------|------|
| 🔴🔴 极高 | `buddy.pem` | SSH私钥，泄露=服务器被控 |
| 🔴🔴 极高 | `cloudrun/*/auto-init-supabase.js` | 含Service Role Key |
| 🔴 高 | `frontend/src/services/supabase.ts` | Anon Key |
| 🔴 高 | `backend/server.js` | Anon Key + JWT Secret |
| 🟡 中 | `deploy/upload_nginx.py` | 服务器密码 |
| 🟢 低 | `vite.config.ts`, `nginx conf` | 配置文件无密钥 |

---

## 跨工具兼容说明

本记忆系统设计为**工具无关**格式：
- **Trae/Cursor/Claude Code**: 直接读取 `.md` 文件和 `memory/` 目录
- **CodeBuddy**: 通过 `.codebuddy/` 目录集成
- **任何AI工具**: 只需能访问项目文件系统即可读取

### 推荐读取顺序
1. 先读本文件 (`MEMORY.md`) — 获取全局视图
2. 按需深入具体笔记 — 获取详细信息
3. 修改后更新本文件的「快速导航」和「关键速查」部分

---

*此文件由 ZK Steward 方法论维护，遵循原子性、连接性、有机生长原则。*
