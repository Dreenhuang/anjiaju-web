# 佛山安嘉居家居 - 部署脚本
# 用于将生产环境文件部署到京东云服务器

# 服务器配置
SERVER_IP="117.72.211.93"
SERVER_USER="root"
WEB_ROOT="/www/wwwroot/anjiaju"

# 本地部署文件夹路径
LOCAL_DEPLOY_PATH="$(cd "$(dirname "$0")" && pwd)"

echo "============================================"
echo "  佛山安嘉居家居 - 生产环境部署脚本"
echo "============================================"
echo ""
echo "部署配置:"
echo "  服务器: $SERVER_USER@$SERVER_IP"
echo "  目标路径: $WEB_ROOT"
echo ""

# 确认部署
read -p "确认开始部署? (y/n): " confirm
if [ "$confirm" != "y" ]; then
    echo "部署已取消"
    exit 0
fi

echo ""
echo "[1/4] 创建服务器目录..."
ssh $SERVER_USER@$SERVER_IP "mkdir -p $WEB_ROOT/frontend $WEB_ROOT/admin"

echo ""
echo "[2/4] 上传前端文件..."
scp -r "$LOCAL_DEPLOY_PATH/frontend/"* $SERVER_USER@$SERVER_IP:$WEB_ROOT/frontend/

echo ""
echo "[3/4] 上传后台管理文件..."
scp -r "$LOCAL_DEPLOY_PATH/admin/"* $SERVER_USER@$SERVER_IP:$WEB_ROOT/admin/

echo ""
echo "[4/4] 上传 nginx 配置..."
scp "$LOCAL_DEPLOY_PATH/nginx/anjiaju.conf" $SERVER_USER@$SERVER_IP:/etc/nginx/sites-enabled/anjiaju.renrenup.cn.conf

echo ""
echo "============================================"
echo "  文件上传完成!"
echo "============================================"
echo ""
echo "下一步操作 (在服务器上执行):"
echo ""
echo "  1. 验证 nginx 配置:"
echo "     /usr/sbin/nginx -t"
echo ""
echo "  2. 重载 nginx:"
echo "     /usr/sbin/nginx -s reload"
echo ""
echo "  3. 设置目录权限:"
echo "     chown -R www:www $WEB_ROOT"
echo ""
echo "  4. 访问测试:"
echo "     http://anjiaju.renrenup.cn/"
echo "     http://anjiaju.renrenup.cn/admin/"
echo ""
