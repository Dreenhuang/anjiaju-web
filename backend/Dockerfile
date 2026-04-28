# 佛山安嘉居家居企业官网 - 后端API服务
FROM node:18-alpine

# 创建应用目录
WORKDIR /app

# 复制 package 文件
COPY package*.json ./

# 安装依赖（生产环境）
RUN npm install --production

# 复制应用代码
COPY . .

# 暴露端口
EXPOSE 3001

# 启动命令
CMD ["node", "server.js"]