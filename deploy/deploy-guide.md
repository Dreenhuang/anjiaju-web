# 安嘉居家居官网 - 正式上线部署指南

## 目标
通过 anjiaju.renrenup.cn 访问完整的网站（前端 + 后台管理 + API接口）

## 部署架构
```
用户访问 anjiaju.renrenup.cn
    ↓
Nginx (你的服务器)
    ├── / → 前端官网 (已部署到CloudBase)
    ├── /admin → 后台管理 (已部署到CloudBase)
    └── /api → 后端API (需部署到你的服务器)
```

## 第一步：准备服务器环境

### 1.1 确保你有以下资源
- [ ] 一台云服务器（Linux系统，如CentOS/Ubuntu）
- [ ] 域名 anjiaju.renrenup.cn 已解析到服务器IP
- [ ] 服务器已安装 Nginx
- [ ] 服务器已安装 Node.js (v18+)

### 1.2 服务器需要开放的端口
- 80 (HTTP)
- 443 (HTTPS，后续配置SSL)
- 3001 (后端API，可只开放内网访问)

## 第二步：部署后端API服务

### 2.1 上传后端代码到服务器

在本地执行（使用PowerShell或Git Bash）：
```bash
# 进入后端目录
cd c:\Users\Administrator\Documents\anjiaju-web\backend

# 安装依赖
npm install

# 将后端代码上传到服务器（使用scp或FTP工具）
# 例如使用scp：
scp -r ./* root@你的服务器IP:/www/wwwroot/anjiaju/backend/
```

### 2.2 在服务器上启动后端服务

SSH登录服务器后执行：
```bash
cd /www/wwwroot/anjiaju/backend

# 安装依赖
npm install

# 使用pm2启动（推荐，确保服务持续运行）
npm install -g pm2
pm2 start server.js --name anjiaju-api

# 设置开机自启
pm2 startup
pm2 save
```

### 2.3 验证后端服务
```bash
curl http://localhost:3001/api/banners
# 应该返回Banner数据
```

## 第三步：配置Nginx反向代理

### 3.1 创建Nginx配置文件

在服务器上执行：
```bash
# 创建配置文件
nano /www/server/panel/vhost/nginx/anjiaju.renrenup.cn.conf
```

粘贴以下内容：
```nginx
server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # 前端官网 - 代理到CloudBase静态托管
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # 处理静态资源缓存
        proxy_cache_valid 200 302 10m;
        proxy_cache_valid 404 1m;
    }

    # 后台管理 - 代理到CloudBase静态托管
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # API接口 - 代理到本地Node.js服务
    location /api/ {
        proxy_pass http://127.0.0.1:3001/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # 跨域支持
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS';
        add_header Access-Control-Allow-Headers 'Content-Type, Authorization';
        
        if ($request_method = 'OPTIONS') {
            return 204;
        }
    }

    # 上传文件访问
    location /uploads/ {
        proxy_pass http://127.0.0.1:3001/uploads/;
    }

    # 静态资源缓存优化
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3.2 测试并重载Nginx
```bash
# 测试配置语法
nginx -t

# 重载配置
nginx -s reload
```

## 第四步：配置后台管理入口

### 4.1 登录后台管理系统
访问：https://anjiaju.renrenup.cn/admin

默认账号：
- 用户名：admin
- 密码：admin123

### 4.2 设置管理入口地址
1. 登录后台 → 系统设置
2. 找到或添加 `admin_url` 配置项
3. 设置为：`https://anjiaju.renrenup.cn/admin`
4. 保存

## 第五步：验证部署

### 5.1 检查各服务是否正常
```bash
# 测试前端官网
curl -I http://anjiaju.renrenup.cn

# 测试后台管理
curl -I http://anjiaju.renrenup.cn/admin

# 测试API接口
curl http://anjiaju.renrenup.cn/api/banners
```

### 5.2 浏览器访问测试
- [ ] 访问 http://anjiaju.renrenup.cn 能看到官网首页
- [ ] 访问 http://anjiaju.renrenup.cn/admin 能进入后台登录页
- [ ] 点击首页底部的"管理入口"能正确跳转到后台

## 第六步：配置HTTPS（SSL证书）

### 6.1 申请SSL证书
推荐使用 Let's Encrypt 免费证书：
```bash
# 安装certbot
apt-get install certbot python3-certbot-nginx

# 申请证书
certbot --nginx -d anjiaju.renrenup.cn
```

### 6.2 自动续期
Let's Encrypt 证书有效期90天，certbot会自动配置续期任务。

## 常见问题排查

### 问题1：访问域名显示404
- 检查域名解析是否正确（ping anjiaju.renrenup.cn）
- 检查Nginx配置是否加载（nginx -t）
- 检查CloudBase静态托管是否正常

### 问题2：API接口返回502
- 检查后端服务是否运行（pm2 status）
- 检查端口3001是否被占用（netstat -tlnp | grep 3001）
- 检查防火墙是否放行

### 问题3：后台管理页面空白
- 检查浏览器控制台是否有JS错误
- 检查CloudBase上的admin/index.html路径是否正确
- 检查Nginx代理配置中的sub_filter是否正确替换路径

### 问题4：管理入口链接不正确
- 登录后台检查 admin_url 配置
- 清除浏览器缓存
- 检查前端是否正确获取到配置（浏览器Network面板查看/api/settings请求）

## 更新部署流程

### 更新前端官网
```bash
# 本地构建
cd frontend && npm run build

# 上传到CloudBase（使用CodeBuddy工具或CloudBase CLI）
```

### 更新后台管理
```bash
# 本地构建
cd admin && npm run build

# 上传到CloudBase
```

### 更新后端API
```bash
# 本地修改代码后，上传到服务器
cd backend
scp -r ./* root@服务器IP:/www/wwwroot/anjiaju/backend/

# 服务器上重启服务
ssh root@服务器IP "pm2 restart anjiaju-api"
```

## 联系支持

如有问题，请检查：
1. CloudBase控制台：https://tcb.cloud.tencent.com
2. 服务器日志：/www/wwwroot/anjiaju/backend/logs
3. Nginx错误日志：/www/server/nginx/logs/error.log
