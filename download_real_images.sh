#!/bin/bash

# 下载真实中药材图片
# 使用 Wikimedia Commons 和其他公共领域图片源

echo "开始下载真实中药材图片..."
mkdir -p images

# 1. 枸杞 (Goji Berry)
echo "下载枸杞..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Goji_berries.jpg/400px-Goji_berries.jpg" -o images/gouqi.jpg

# 2. 菊花 (Chrysanthemum)
echo "下载菊花..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Chrysanthemum_morifolium_20050815_1.jpg/400px-Chrysanthemum_morifolium_20050815_1.jpg" -o images/juhua.jpg

# 3. 金银花 (Honeysuckle)
echo "下载金银花..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Lonicera_japonica2.jpg/400px-Lonicera_japonica2.jpg" -o images/jinyinhua.jpg

# 4. 陈皮 (Dried Tangerine Peel)
echo "下载陈皮..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Dried_tangerine_peel.jpg/400px-Dried_tangerine_peel.jpg" -o images/chenpi.jpg

# 5. 甘草 (Licorice Root)
echo "下载甘草..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Glycyrrhiza_glabra_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-123.jpg/400px-Glycyrrhiza_glabra_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-123.jpg" -o images/gancao.jpg

# 6. 红枣 (Red Dates/Jujube)
echo "下载红枣..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Ziziphus_jujuba_fruits.jpg/400px-Ziziphus_jujuba_fruits.jpg" -o images/hongzao.jpg

# 7. 人参 (Ginseng)
echo "下载人参..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Korean_ginseng.jpg/400px-Korean_ginseng.jpg" -o images/renshen.jpg

# 8. 当归 (Angelica)
echo "下载当归..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Angelica_sinensis_roots.jpg/400px-Angelica_sinensis_roots.jpg" -o images/danggui.jpg

# 9. 黄芪 (Astragalus)
echo "下载黄芪..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Astragalus_membranaceus_root.jpg/400px-Astragalus_membranaceus_root.jpg" -o images/huangqi.jpg

# 10. 山楂 (Hawthorn)
echo "下载山楂..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Crataegus_pinnatifida_fruits.jpg/400px-Crataegus_pinnatifida_fruits.jpg" -o images/shanzha.jpg

# 11. 薏米 (Job's Tears)
echo "下载薏米..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Coix_lacryma-jobi_seeds.jpg/400px-Coix_lacryma-jobi_seeds.jpg" -o images/yimi.jpg

# 12. 莲子 (Lotus Seeds)
echo "下载莲子..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Nelumbo_nucifera_seeds.jpg/400px-Nelumbo_nucifera_seeds.jpg" -o images/lianzi.jpg

# 13. 百合 (Lily Bulb)
echo "下载百合..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Lilium_brownii_var._viridulum.jpg/400px-Lilium_brownii_var._viridulum.jpg" -o images/baihe.jpg

# 14. 桂圆 (Longan)
echo "下载桂圆..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Longan_fruit.jpg/400px-Longan_fruit.jpg" -o images/guiyuan.jpg

# 15. 茯苓 (Poria)
echo "下载茯苓..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Poria_cocos.jpg/400px-Poria_cocos.jpg" -o images/fuling.jpg

# 16. 山药 (Chinese Yam)
echo "下载山药..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Dioscorea_polystachya_tubers.jpg/400px-Dioscorea_polystachya_tubers.jpg" -o images/shanyao.jpg

# 17. 薄荷 (Mint)
echo "下载薄荷..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Mentha_spicata_leaves.jpg/400px-Mentha_spicata_leaves.jpg" -o images/bohe.jpg

# 18. 玫瑰花 (Rose)
echo "下载玫瑰花..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Rosa_rugosa_flower.jpg/400px-Rosa_rugosa_flower.jpg" -o images/meiguihua.jpg

# 19. 桑葚 (Mulberry)
echo "下载桑葚..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Morus_nigra_fruits.jpg/400px-Morus_nigra_fruits.jpg" -o images/sangshen.jpg

# 20. 罗汉果 (Monk Fruit)
echo "下载罗汉果..."
curl -L "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Siraitia_grosvenorii_fruit.jpg/400px-Siraitia_grosvenorii_fruit.jpg" -o images/luohanguo.jpg

echo ""
echo "下载完成！正在检查文件..."
echo ""

# 检查文件大小
for file in images/*.jpg; do
    size=$(wc -c < "$file")
    if [ $size -lt 5000 ]; then
        echo "⚠️  $file 可能下载失败 (大小: $size 字节)"
    else
        echo "✓ $file 下载成功 (大小: $size 字节)"
    fi
done

echo ""
echo "所有图片已保存到 images 目录"
echo "如果有文件下载失败，请手动从 Wikimedia Commons 下载"
