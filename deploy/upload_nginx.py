import subprocess

config = '''server {
    listen 80;
    server_name anjiaju.renrenup.cn;

    # 后台管理系统静态资源
    location /admin/assets/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin/assets/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 后台管理系统
    location /admin {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/admin;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # 前端JS/CSS - 添加/frontend前缀
    location /frontend/assets/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/assets/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 前端其他静态资源
    location /assets/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/assets/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 前端图片
    location /images/ {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend/images/;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # 前端首页
    location / {
        proxy_pass https://cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com/frontend;
        proxy_set_header Host cloud1-0gyv0zosc9e430c3-1365487831.tcloudbaseapp.com;
        proxy_set_header X-Real-IP $remote_addr;
    }
}'''

cmd = ['plink', '-batch', '-pw', 'Woshiboss666', 'root@117.72.211.93', 'cat > /etc/nginx/sites-enabled/anjiaju.renrenup.cn.conf']
result = subprocess.run(cmd, input=config.encode(), capture_output=True)

cmd2 = ['plink', '-batch', '-pw', 'Woshiboss666', 'root@117.72.211.93', 'nginx -t && nginx -s reload']
result2 = subprocess.run(cmd2, capture_output=True, text=True)
print("Config test:", result2.stdout, result2.stderr)