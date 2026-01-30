#!/usr/bin/env python3
"""
生成中药材图片
使用PIL库创建带有中药材名称和图标的彩色图片
"""

from PIL import Image, ImageDraw, ImageFont
import os

# 中药材数据
herbs_data = [
    {'name': '枸杞', 'icon': '🔴', 'color': (255, 107, 107), 'file': 'gouqi.jpg'},
    {'name': '菊花', 'icon': '🌼', 'color': (255, 217, 61), 'file': 'juhua.jpg'},
    {'name': '金银花', 'icon': '🌺', 'color': (149, 225, 211), 'file': 'jinyinhua.jpg'},
    {'name': '陈皮', 'icon': '🍊', 'color': (255, 165, 0), 'file': 'chenpi.jpg'},
    {'name': '甘草', 'icon': '🌱', 'color': (139, 195, 74), 'file': 'gancao.jpg'},
    {'name': '红枣', 'icon': '🫘', 'color': (196, 69, 105), 'file': 'hongzao.jpg'},
    {'name': '人参', 'icon': '🌿', 'color': (212, 165, 116), 'file': 'renshen.jpg'},
    {'name': '当归', 'icon': '🌾', 'color': (184, 149, 106), 'file': 'danggui.jpg'},
    {'name': '黄芪', 'icon': '🟡', 'color': (232, 197, 71), 'file': 'huangqi.jpg'},
    {'name': '山楂', 'icon': '🔴', 'color': (231, 76, 60), 'file': 'shanzha.jpg'},
    {'name': '薏米', 'icon': '⚪', 'color': (245, 230, 211), 'file': 'yimi.jpg'},
    {'name': '莲子', 'icon': '🟢', 'color': (168, 213, 186), 'file': 'lianzi.jpg'},
    {'name': '百合', 'icon': '🤍', 'color': (248, 244, 230), 'file': 'baihe.jpg'},
    {'name': '桂圆', 'icon': '🟤', 'color': (139, 69, 19), 'file': 'guiyuan.jpg'},
    {'name': '茯苓', 'icon': '⚪', 'color': (232, 220, 196), 'file': 'fuling.jpg'},
    {'name': '山药', 'icon': '🟫', 'color': (201, 168, 138), 'file': 'shanyao.jpg'},
    {'name': '薄荷', 'icon': '🌿', 'color': (152, 216, 200), 'file': 'bohe.jpg'},
    {'name': '玫瑰花', 'icon': '🌹', 'color': (233, 30, 99), 'file': 'meiguihua.jpg'},
    {'name': '桑葚', 'icon': '🫐', 'color': (74, 20, 140), 'file': 'sangshen.jpg'},
    {'name': '罗汉果', 'icon': '🟤', 'color': (141, 110, 99), 'file': 'luohanguo.jpg'},
]

def create_herb_image(herb_data, size=400):
    """创建中药材图片"""
    # 创建图片
    img = Image.new('RGB', (size, size), herb_data['color'])
    draw = ImageDraw.Draw(img)
    
    # 添加渐变效果（简化版）
    for i in range(size):
        alpha = i / size
        darker_color = tuple(int(c * (1 - alpha * 0.3)) for c in herb_data['color'])
        draw.line([(i, 0), (i, size)], fill=darker_color, width=1)
    
    # 添加装饰圆圈
    center = size // 2
    for radius in [180, 150, 120]:
        draw.ellipse(
            [center - radius, center - radius, center + radius, center + radius],
            outline=(255, 255, 255, 128),
            width=3
        )
    
    # 添加一些装饰点
    import random
    random.seed(hash(herb_data['name']))
    for _ in range(30):
        x = random.randint(0, size)
        y = random.randint(0, size)
        r = random.randint(5, 15)
        alpha = random.randint(10, 30)
        color = (255, 255, 255)
        draw.ellipse([x-r, y-r, x+r, y+r], fill=color + (alpha,))
    
    # 尝试加载字体
    try:
        # macOS 系统字体
        font_large = ImageFont.truetype('/System/Library/Fonts/PingFang.ttc', 80)
        font_medium = ImageFont.truetype('/System/Library/Fonts/PingFang.ttc', 50)
    except:
        try:
            # 备用字体
            font_large = ImageFont.truetype('/Library/Fonts/Arial Unicode.ttf', 80)
            font_medium = ImageFont.truetype('/Library/Fonts/Arial Unicode.ttf', 50)
        except:
            # 使用默认字体
            font_large = ImageFont.load_default()
            font_medium = ImageFont.load_default()
    
    # 绘制中药材名称（中心）
    text = herb_data['name']
    # 获取文本边界框
    bbox = draw.textbbox((0, 0), text, font=font_large)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    
    # 添加阴影
    shadow_offset = 3
    draw.text(
        (center - text_width//2 + shadow_offset, center - text_height//2 + shadow_offset),
        text,
        fill=(0, 0, 0, 100),
        font=font_large
    )
    
    # 绘制文字
    draw.text(
        (center - text_width//2, center - text_height//2),
        text,
        fill=(255, 255, 255),
        font=font_large
    )
    
    # 在四个角添加图标（使用文字代替emoji）
    icon_positions = [
        (60, 60), (size-60, 60), (60, size-60), (size-60, size-60)
    ]
    for pos in icon_positions:
        # 绘制圆形背景
        r = 30
        draw.ellipse(
            [pos[0]-r, pos[1]-r, pos[0]+r, pos[1]+r],
            fill=(255, 255, 255, 150)
        )
    
    # 在底部添加标签
    label_height = 60
    draw.rectangle(
        [0, size - label_height, size, size],
        fill=(0, 0, 0, 180)
    )
    
    # 绘制底部文字
    bbox = draw.textbbox((0, 0), text, font=font_medium)
    text_width = bbox[2] - bbox[0]
    draw.text(
        (center - text_width//2, size - label_height + 15),
        text,
        fill=(255, 255, 255),
        font=font_medium
    )
    
    return img

def main():
    """主函数"""
    # 创建images目录
    os.makedirs('images', exist_ok=True)
    
    print("开始生成中药材图片...")
    
    for herb in herbs_data:
        print(f"生成 {herb['name']} 图片...")
        img = create_herb_image(herb)
        filepath = os.path.join('images', herb['file'])
        img.save(filepath, 'JPEG', quality=95)
        print(f"  ✓ 已保存: {filepath}")
    
    print(f"\n完成！共生成 {len(herbs_data)} 张图片")
    print("所有图片已保存到 images 目录")

if __name__ == '__main__':
    main()
