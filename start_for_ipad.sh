#!/bin/bash

echo "🌿 中药材拼图乐园 - iPad访问模式"
echo "=================================="
echo ""

# 获取本机IP地址
if command -v ifconfig &> /dev/null; then
    IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -1)
elif command -v ip &> /dev/null; then
    IP=$(ip addr show | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | cut -d/ -f1 | head -1)
fi

if [ -z "$IP" ]; then
    echo "⚠️  无法自动获取IP地址"
    echo "请手动查看IP地址："
    echo "  macOS: 系统偏好设置 → 网络"
    echo "  或运行: ifconfig | grep 'inet '"
    echo ""
    IP="YOUR_IP_ADDRESS"
else
    echo "✓ 检测到本机IP地址: $IP"
    echo ""
fi

# 检查Python
if command -v python3 &> /dev/null; then
    echo "✓ 找到 Python3"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📱 在iPad上访问以下地址："
    echo ""
    echo "   http://$IP:8000"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "💡 使用说明："
    echo "1. 确保iPad和Mac在同一WiFi网络"
    echo "2. 在iPad的Safari浏览器中输入上面的地址"
    echo "3. 开始游戏！"
    echo ""
    echo "💡 添加到主屏幕："
    echo "1. 在Safari中点击分享按钮 📤"
    echo "2. 选择'添加到主屏幕'"
    echo "3. 像App一样使用！"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "=================================="
    echo ""
    
    # 尝试自动打开浏览器（Mac）
    sleep 2
    if command -v open &> /dev/null; then
        open http://localhost:8000
    fi
    
    # 启动服务器
    python3 -m http.server 8000
    
elif command -v python &> /dev/null; then
    echo "✓ 找到 Python"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "📱 在iPad上访问以下地址："
    echo ""
    echo "   http://$IP:8000"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "💡 使用说明："
    echo "1. 确保iPad和Mac在同一WiFi网络"
    echo "2. 在iPad的Safari浏览器中输入上面的地址"
    echo "3. 开始游戏！"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "=================================="
    echo ""
    
    # 启动服务器
    python -m SimpleHTTPServer 8000
    
else
    echo "✗ 未找到 Python"
    echo ""
    echo "请安装 Python: https://www.python.org/downloads/"
fi
