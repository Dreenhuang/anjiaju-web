#!/bin/bash
# 安嘉居家居官网 - 服务器部署脚本
# 在服务器上执行此脚本

set -e

echo "=================================="
echo "安嘉居家居官网 - 服务器部署脚本"
echo "=================================="

# 配置变量
PROJECT_DIR="/www/wwwroot/anjiaju"
BACKEND_DIR="$PROJECT_DIR/backend"
NGINX_CONF="/www/server/panel/vhost/nginx/anjiaju.renrenup.cn.conf"

# 1. 创建项目目录
echo "[1/6] 创建项目目录..."
mkdir -p $PROJECT_DIR
mkdir -p $BACKEND_DIR

# 2. 检查Node.js
echo "[2/6] 检查Node.js环境..."
if ! command -v node &> /dev/null; then
    echo "正在安装Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
    apt-get install -y nodejs
fi
node -v
npm -v

# 3. 安装PM2
echo "[3/6] 安装PM2进程管理器..."
if ! command -v pm2 &> /dev/null; then
    npm install -g pm2
fi
pm2 -v

# 4. 配置Nginx
echo "[4/6] 配置Nginx..."
cat > $NGINX_CONF << 'EOF'
server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # 前端官网
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 后台管理
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # API接口
    location /api/ {
        proxy_pass http://127.0.0.1:3001/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods 'GET, POST, PUT, DELETE, OPTIONS';
        add_header Access-Control-Allow-Headers 'Content-Type, Authorization';
        
        if ($request_method = 'OPTIONS') {
            return 204;
        }
    }

    # 上传文件
    location /uploads/ {
        proxy_pass http://127.0.0.1:3001/uploads/;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
EOF

nginx -t && nginx -s reload

# 5. 创建后端服务启动脚本
echo "[5/6] 创建后端服务启动脚本..."
cat > $BACKEND_DIR/start.sh << 'EOF'
#!/bin/bash
cd /www/wwwroot/anjiaju/backend
npm install
pm2 delete anjiaju-api 2>/dev/null || true
pm2 start server.js --name anjiaju-api
pm2 save
EOF
chmod +x $BACKEND_DIR/start.sh

# 6. 输出部署信息
echo "[6/6] 部署配置完成！"
echo "=================================="
echo "请手动完成以下步骤："
echo "=================================="
echo "1. 将后端代码上传到: $BACKEND_DIR"
echo "2. 执行启动脚本: bash $BACKEND_DIR/start.sh"
echo "3. 访问网站测试: http://anjiaju.renrenup.cn"
echo ""
echo "默认后台账号:"
echo "  用户名: admin"
echo "  密码: admin123"
echo "=================================="
