#!/bin/bash

# 中药材图片下载脚本 V2
# 使用 Unsplash Source API 下载高质量免费图片

echo "开始下载中药材图片..."

# 创建images目录
mkdir -p images

# 使用 Unsplash Source API 下载相关图片
# 格式: https://source.unsplash.com/400x400/?keyword

# 1. 枸杞 (Goji Berry)
curl -L "https://source.unsplash.com/400x400/?goji,berry,red" -o images/gouqi.jpg
sleep 1

# 2. 菊花 (Chrysanthemum)
curl -L "https://source.unsplash.com/400x400/?chrysanthemum,flower,yellow" -o images/juhua.jpg
sleep 1

# 3. 金银花 (Honeysuckle)
curl -L "https://source.unsplash.com/400x400/?honeysuckle,flower,white" -o images/jinyinhua.jpg
sleep 1

# 4. 陈皮 (Dried Tangerine Peel)
curl -L "https://source.unsplash.com/400x400/?orange,peel,dried" -o images/chenpi.jpg
sleep 1

# 5. 甘草 (Licorice Root)
curl -L "https://source.unsplash.com/400x400/?licorice,root,herb" -o images/gancao.jpg
sleep 1

# 6. 红枣 (Red Dates/Jujube)
curl -L "https://source.unsplash.com/400x400/?jujube,dates,red" -o images/hongzao.jpg
sleep 1

# 7. 人参 (Ginseng)
curl -L "https://source.unsplash.com/400x400/?ginseng,root,herb" -o images/renshen.jpg
sleep 1

# 8. 当归 (Angelica)
curl -L "https://source.unsplash.com/400x400/?angelica,herb,root" -o images/danggui.jpg
sleep 1

# 9. 黄芪 (Astragalus)
curl -L "https://source.unsplash.com/400x400/?astragalus,herb,yellow" -o images/huangqi.jpg
sleep 1

# 10. 山楂 (Hawthorn)
curl -L "https://source.unsplash.com/400x400/?hawthorn,berry,red" -o images/shanzha.jpg
sleep 1

# 11. 薏米 (Job's Tears)
curl -L "https://source.unsplash.com/400x400/?barley,grain,white" -o images/yimi.jpg
sleep 1

# 12. 莲子 (Lotus Seeds)
curl -L "https://source.unsplash.com/400x400/?lotus,seed,white" -o images/lianzi.jpg
sleep 1

# 13. 百合 (Lily Bulb)
curl -L "https://source.unsplash.com/400x400/?lily,flower,white" -o images/baihe.jpg
sleep 1

# 14. 桂圆 (Longan)
curl -L "https://source.unsplash.com/400x400/?longan,fruit,brown" -o images/guiyuan.jpg
sleep 1

# 15. 茯苓 (Poria)
curl -L "https://source.unsplash.com/400x400/?mushroom,fungus,white" -o images/fuling.jpg
sleep 1

# 16. 山药 (Chinese Yam)
curl -L "https://source.unsplash.com/400x400/?yam,root,vegetable" -o images/shanyao.jpg
sleep 1

# 17. 薄荷 (Mint)
curl -L "https://source.unsplash.com/400x400/?mint,leaf,green" -o images/bohe.jpg
sleep 1

# 18. 玫瑰花 (Rose)
curl -L "https://source.unsplash.com/400x400/?rose,flower,pink" -o images/meiguihua.jpg
sleep 1

# 19. 桑葚 (Mulberry)
curl -L "https://source.unsplash.com/400x400/?mulberry,berry,purple" -o images/sangshen.jpg
sleep 1

# 20. 罗汉果 (Monk Fruit)
curl -L "https://source.unsplash.com/400x400/?fruit,round,brown" -o images/luohanguo.jpg
sleep 1

echo "图片下载完成！"
echo "所有图片已保存到 images 目录"
ls -lh images/
