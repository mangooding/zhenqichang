#!/bin/bash
# deploy-static.sh - 纯静态部署方案，无需GitHub Token

set -e

echo "🚀 真气场静态部署脚本"
echo "======================"

# 检查目录
if [ ! -d "dist" ]; then
    echo "❌ 错误: dist/ 目录不存在"
    echo "请先运行: npx expo export --platform web"
    exit 1
fi

# 创建部署包
echo "📦 创建部署包..."
tar -czf zhenqichang-web.tar.gz dist/
echo "✅ 部署包已创建: zhenqichang-web.tar.gz ($(du -h zhenqichang-web.tar.gz | cut -f1))"

# 方式1: 复制到本地nginx目录（如果有）
if [ -d "/var/www/html" ]; then
    echo ""
    echo "📂 方式1: 部署到本地Nginx"
    read -p "是否部署到 /var/www/html/zhenqichang? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        sudo mkdir -p /var/www/html/zhenqichang
        sudo cp -r dist/* /var/www/html/zhenqichang/
        echo "✅ 已部署到: http://localhost/zhenqichang"
    fi
fi

# 方式2: Python简单HTTP服务器
echo ""
echo "🐍 方式2: 启动Python临时服务器"
echo "运行: cd dist && python3 -m http.server 3456"
echo "访问: http://localhost:3456"

# 方式3: Node.js http-server
echo ""
echo "📦 方式3: Node.js http-server"
if command -v npx &> /dev/null; then
    echo "运行: npx http-server dist -p 3456"
    echo "访问: http://localhost:3456"
fi

# 方式4: 上传到自有服务器
echo ""
echo "☁️  方式4: 上传到自有服务器"
echo "SCP命令: scp -r dist/ user@your-server:/var/www/zhenqichang/"

# 方式5: Surge.sh (无需GitHub账号)
echo ""
echo "⚡ 方式5: Surge.sh (推荐，无需GitHub)"
if command -v npx &> /dev/null; then
    echo "安装: npm install -g surge"
    echo "部署: cd dist && surge"
    echo "获得: https://zhenqichang.surge.sh"
fi

echo ""
echo "======================"
echo "部署包已准备就绪!"
echo ""
echo "推荐方案:"
echo "  1. 最快: Surge.sh (无需账号，1分钟上线)"
echo "  2. 自有域名: SCP上传到服务器"
echo "  3. 测试: Python临时服务器"
