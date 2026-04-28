# 安嘉居API - 云托管部署指南

## 当前状态
- ✅ 服务已创建: anjiaju-api
- ✅ 服务正在运行
- ❌ 代码错误: 使用的是模板默认代码，不是你的后端代码
- API地址: https://anjiaju-api-250488-6-1365487831.sh.run.tcloudbase.com

## 解决步骤

### 方案1: 删除当前服务，用本地上传方式重新部署 (推荐)

#### 步骤1: 在控制台删除 anjiaju-api 服务
- 进入「服务管理」页面
- 找到 anjiaju-api
- 点击删除

#### 步骤2: 重新创建服务，选择本地上传
- 点击「新建模板部署」或「新建」
- 选择 **「使用本地代码上传部署」**
- 上传以下文件:

需要上传的文件列表:
```
cloudrun/anjiaju-api/
├── server.js          (主程序)
├── package.json       (依赖配置)
├── Dockerfile         (容器配置)
└── scripts/          (脚本目录，可选)
    ├── init-db.js
    └── init-supabase.js
```

#### 步骤3: 打包上传
在本地执行:
```bash
cd c:\Users\Administrator\Documents\anjiaju-web\cloudrun\anjiaju-api

# 排除不需要的目录
tar --exclude='src' --exclude='node_modules' -czf anjiaju-api.tar.gz server.js package.json Dockerfile scripts/
```

然后上传这个压缩包

### 方案2: 使用Git仓库部署 (如果你有GitHub/GitEE账号)

1. 把 backend/ 目录推送到 GitHub/GitEE
2. 在云托管配置中选择 Git 仓库授权
3. 选择你的仓库

---

## 部署完成后验证

访问以下地址测试:
- 根路径: https://anjiaju-api-xxx.sh.run.tcloudbase.com/
- Banner接口: https://anjiaju-api-xxx.sh.run.tcloudbase.com/api/banners
- 应该返回JSON数据而不是 404

---

## 完整Nginx配置 (等API正常后使用)

```nginx
server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # 前端官网
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 后台管理
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # API接口 - CloudBase云托管
    location /api/ {
        proxy_pass https://anjiaju-api-250488-6-1365487831.sh.run.tcloudbase.com/;
        proxy_set_header Host $proxy_host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
