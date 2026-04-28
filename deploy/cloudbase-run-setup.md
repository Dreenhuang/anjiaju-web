# CloudBase云托管开通与部署指南

## 一、开通云托管服务

### 步骤1：登录腾讯云控制台
1. 访问 https://console.cloud.tencent.com/tcb
2. 使用微信扫码登录
3. 进入环境：`cloud1-0gyv0zosc9e430c3`

### 步骤2：开通云托管
1. 左侧菜单找到「云托管」或「CloudBase Run」
2. 点击「立即开通」或「新建服务」
3. 选择服务类型：**容器型**（推荐）
4. 确认开通（可能需要实名认证）

### 步骤3：充值（按需）
- 云托管按量计费，建议先充值10-50元
- 个人网站流量低，费用很少

---

## 二、部署后端API

### 方式A：使用CloudBase CLI（推荐）

#### 1. 安装CLI
```bash
npm install -g @cloudbase/cli
```

#### 2. 登录
```bash
cloudbase login
```

#### 3. 部署服务
```bash
cd c:\Users\Administrator\Documents\anjiaju-web\cloudrun\anjiaju-api

cloudbase cloudrun:deploy \
  --envId cloud1-0gyv0zosc9e430c3 \
  --serviceName anjiaju-api \
  --containerPort 3000 \
  --dockerfile Dockerfile
```

### 方式B：控制台手动部署

#### 1. 打包代码
```bash
cd c:\Users\Administrator\Documents\anjiaju-web\cloudrun\anjiaju-api

# 删除不需要的文件
rmdir /s /q src
rmdir /s /q pnpm-lock.yaml

# 压缩项目
zip -r anjiaju-api.zip .
```

#### 2. 上传部署
1. 进入云托管控制台
2. 点击「新建服务」
3. 服务名称：`anjiaju-api`
4. 上传代码包：`anjiaju-api.zip`
5. 选择「容器部署」
6. 端口设置：`3000`
7. 点击「部署」

---

## 三、配置服务参数

### 基础配置
| 参数 | 值 | 说明 |
|------|-----|------|
| 服务名称 | anjiaju-api | API服务 |
| 端口 | 3000 | 容器暴露端口 |
| 实例规格 | 0.5核1GB | 最低配置 |
| 最小实例数 | 1 | 保持运行 |
| 最大实例数 | 5 | 自动扩容 |

### 环境变量
添加以下环境变量：
```
NODE_ENV=production
PORT=3000
JWT_SECRET=anjiaju-secret-key-2024
SUPABASE_URL=https://iwjbfffykzkyzcmoniqy.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml3amJmZmZ5a3preXpjbW9uaXF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NDQ1MzEsImV4cCI6MjA5MjUyMDUzMX0.dkaFcrOEEVE8M-Xek_PNZxdrPvGiEU7A_MrCrdULzDM
```

---

## 四、获取访问地址

部署完成后，云托管会自动分配访问地址：
- 格式：`https://anjiaju-api-xxx.cloudbaseapp.run`
- 在控制台「服务详情」页面查看

---

## 五、配置Nginx反向代理

获取到云托管地址后，更新Nginx配置：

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

    # API接口 - CloudBase云托管
    location /api/ {
        proxy_pass https://anjiaju-api-xxx.cloudbaseapp.run/;  # 替换为实际地址
        proxy_set_header Host $proxy_host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

---

## 六、费用预估

| 项目 | 费用 | 说明 |
|------|------|------|
| 静态托管 | 免费 | 已有额度 |
| 云托管 | ~10-30元/月 | 按量计费，流量低费用少 |
| 数据库 | 免费 | Supabase免费额度 |

---

## 七、一键部署脚本

我已为你准备好部署文件：
- `cloudrun/anjiaju-api/Dockerfile`
- `cloudrun/anjiaju-api/package.json`
- `cloudrun/anjiaju-api/server.js`

开通云托管后，执行：
```bash
cd c:\Users\Administrator\Documents\anjiaju-web
cloudbase cloudrun:deploy --envId cloud1-0gyv0zosc9e430c3 --serviceName anjiaju-api
```

---

## 下一步

1. **开通云托管**：访问 https://console.cloud.tencent.com/tcb
2. **部署服务**：使用CLI或控制台上传
3. **获取地址**：复制云托管分配的域名
4. **告诉我地址**：我帮你更新Nginx配置
