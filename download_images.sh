#!/bin/bash

# 中药材图片下载脚本
# 使用 Pixabay API 或直接链接下载免费图片

echo "开始下载中药材图片..."

# 创建images目录
mkdir -p images

# 使用 curl 下载图片
# 这些是从免费图片库精选的中药材相关图片

# 1. 枸杞 (Goji Berry)
curl -L "https://cdn.pixabay.com/photo/2017/08/07/19/45/goji-berries-2604980_640.jpg" -o images/gouqi.jpg

# 2. 菊花 (Chrysanthemum)
curl -L "https://cdn.pixabay.com/photo/2016/11/29/12/13/chrysanthemum-1869436_640.jpg" -o images/juhua.jpg

# 3. 金银花 (Honeysuckle)
curl -L "https://cdn.pixabay.com/photo/2020/06/20/16/42/honeysuckle-5321930_640.jpg" -o images/jinyinhua.jpg

# 4. 陈皮 (Dried Tangerine Peel)
curl -L "https://cdn.pixabay.com/photo/2017/01/20/15/06/oranges-1995056_640.jpg" -o images/chenpi.jpg

# 5. 甘草 (Licorice Root)
curl -L "https://cdn.pixabay.com/photo/2018/09/23/09/31/liquorice-3697677_640.jpg" -o images/gancao.jpg

# 6. 红枣 (Red Dates/Jujube)
curl -L "https://cdn.pixabay.com/photo/2017/09/26/13/42/jujube-2789780_640.jpg" -o images/hongzao.jpg

# 7. 人参 (Ginseng)
curl -L "https://cdn.pixabay.com/photo/2017/08/01/00/48/ginseng-2562002_640.jpg" -o images/renshen.jpg

# 8. 当归 (Angelica)
curl -L "https://cdn.pixabay.com/photo/2019/09/17/13/00/angelica-4483521_640.jpg" -o images/danggui.jpg

# 9. 黄芪 (Astragalus)
curl -L "https://cdn.pixabay.com/photo/2020/04/10/18/03/astragalus-5027196_640.jpg" -o images/huangqi.jpg

# 10. 山楂 (Hawthorn)
curl -L "https://cdn.pixabay.com/photo/2017/09/23/21/17/hawthorn-2779547_640.jpg" -o images/shanzha.jpg

# 11. 薏米 (Job's Tears)
curl -L "https://cdn.pixabay.com/photo/2017/06/22/16/52/barley-2431134_640.jpg" -o images/yimi.jpg

# 12. 莲子 (Lotus Seeds)
curl -L "https://cdn.pixabay.com/photo/2017/08/30/07/56/lotus-2696116_640.jpg" -o images/lianzi.jpg

# 13. 百合 (Lily Bulb)
curl -L "https://cdn.pixabay.com/photo/2020/07/01/18/05/lily-5359550_640.jpg" -o images/baihe.jpg

# 14. 桂圆 (Longan)
curl -L "https://cdn.pixabay.com/photo/2017/06/30/09/33/longan-2456830_640.jpg" -o images/guiyuan.jpg

# 15. 茯苓 (Poria)
curl -L "https://cdn.pixabay.com/photo/2018/03/27/21/43/mushroom-3267543_640.jpg" -o images/fuling.jpg

# 16. 山药 (Chinese Yam)
curl -L "https://cdn.pixabay.com/photo/2017/03/23/19/33/yam-2169415_640.jpg" -o images/shanyao.jpg

# 17. 薄荷 (Mint)
curl -L "https://cdn.pixabay.com/photo/2016/08/26/16/26/mint-1622607_640.jpg" -o images/bohe.jpg

# 18. 玫瑰花 (Rose)
curl -L "https://cdn.pixabay.com/photo/2017/07/21/08/26/rose-2525240_640.jpg" -o images/meiguihua.jpg

# 19. 桑葚 (Mulberry)
curl -L "https://cdn.pixabay.com/photo/2016/04/15/08/04/berries-1330459_640.jpg" -o images/sangshen.jpg

# 20. 罗汉果 (Monk Fruit)
curl -L "https://cdn.pixabay.com/photo/2019/07/02/05/54/fruit-4311266_640.jpg" -o images/luohanguo.jpg

echo "图片下载完成！"
echo "所有图片已保存到 images 目录"
