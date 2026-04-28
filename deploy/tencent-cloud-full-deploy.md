# 安嘉居家居官网 - 腾讯云全托管部署方案

## 部署架构（全部在腾讯云）

```
用户访问 anjiaju.renrenup.cn
    ↓
Nginx (你的服务器 - 仅做反向代理)
    ├── / → 前端官网 (CloudBase静态托管)
    ├── /admin → 后台管理 (CloudBase静态托管)
    └── /api → 后端API (CloudBase云托管容器)
```

## 当前部署状态

| 服务 | 部署位置 | 状态 | 访问地址 |
|------|---------|------|---------|
| 前端官网 | CloudBase静态托管 | ✅ 已部署 | https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend |
| 后台管理 | CloudBase静态托管 | ✅ 已部署 | https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin |
| 后端API | CloudBase云托管 | ❌ 待开通 | 待部署 |

## 第一步：开通CloudBase云托管服务

### 1.1 登录腾讯云控制台
1. 访问 https://console.cloud.tencent.com/tcb
2. 进入环境 `cloud1-0gyv0zosc9e430c3`

### 1.2 开通云托管
1. 左侧菜单找到「云托管」
2. 点击「立即开通」
3. 选择「容器型服务」（推荐，更灵活）
4. 完成开通（可能需要实名认证和充值）

## 第二步：部署后端API到云托管

### 2.1 准备部署文件

我已为你准备好以下文件：
- `cloudrun/anjiaju-api/Dockerfile` - 容器配置
- `cloudrun/anjiaju-api/package.json` - 依赖配置
- `cloudrun/anjiaju-api/server.js` - 后端代码

### 2.2 使用CloudBase CLI部署

```bash
# 安装CloudBase CLI
npm install -g @cloudbase/cli

# 登录
cloudbase login

# 进入项目目录
cd cloudrun/anjiaju-api

# 部署到云托管
cloudbase cloudrun:deploy --envId cloud1-0gyv0zosc9e430c3 --serviceName anjiaju-api --containerPort 3000
```

### 2.3 或在控制台手动部署

1. 进入云托管控制台
2. 点击「新建服务」
3. 服务名称：`anjiaju-api`
4. 选择「容器型」
5. 上传代码或绑定Git仓库
6. 配置端口：3000
7. 部署

## 第三步：配置Nginx反向代理

等云托管部署完成后，更新Nginx配置：

```nginx
server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # 前端官网
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
    }

    # 后台管理
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
    }

    # API接口 - 代理到CloudBase云托管
    location /api/ {
        proxy_pass https://anjiaju-api-xxx.cloudbaseapp.run/;  # 云托管会自动分配域名
        proxy_set_header Host $proxy_host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 替代方案：使用云函数部署API

如果云托管开通复杂，可以使用云函数（更简单）：

### 方案A：使用已有的云函数框架

项目已有 `cloudrun/anjiaju-api/src/` 目录，可以改造为云函数格式。

### 方案B：创建HTTP云函数

1. 在CloudBase控制台创建云函数
2. 选择「HTTP触发」
3. 上传后端代码
4. 配置路由 `/api`

## 推荐：混合部署方案

考虑到云托管可能需要额外费用和配置，推荐以下方案：

| 服务 | 部署方式 | 原因 |
|------|---------|------|
| 前端官网 | CloudBase静态托管 | ✅ 已部署，免费且稳定 |
| 后台管理 | CloudBase静态托管 | ✅ 已部署，免费且稳定 |
| 后端API | 你的服务器 + PM2 | 简单可控，数据库连接更稳定 |

## 下一步操作

请告诉我：

1. **是否愿意开通CloudBase云托管？** 
   - 需要腾讯云账户实名认证
   - 可能产生少量费用（按量计费）

2. **还是使用你的服务器部署后端？**
   - 需要服务器IP和SSH登录信息
   - 我来帮你写一键部署脚本

3. **或者使用云函数部署？**
   - 改造后端代码为云函数格式
   - 部署更简单，但可能有冷启动延迟

选择后我立即帮你完成部署！
