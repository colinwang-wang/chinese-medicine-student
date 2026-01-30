#!/bin/bash

echo "🌿 中药材拼图乐园 - 启动本地服务器"
echo "=================================="
echo ""

# 检查是否有 Python
if command -v python3 &> /dev/null; then
    echo "✓ 找到 Python3"
    echo ""
    echo "正在启动服务器..."
    echo "服务器地址: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "=================================="
    echo ""
    
    # 尝试自动打开浏览器
    sleep 2
    if command -v open &> /dev/null; then
        open http://localhost:8000
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000
    fi
    
    # 启动服务器
    python3 -m http.server 8000
    
elif command -v python &> /dev/null; then
    echo "✓ 找到 Python"
    echo ""
    echo "正在启动服务器..."
    echo "服务器地址: http://localhost:8000"
    echo ""
    echo "按 Ctrl+C 停止服务器"
    echo "=================================="
    echo ""
    
    # 尝试自动打开浏览器
    sleep 2
    if command -v open &> /dev/null; then
        open http://localhost:8000
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:8000
    fi
    
    # 启动服务器
    python -m SimpleHTTPServer 8000
    
else
    echo "✗ 未找到 Python"
    echo ""
    echo "请安装 Python 或使用其他方法："
    echo "1. 安装 Python: https://www.python.org/downloads/"
    echo "2. 使用 VS Code 的 Live Server 插件"
    echo "3. 直接双击打开 index.html（可能有跨域问题）"
fi
